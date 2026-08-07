# Cursors & Window Resizing — Design

## Purpose

The site already ships a full macOS-style custom cursor system — CSS variables in
`src/css/theme.css` pointing at SVG/webp assets in `public/cursors/` — but it's barely
wired up. Only the default arrow and pointer are used, in a handful of places. This spec
wires up every remaining cursor asset to a real, honest scenario, and adds window
resizing (which several of those assets — the resize cursors — have no purpose without).

## Current state (verified by inspection)

- `--system-cursor-default` (arrow) and `--system-cursor-pointer` (pointing hand) are used
  in ~6 places (`Window.svelte`, `DesktopIcons.svelte`, `Claude.svelte`, `SafariOld.svelte`,
  `University.svelte`, `global.css`).
- `--system-cursor-text-select` is defined but **never applied anywhere** — text inputs
  site-wide currently show the browser's native I-beam, not the custom one.
- `--system-cursor-help-select` points to `/cursors/help-select.svg`, which **does not
  exist** in `public/cursors/` — a dead reference. No UI element uses it either. It will be
  deleted.
- `public/cursors/` has 9 more assets with no CSS variable and no usage at all:
  `alt-select`, `diagonal-resize-1`, `diagonal-resize-2`, `handwriting`, `move`, `pirate`,
  `precision-select`, `unavailable`, plus `busy`/`working-in-background` (already have
  variables, but nothing triggers them).
- `apps_config` (`src/configs/apps/apps-config.ts`) already has a `resizable` field on
  every app — `false` only for Calculator, `true` everywhere else — but nothing reads it.
  Window size is fixed per-app (`width`/`height` in the same config) and only changes via
  the existing maximize toggle in `Window.svelte`.

## Asset-to-scenario mapping

Verified by extracting and viewing each cursor's embedded PNG (not guessed from filename):

| Asset | What it looks like | Where it goes |
|---|---|---|
| `normal-select` | arrow | default (unchanged) |
| `link-select` | pointing hand | **all** clickable elements site-wide (extending current sparse usage) |
| `text-select` | I-beam | all text inputs / textareas / `contenteditable` |
| `unavailable` | circle-slash | disabled buttons / controls |
| `move` | 4-way arrows | while a window is being dragged (`apps.is_being_dragged`) |
| `vertical-resize` | N-S double arrow | top/bottom window resize handles |
| `diagonal-resize-1` | NW-SE double arrow | top-left & bottom-right resize handles |
| `diagonal-resize-2` | NE-SW double arrow | top-right & bottom-left resize handles |
| *(new)* `horizontal-resize` | E-W double arrow, derived from `vertical-resize` rotated 90° in its own SVG | left/right resize handles (no equivalent asset ships today) |
| `alt-select` | thin vertical arrow | site-wide default cursor while Option/Alt is held down |
| `pirate` | skull & crossbones | hidden Easter egg: a secret command in the Kitty terminal toggles it site-wide, matching the real macOS accessibility Easter egg |
| `precision-select`, `handwriting` | crosshair, pencil | **left unused** — no real feature in this site needs them; forcing a placement (e.g. a fake pixel-select tool) would be inventing UI that doesn't otherwise exist |
| `busy`, `working-in-background` | spinner variants | **left unused** — nothing in the site simulates async/background work; adding fake loading delays just to show these off would be inventing latency users don't want |
| `--system-cursor-help-select` | *(missing file)* | variable deleted |

## Implementation: static cursor rules

**`button` stays untouched.** `global.css` already sets `button { cursor: var(--system-cursor-default), auto; }` deliberately — real macOS shows the plain arrow over native buttons/controls, reserving the pointing hand for actual hyperlinks. A few components already opt individual buttons into the pointer cursor on purpose (e.g. `.launch` in `Claude.svelte`, back/link-style buttons in `SafariOld.svelte`) — those per-component overrides are left as-is, not touched or generalized.

**The actual gap:** real `<a>` tags — e.g. the Resume/Email/GitHub/LinkedIn/X links in `About.svelte` — currently have no rule of their own, so they silently fall through to `global.css`'s blanket `* { cursor: var(--system-cursor-default), auto; }` (line 75) and render the plain arrow instead of a pointing hand, same bug class as the unused `text-select`. Fix, added to `src/css/global.css`:

```css
a {
	cursor: var(--system-cursor-pointer), pointer;
}

input, textarea, [contenteditable='true'] {
	cursor: var(--system-cursor-text-select), text;
}

button:disabled, [aria-disabled='true'] {
	cursor: var(--system-cursor-unavailable), not-allowed;
}
```

`[role='button']`/`summary`/other non-`<button>` clickable elements will be audited against
the real DOM during implementation and given the same treatment as native `<button>`
(default arrow, not pointer) unless a specific one is found to already deliberately act as a
link.

## Implementation: dynamic cursor scenarios

- **Window drag** — in `Window.svelte`, `class:being-dragged={apps.is_being_dragged}` on
  `.container`, with `cursor: var(--system-cursor-move), move` under that class.
- **Option/Alt held** — new global `keydown`/`keyup` listener (added alongside the
  existing global-key handling pattern seen in `Launchpad.svelte`) toggling a class on
  `<body>` (e.g. `body.alt-held`), styled in `global.css` to override the default cursor.
  Released on `keyup`, window `blur`, and visibility change (so it can't get stuck on if
  the key is released while focus is elsewhere).
- **Pirate toggle** — new entry in `Kitty.svelte`'s `commands` map, keyed `arrr` (short,
  thematic, kept absent from the `help` command's listed command list so it stays a secret
  rather than an advertised feature) that flips a boolean in `preferences.svelte.ts`.
  When true, a global CSS rule forces the pirate cursor via
  `*, *::before, *::after { cursor: var(--system-cursor-pirate), auto !important; }` — not
  just on `html`/`body`, since `cursor` is inherited but inheritance loses to any element's
  own `cursor` declaration (e.g. `button { cursor: pointer }` would still win over an
  inherited value from `html`), so every element needs its own overriding rule to truly
  win everywhere — matching how the real accessibility override behaves.

## Implementation: window resizing

- New optional `min_width` / `min_height` fields on `AppConfig`
  (`src/helpers/create-app-config.ts`), defaulting to `320`/`240` when unset.
- New Svelte action `resizable` in `src/actions/` (alongside the existing `elevation`
  action), attached to `Window.svelte`'s `.container` **only when**
  `apps_config[app_id].resizable` is true — this repo's existing flag is respected as-is,
  not second-guessed (e.g. About/Wallpapers stay resizable even though their real-macOS
  equivalents aren't, because that's the developer's existing deliberate config, not a bug
  to "fix").
- Renders 8 thin absolutely-positioned invisible hit-strips around the window edges (n, s,
  e, w, ne, nw, se, sw). Each has its own `cursor` (per the mapping above) and a
  `pointerdown` handler that:
  - Captures the pointer (`setPointerCapture`) and tracks movement until `pointerup` **or
    `pointercancel`** (e.g. touch/pen interruption, OS capture loss) — both end the gesture
    through the same teardown, so a cancelled resize can't leave a stale `pointermove`
    listener bound.
  - Adjusts `windowEl.style.width`/`height` directly (same mechanism `maximizeApp` already
    uses). For n/w/nw/ne/sw handles that move the top-left corner, adjusts
    `windowEl.style.translate` **directly** by the same delta throughout the drag — a plain
    DOM write, not routed through `@neodrag/svelte`'s `position` plugin or its `Compartment`
    reactivity.
    **Correction (post-Task-8, superseding the original design-phase claim below):** a plain
    `style.translate` write during resize does *not* automatically compose with a later
    title-bar drag. `@neodrag/svelte` bases the start of every new drag gesture on its own
    internally tracked `ctx.offset`, read at the raw `pointerdown` — before any of its own
    hooks fire — not on the DOM's live `style.translate`. Since the resize handles never
    touch `ctx.offset`, an untouched drag re-based on it after a resize snaps back toward
    the pre-resize position. The original in-browser verification of "no jump" was
    mistaken — see `task-8-report.md` in this plan's SDD workspace for the numeric
    reproduction.
    The fix: once a west/north-affecting resize gesture ends (`pointerup` or
    `pointercancel` — no drag in progress, no reactive/render cycle involved), read
    `@neodrag/svelte`'s exported `instances` map for this window's node and write the DOM's
    current `style.translate` into `instance.ctx.offset.x/y` directly — a single, quiet,
    non-reactive field mutation, semantically identical to what `@neodrag/core`'s own
    `position` plugin does internally via `ctx.setForcedPosition()`. This is safe where the
    two approaches ruled out below were not, because neither goes through the reactive
    Compartment/`position({ current })` path that re-enters the plugin lifecycle (and froze
    painting) on every update: reading/writing `ctx.setForcedPosition()` from outside the
    plugin lifecycle, or switching `position` from `default` to reactive `current` mode with
    a `$state`-backed object, both re-fire on every reactive change, including mid-drag —
    this fix fires exactly once, between gestures, outside Svelte's render cycle entirely.
    Do not route this through `Window.svelte`'s `position` plugin usage or its
    `Compartment` — that remains off-limits, per the original reasoning below.
  - Clamps to `min_width`/`min_height`.
  - Sets the cursor explicitly via a `document.body` class for the duration of the drag
    (not just CSS `:hover` on the strip), so it doesn't flicker if the pointer outruns the
    thin strip during a fast drag — matching how real macOS locks the resize cursor for
    the whole gesture.
- Resizing is disabled while `is_maximized` (mirrors real macOS — a maximized/zoomed
  window can't be drag-resized). Starting a resize while maximized is not possible since
  the handles aren't rendered in that state (same pattern as why dragging still works —
  `onAppDragStart` already un-maximizes on drag; resize simply doesn't get that special
  case because real macOS doesn't allow it either).
- `apps.is_being_dragged`-style sibling state is **not** needed for resize cursor purposes
  beyond what's described above — the resize cursor is set directly by the handle's own
  logic, not via a shared global flag, since (unlike drag) resize cursor varies by which
  edge is active.

## Testing

- Manual verification in-browser (this project has no cursor-testing precedent and adding
  automated tests for `cursor:` CSS values / pointer-drag physics would be disproportionate
  to the feature) — visually confirm each mapped scenario in the table above, plus:
  - Every app's resize respects its `min_width`/`min_height` and its `resizable: false`
    (Calculator) renders no handles at all.
  - Resize handles don't interfere with existing drag (`.app-window-drag-handle`) or the
    traffic-light buttons.
  - Alt-held and pirate-toggle cursors both correctly revert (no stuck state) after
    key release / re-toggle / window blur.
