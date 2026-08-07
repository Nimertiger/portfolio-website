# Launchpad — Design

## Purpose

A dock icon that opens a full-screen overlay replicating macOS's Launchpad: a searchable
grid of app icons. It's a portfolio flourish — a way to show the tools Mohamed actually
uses (MongoDB, Postgres, Git, ...) alongside the site's real apps, without needing those
tools to actually run in a browser.

## Trigger

- New entry in `apps_config` (`src/configs/apps/apps-config.ts`), `should_open_window: false`,
  `external_action` toggles a new boolean state (see State below) instead of opening a URL.
- Dock icon uses `/app-icons/launchpad-tahoe/256.png` (the newer of the two icon sets already
  in `public/app-icons/`).
- Placed in the dock following existing `dock_breaks_before` grouping conventions — exact
  position is a small implementation detail, not load-bearing for this spec.

## State

New file `src/state/launchpad.svelte.ts`, mirroring the existing pattern in
`src/state/dock.svelte.ts`:

```ts
export const is_launchpad_open = $state({ value: false });
```

- Toggled by the dock icon's `external_action`.
- Set to `false` whenever a real app is launched from the grid (see Click Behavior).
- `Escape` key closes it when open.

## Overlay Behavior

- Full-screen, fixed overlay, layered via a new `launchpad` elevation z-index token placed
  between `system-updates-available` (60) and `dock-tooltip` (70) in
  `src/actions/elevation.ts`. This is deliberate, not arbitrary: it puts the overlay above
  windows (which stay under 50) and the desktop icons/top bar (which use the default
  `z-index: auto` stacking bucket and therefore always render behind anything with an
  explicit z-index, per this codebase's established stacking convention), while staying
  *below* the Dock (80) and its tooltips (70).
- **The Dock is not hidden while Launchpad is open** — it stays visible and clickable on
  top of the overlay, exactly as in real macOS. This is what makes "click the dock icon
  again to close" work as a close mechanism. (An earlier draft of this spec said the Dock
  and TopBar would hide via `{#if}` — that directly contradicted the "dock icon toggle"
  close mechanism below, since a hidden dock can't be clicked. Z-index layering resolves
  this: the TopBar has no explicit elevation and so is naturally covered by the overlay
  without needing a conditional; the Dock is deliberately layered above the overlay instead
  of hidden.)
- Desktop and any open windows are simply covered, not closed. Closing Launchpad reveals
  them exactly as they were — no state is lost.
- If any window gains focus while Launchpad is open — whether by clicking a Launchpad tile
  or by clicking a different Dock icon directly (possible since the Dock stays on top) —
  Launchpad closes automatically so the newly-focused window is visible. Implemented as an
  effect watching `apps.active`.
- Background: `background-color: hsla(0, 0%, 0%, 0.3)` with `backdrop-filter: blur(40px)`,
  applied regardless of light/dark theme (matching real macOS, which always darkens behind
  Launchpad regardless of system theme).
- Clicking empty grid background (not a tile) closes the overlay, in addition to the dock
  icon toggle and `Escape`.

## Grid Content

A new config file, `src/configs/launchpad/launchpad.config.ts`, listing every tile:

```ts
type LaunchpadTile = {
	title: string;
	icon: string; // path under /app-icons/
	keywords: string; // lowercased, searched against
} & (
	| { kind: 'app'; app_id: AppID } // opens a real app
	| { kind: 'decorative' } // bounce only, no-op
);
```

**Real apps** (`kind: 'app'`, reuses the existing `AppID` union from `apps_config`):
Finder, Calculator, Calendar, VS Code, App Store, Neovim, Kitty, Safari, Claude, Spotify,
About Me, View Source, Wallpapers, Projects, University, My Books.

**Decorative tiles** (`kind: 'decorative'`, icons already present in `public/app-icons/`
but currently unused by any app): Mail, Messages, FaceTime, Maps, Notes, Reminders,
Photos, Music, Podcasts, TV, News, Keynote, System Preferences, Git, MongoDB Compass,
PostgreSQL.

Total: 16 real-app tiles + 16 decorative tiles = 32 tiles. Bloomberg Terminal is intentionally excluded — no icon asset exists for
it yet; add it as a `decorative` tile once the icon is available. The `disk` (Internal
Disk – Arch Linux) icon is excluded per user decision — it reads as a desktop drive icon,
not an app.

## Search

- Single text input, centered above the grid.
- Case-insensitive substring match against each tile's `keywords` (title plus any aliases,
  e.g. Kitty's keywords include "terminal"). This is deliberately more forgiving than the
  reference implementation's case-sensitive `.includes()`.
- Non-matching tiles are hidden live as the user types; clearing the box shows all tiles.
- No fuzzy matching, no ranking — matches the reference's simplicity.

## Click Behavior

- **`kind: 'app'` tiles**: clicking opens the app the same way `DockItem.svelte` does today
  (`apps.open[app_id] = true; apps.active = app_id`), then sets
  `is_launchpad_open.value = false` so the newly-opened window is visible.
- **`kind: 'decorative'` tiles**: clicking triggers a brief bounce/shake animation (reusing
  the spring-based approach already in `DockItem.svelte`'s `bounceEffect`, or a simple CSS
  keyframe — implementation detail) and does nothing else. Launchpad stays open.

## Out of Scope

- No draggable/reorderable grid (real Launchpad supports this; not needed here).
- No multi-page grid — all 32 tiles fit on one screen at reasonable icon sizes; revisit
  pagination only if the tile count grows substantially.
- No fake mini-app windows for the decorative tools (MongoDB Compass, Bloomberg Terminal,
  etc.) — considered during brainstorming and explicitly deferred; each would effectively
  be its own mini side-project.
- No changes to existing Dock or TopBar component code — the overlay achieves correct
  layering purely via z-index, with no conditional hiding logic added to either component.
