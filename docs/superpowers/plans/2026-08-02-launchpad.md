# Launchpad Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a dock icon that opens a full-screen, searchable Launchpad grid replicating
macOS's Launchpad, mixing real in-project apps (which actually open) with decorative tiles
for tools Mohamed uses as a dev (Git, MongoDB, Postgres, etc.) that don't run in a browser.

**Architecture:** A new `is_launchpad_open` Svelte-5-runes state module drives a full-screen
overlay component (`Launchpad.svelte`) rendered as a sibling of `Dock`/`TopBar` in
`Desktop.svelte`. The overlay is layered via a new z-index token so the Dock stays visible
and clickable on top of it (no conditional hiding). A static config file lists all 32 tiles;
clicking an "app" tile reuses the same `apps.open`/`apps.active` state mutation `DockItem`
already performs, while "decorative" tiles just play a bounce animation. The Launchpad's own
dock icon is wired through the existing `apps_config` + `external_action` mechanism already
used by `view-source` — no changes needed to `Dock.svelte` or `DockItem.svelte`.

**Tech Stack:** Svelte 5 (runes), TypeScript, no test runner in this repo — verification is
`npx svelte-check --tsconfig ./tsconfig.json` (must report 0 errors/warnings) plus manual
browser verification via the dev server (`pnpm dev`, default `http://localhost:5173/`),
using the Playwright MCP tools that were used throughout this project's development so far.

## Global Constraints

- Every task must end with `npx svelte-check --tsconfig ./tsconfig.json` reporting `0 ERRORS 0 WARNINGS`.
- No new npm dependencies — everything needed (Svelte, existing `🍎/actions`, existing icon
  assets) is already in the repo.
- Follow existing code conventions exactly: tabs for indentation, the `🍎/` path alias for
  `src/`, `.svelte.ts` suffix for state modules, `$state`/`$derived`/`$effect` runes (not
  Svelte 4 reactive statements).
- Do not modify `Dock.svelte` or `DockItem.svelte` — the design deliberately requires zero
  changes there (see spec's "Out of Scope").
- All 32 tiles from the spec must be present with real, verified-to-exist icon paths — no
  placeholder icons.

---

### Task 1: Add the `launchpad` elevation z-index token

**Files:**
- Modify: `src/actions/elevation.ts`

**Interfaces:**
- Produces: the string literal `'launchpad'` becomes a valid second argument to the
  `elevation` action, usable as `use:elevation={'launchpad'}` in later tasks.

- [ ] **Step 1: Add the new token to `z_index_config`**

Open `src/actions/elevation.ts`. The current object is:

```ts
const z_index_config = {
	wallpaper: -1,
	'bootup-screen': 110,
	'context-menu': 100,
	'window-traffic-lights': 10,
	dock: 80,
	'dock-tooltip': 70,
	'system-updates-available': 60,
	'system-dialog': 90,
	'menubar-menu-parent': 160,
};
```

Change it to insert `launchpad: 65` (value chosen deliberately: above
`system-updates-available` (60) and above all window z-indices which the codebase caps
under 50 in `WindowsArea.svelte`, but below `dock-tooltip` (70) and `dock` (80) so the Dock
and its tooltips remain visible and usable on top of the Launchpad overlay):

```ts
const z_index_config = {
	wallpaper: -1,
	'bootup-screen': 110,
	'context-menu': 100,
	'window-traffic-lights': 10,
	dock: 80,
	'dock-tooltip': 70,
	launchpad: 65,
	'system-updates-available': 60,
	'system-dialog': 90,
	'menubar-menu-parent': 160,
};
```

- [ ] **Step 2: Verify with svelte-check**

Run: `cd C:\Users\Lenovo\dev\macos-web && npx svelte-check --tsconfig ./tsconfig.json`
Expected: `0 ERRORS 0 WARNINGS` (this is a plain data change, should never fail, but the
convention in this project is to check after every edit).

- [ ] **Step 3: Commit**

```bash
git add src/actions/elevation.ts
git commit -m "Add launchpad z-index token between dock-tooltip and system-updates-available"
```

---

### Task 2: Create the Launchpad open/closed state module

**Files:**
- Create: `src/state/launchpad.svelte.ts`

**Interfaces:**
- Produces: `is_launchpad_open: { value: boolean }` — a runes `$state` object, importable
  as `import { is_launchpad_open } from '🍎/state/launchpad.svelte.ts';`. Later tasks read
  and write `is_launchpad_open.value`.

- [ ] **Step 1: Create the file**

This mirrors the existing pattern in `src/state/dock.svelte.ts` (`export const
is_dock_hidden = $state({ value: false as boolean });`) exactly:

```ts
export const is_launchpad_open = $state({ value: false as boolean });
```

- [ ] **Step 2: Verify with svelte-check**

Run: `cd C:\Users\Lenovo\dev\macos-web && npx svelte-check --tsconfig ./tsconfig.json`
Expected: `0 ERRORS 0 WARNINGS`

- [ ] **Step 3: Commit**

```bash
git add src/state/launchpad.svelte.ts
git commit -m "Add is_launchpad_open state module"
```

---

### Task 3: Create the Launchpad tile config (types + all 32 tiles)

**Files:**
- Create: `src/configs/launchpad/launchpad.config.ts`

**Interfaces:**
- Consumes: `AppID` type from `src/state/apps.svelte.ts` (already exported there as
  `export type AppID = keyof typeof apps_config;`).
- Produces: `type LaunchpadTile` (discriminated union on `kind`) and
  `launchpad_tiles: LaunchpadTile[]`, importable as
  `import { launchpad_tiles, type LaunchpadTile } from '🍎/configs/launchpad/launchpad.config.ts';`.
  Later tasks (`LaunchpadTile.svelte`, `Launchpad.svelte`) depend on this exact shape.

- [ ] **Step 1: Verify every icon path exists before writing the file**

Run this from the repo root to confirm all icon files referenced below are present (all
were confirmed present during planning, but re-verify in case assets moved):

```bash
cd C:\Users\Lenovo\dev\macos-web
for f in \
  public/app-icons/finder/256.webp \
  public/app-icons/calculator/256.webp \
  public/app-icons/calendar/256.webp \
  public/app-icons/vscode/256.webp \
  public/app-icons/appstore/256.webp \
  public/app-icons/neovim/256.webp \
  public/app-icons/kitty/256.webp \
  public/app-icons/safari-old/256.webp \
  public/app-icons/claude/256.webp \
  public/app-icons/spotify-disco/256.webp \
  public/app-icons/about/256.webp \
  public/app-icons/view-source/256.webp \
  public/app-icons/wallpapers/256.webp \
  public/app-icons/folder/256.webp \
  public/app-icons/edu-notes/512.png \
  public/app-icons/books/256.png \
  public/app-icons/mail/256.png \
  public/app-icons/messages/256.png \
  public/app-icons/facetime/256.png \
  public/app-icons/maps/256.png \
  public/app-icons/notes/256.png \
  public/app-icons/reminders/256.png \
  public/app-icons/photos/256.png \
  public/app-icons/music/256.png \
  public/app-icons/podcasts/256.png \
  public/app-icons/tv/256.png \
  public/app-icons/news/256.png \
  public/app-icons/keynote/256.png \
  public/app-icons/system-preferences/256.png \
  public/app-icons/git/256.png \
  public/app-icons/mongodb/256.png \
  public/app-icons/postgre/256.png \
; do
  [ -f "$f" ] && echo "OK   $f" || echo "MISSING  $f"
done
```

Expected: every line prints `OK`. If any print `MISSING`, stop and locate the correct path
under `public/app-icons/` before continuing (do not invent a path).

- [ ] **Step 2: Write the config file**

```ts
import type { AppID } from '🍎/state/apps.svelte.ts';

export type LaunchpadTile = {
	title: string;
	icon: string;
	/** lowercase, space-separated search terms; must include the title itself */
	keywords: string;
} & ({ kind: 'app'; app_id: AppID } | { kind: 'decorative' });

export const launchpad_tiles: LaunchpadTile[] = [
	// Real apps — clicking these opens the actual app, same as the Dock.
	{
		kind: 'app',
		title: 'Finder',
		icon: '/app-icons/finder/256.webp',
		keywords: 'finder files browser',
		app_id: 'finder',
	},
	{
		kind: 'app',
		title: 'Calculator',
		icon: '/app-icons/calculator/256.webp',
		keywords: 'calculator math',
		app_id: 'calculator',
	},
	{
		kind: 'app',
		title: 'Calendar',
		icon: '/app-icons/calendar/256.webp',
		keywords: 'calendar schedule dates',
		app_id: 'calendar',
	},
	{
		kind: 'app',
		title: 'VS Code',
		icon: '/app-icons/vscode/256.webp',
		keywords: 'vs code vscode editor visual studio code',
		app_id: 'vscode',
	},
	{
		kind: 'app',
		title: 'App Store',
		icon: '/app-icons/appstore/256.webp',
		keywords: 'app store appstore',
		app_id: 'appstore',
	},
	{
		kind: 'app',
		title: 'Neovim',
		icon: '/app-icons/neovim/256.webp',
		keywords: 'neovim vim editor',
		app_id: 'neovim',
	},
	{
		kind: 'app',
		title: 'Kitty',
		icon: '/app-icons/kitty/256.webp',
		keywords: 'kitty terminal shell',
		app_id: 'kitty',
	},
	{
		kind: 'app',
		title: 'Safari',
		icon: '/app-icons/safari-old/256.webp',
		keywords: 'safari browser web',
		app_id: 'safari-old',
	},
	{
		kind: 'app',
		title: 'Claude',
		icon: '/app-icons/claude/256.webp',
		keywords: 'claude ai assistant chat',
		app_id: 'claude',
	},
	{
		kind: 'app',
		title: 'Spotify',
		icon: '/app-icons/spotify-disco/256.webp',
		keywords: 'spotify music',
		app_id: 'spotify-disco',
	},
	{
		kind: 'app',
		title: 'About Me',
		icon: '/app-icons/about/256.webp',
		keywords: 'about me profile resume',
		app_id: 'about',
	},
	{
		kind: 'app',
		title: 'View Source',
		icon: '/app-icons/view-source/256.webp',
		keywords: 'view source github code repo',
		app_id: 'view-source',
	},
	{
		kind: 'app',
		title: 'Wallpapers',
		icon: '/app-icons/wallpapers/256.webp',
		keywords: 'wallpapers background',
		app_id: 'wallpapers',
	},
	{
		kind: 'app',
		title: 'Projects',
		icon: '/app-icons/folder/256.webp',
		keywords: 'projects folder',
		app_id: 'projects',
	},
	{
		kind: 'app',
		title: 'University',
		icon: '/app-icons/edu-notes/512.png',
		keywords: 'university school coursework classes',
		app_id: 'university',
	},
	{
		kind: 'app',
		title: 'My Books',
		icon: '/app-icons/books/256.png',
		keywords: 'my books reading',
		app_id: 'my-books',
	},

	// Decorative — bounce on click, no-op. Tools Mohamed uses that don't run in a browser.
	{
		kind: 'decorative',
		title: 'Mail',
		icon: '/app-icons/mail/256.png',
		keywords: 'mail email',
	},
	{
		kind: 'decorative',
		title: 'Messages',
		icon: '/app-icons/messages/256.png',
		keywords: 'messages imessage chat',
	},
	{
		kind: 'decorative',
		title: 'FaceTime',
		icon: '/app-icons/facetime/256.png',
		keywords: 'facetime video call',
	},
	{
		kind: 'decorative',
		title: 'Maps',
		icon: '/app-icons/maps/256.png',
		keywords: 'maps navigation',
	},
	{
		kind: 'decorative',
		title: 'Notes',
		icon: '/app-icons/notes/256.png',
		keywords: 'notes',
	},
	{
		kind: 'decorative',
		title: 'Reminders',
		icon: '/app-icons/reminders/256.png',
		keywords: 'reminders todo',
	},
	{
		kind: 'decorative',
		title: 'Photos',
		icon: '/app-icons/photos/256.png',
		keywords: 'photos gallery images',
	},
	{
		kind: 'decorative',
		title: 'Music',
		icon: '/app-icons/music/256.png',
		keywords: 'music itunes',
	},
	{
		kind: 'decorative',
		title: 'Podcasts',
		icon: '/app-icons/podcasts/256.png',
		keywords: 'podcasts',
	},
	{
		kind: 'decorative',
		title: 'TV',
		icon: '/app-icons/tv/256.png',
		keywords: 'tv apple tv video',
	},
	{
		kind: 'decorative',
		title: 'News',
		icon: '/app-icons/news/256.png',
		keywords: 'news',
	},
	{
		kind: 'decorative',
		title: 'Keynote',
		icon: '/app-icons/keynote/256.png',
		keywords: 'keynote presentation slides',
	},
	{
		kind: 'decorative',
		title: 'System Preferences',
		icon: '/app-icons/system-preferences/256.png',
		keywords: 'system preferences settings',
	},
	{
		kind: 'decorative',
		title: 'Git',
		icon: '/app-icons/git/256.png',
		keywords: 'git version control',
	},
	{
		kind: 'decorative',
		title: 'MongoDB Compass',
		icon: '/app-icons/mongodb/256.png',
		keywords: 'mongodb compass database',
	},
	{
		kind: 'decorative',
		title: 'PostgreSQL',
		icon: '/app-icons/postgre/256.png',
		keywords: 'postgresql postgres database sql',
	},
];
```

- [ ] **Step 3: Verify the tile count is exactly 32**

Run: `grep -c "kind:" src/configs/launchpad/launchpad.config.ts`
Expected: `32`

- [ ] **Step 4: Verify with svelte-check**

Run: `cd C:\Users\Lenovo\dev\macos-web && npx svelte-check --tsconfig ./tsconfig.json`
Expected: `0 ERRORS 0 WARNINGS`. If `app_id` values don't type-check against `AppID`, it
means Task 4 (which adds `'launchpad-tahoe'` to `apps_config`) hasn't run yet and/or one of
the `app_id` strings above (`finder`, `calculator`, `calendar`, `vscode`, `appstore`,
`neovim`, `kitty`, `safari-old`, `claude`, `spotify-disco`, `about`, `view-source`,
`wallpapers`, `projects`, `university`, `my-books`) is misspelled relative to the keys in
`src/configs/apps/apps-config.ts`'s exported `apps_config` object — cross-check spelling
against that file directly.

- [ ] **Step 5: Commit**

```bash
git add src/configs/launchpad/launchpad.config.ts
git commit -m "Add Launchpad tile config with 16 real-app and 16 decorative tiles"
```

---

### Task 4: Wire Launchpad into the Dock via `apps_config`

**Files:**
- Modify: `src/configs/apps/apps-config.ts`
- Modify: `src/state/apps.svelte.ts`
- Create (if missing): `public/app-icons/launchpad-tahoe/256.webp`

**Interfaces:**
- Consumes: `is_launchpad_open` from Task 2.
- Produces: a new `AppID` union member `'launchpad-tahoe'`, and a working dock icon that
  toggles `is_launchpad_open.value` when clicked (via the existing `DockItem.svelte` →
  `external_action` mechanism — no changes to `DockItem.svelte` itself).

- [ ] **Step 1: Confirm (or create) the dock icon webp**

`DockItem.svelte` hardcodes `src="/app-icons/{app_id}/256.webp"`, so the folder name must be
exactly `launchpad-tahoe` to match the `app_id` chosen below.

Run: `ls "C:\Users\Lenovo\dev\macos-web\public\app-icons\launchpad-tahoe\256.webp"`

If that errors (file doesn't exist), generate it from the existing `256.png` in the same
folder using the `sharp` package already present in `node_modules/.pnpm`:

```bash
cd C:\Users\Lenovo\dev\macos-web
node -e "
const sharp = require('./node_modules/.pnpm/sharp@0.35.3/node_modules/sharp');
sharp('public/app-icons/launchpad-tahoe/256.png')
  .webp({ quality: 90 })
  .toFile('public/app-icons/launchpad-tahoe/256.webp')
  .then(() => console.log('ok'))
  .catch((e) => { console.error(e); process.exit(1); });
"
```

Expected: prints `ok`, and `public/app-icons/launchpad-tahoe/256.webp` now exists. (Adjust
the `sharp@0.35.3` version segment in the path if `ls node_modules/.pnpm | grep sharp`
shows a different installed version.)

- [ ] **Step 2: Add the `launchpad` app config entry**

Open `src/configs/apps/apps-config.ts`. Add this import at the top, alongside the existing
`create_app_config` import:

```ts
import { is_launchpad_open } from '🍎/state/launchpad.svelte.ts';
```

Add this new config, placed near `viewSource` (same pattern — `should_open_window: false`
with an `external_action`):

```ts
const launchpad = create_app_config({
	title: 'Launchpad',
	resizable: false,

	should_open_window: false,
	external_action: () => {
		is_launchpad_open.value = !is_launchpad_open.value;
	},
});
```

In the exported `apps_config` object, add `'launchpad-tahoe': launchpad` as the second
entry, right after `finder` (matching real macOS's default dock layout, where Launchpad
sits immediately next to Finder):

```ts
export const apps_config = {
	finder,
	'launchpad-tahoe': launchpad,
	wallpapers,
	calculator,
	// ...unchanged...
};
```

- [ ] **Step 3: Add the new AppID key to the three `Record<AppID, ...>` state literals**

`AppID` is `keyof typeof apps_config` (defined in `src/state/apps.svelte.ts`), so it
automatically includes `'launchpad-tahoe'` once Step 2 lands. But the state literals in
that same file use `as Record<AppID, ...>` type *assertions*, which do **not** force every
key to be present — TypeScript won't catch a missing key here, but `DockItem.svelte`
reading `apps.open['launchpad-tahoe']` at runtime would get `undefined`, breaking its
`class:dot` opacity binding (`+undefined` is `NaN`). Add the key manually to all three
objects in `src/state/apps.svelte.ts`:

In `open` (add near `finder: true,`):
```ts
	'launchpad-tahoe': false,
```

In `z_indices` (add near `finder: 0,`):
```ts
	'launchpad-tahoe': 0,
```

In `fullscreen` (add near `finder: false,`):
```ts
	'launchpad-tahoe': false,
```

- [ ] **Step 4: Verify with svelte-check**

Run: `cd C:\Users\Lenovo\dev\macos-web && npx svelte-check --tsconfig ./tsconfig.json`
Expected: `0 ERRORS 0 WARNINGS`

- [ ] **Step 5: Manual verification — dock icon toggles state**

Start the dev server if not already running: `cd C:\Users\Lenovo\dev\macos-web && pnpm dev`
(default `http://localhost:5173/`). Using a browser or the Playwright MCP tools:

1. Navigate to `http://localhost:5173/`.
2. Confirm a new icon appears in the Dock right after Finder's icon.
3. Click it. Run in the page console (or via `browser_evaluate`):
   `document.body // just confirm no console errors so far`
   There's no visible UI yet (that's Task 6) — this step only confirms the click doesn't
   throw. Check console messages show 0 errors.

- [ ] **Step 6: Commit**

```bash
git add src/configs/apps/apps-config.ts src/state/apps.svelte.ts public/app-icons/launchpad-tahoe/256.webp
git commit -m "Wire Launchpad dock icon into apps_config"
```

---

### Task 5: Build `LaunchpadTile.svelte`

**Files:**
- Create: `src/components/Launchpad/LaunchpadTile.svelte`

**Interfaces:**
- Consumes: `LaunchpadTile` type from Task 3 (`🍎/configs/launchpad/launchpad.config.ts`),
  `apps` from `🍎/state/apps.svelte.ts`, `is_launchpad_open` from Task 2.
- Produces: a `tile: LaunchpadTile` prop-driven component with no other public API. Later
  task (`Launchpad.svelte`) renders one of these per tile via
  `<LaunchpadTile {tile} />`.

- [ ] **Step 1: Write the component**

```svelte
<script lang="ts">
	import { sineInOut } from 'svelte/easing';
	import { tweened } from 'svelte/motion';
	import { apps } from '🍎/state/apps.svelte.ts';
	import { is_launchpad_open } from '🍎/state/launchpad.svelte.ts';
	import type { LaunchpadTile } from '🍎/configs/launchpad/launchpad.config.ts';

	const { tile }: { tile: LaunchpadTile } = $props();

	const bounce = tweened(0, { duration: 400, easing: sineInOut });

	async function playBounce() {
		await bounce.set(-16);
		bounce.set(0);
	}

	function onTileClick() {
		if (tile.kind === 'app') {
			apps.open[tile.app_id] = true;
			apps.active = tile.app_id;
			is_launchpad_open.value = false;
			return;
		}

		playBounce();
	}
</script>

<button class="tile" onclick={onTileClick} aria-label="Open {tile.title}">
	<span class="icon-wrap" style:transform="translate(0, {$bounce}px)">
		<img src={tile.icon} alt="" draggable="false" />
	</span>
	<span class="label">{tile.title}</span>
</button>

<style>
	.tile {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;

		background: none;
		border: none;

		padding: 0.75rem 0.5rem;
		border-radius: 0.75rem;

		cursor: var(--system-cursor-default), auto;

		transition: background-color 100ms ease;

		&:hover,
		&:focus-visible {
			background-color: hsla(0, 0%, 100%, 0.12);
		}
	}

	.icon-wrap {
		display: flex;
	}

	img {
		width: 72px;
		height: 72px;
		object-fit: contain;
	}

	.label {
		color: white;
		font-size: 0.8rem;
		font-weight: 500;
		text-align: center;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);

		word-break: break-word;
	}
</style>
```

- [ ] **Step 2: Verify with svelte-check**

Run: `cd C:\Users\Lenovo\dev\macos-web && npx svelte-check --tsconfig ./tsconfig.json`
Expected: `0 ERRORS 0 WARNINGS`

- [ ] **Step 3: Commit**

```bash
git add src/components/Launchpad/LaunchpadTile.svelte
git commit -m "Add LaunchpadTile component"
```

---

### Task 6: Build `Launchpad.svelte` (overlay, search, grid, close mechanisms)

**Files:**
- Create: `src/components/Launchpad/Launchpad.svelte`

**Interfaces:**
- Consumes: `is_launchpad_open` (Task 2), `launchpad_tiles` (Task 3), `LaunchpadTile.svelte`
  (Task 5), `elevation` action (`🍎/actions`), `apps` (`🍎/state/apps.svelte.ts`).
- Produces: a standalone `<Launchpad />` component with no props, renderable directly in
  `Desktop.svelte` (Task 7).

- [ ] **Step 1: Write the component**

```svelte
<script lang="ts">
	import { untrack } from 'svelte';
	import { elevation } from '🍎/actions';
	import { launchpad_tiles } from '🍎/configs/launchpad/launchpad.config.ts';
	import { apps } from '🍎/state/apps.svelte.ts';
	import { is_launchpad_open } from '🍎/state/launchpad.svelte.ts';
	import LaunchpadTile from './LaunchpadTile.svelte';

	let query = $state('');
	let search_input_el = $state<HTMLInputElement>();

	const filtered_tiles = $derived(
		launchpad_tiles.filter((tile) =>
			tile.keywords.toLowerCase().includes(query.trim().toLowerCase()),
		),
	);

	function close() {
		is_launchpad_open.value = false;
	}

	function onBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) close();
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && is_launchpad_open.value) close();
	}

	// Reset the search box every time Launchpad closes, regardless of why.
	$effect(() => {
		if (!is_launchpad_open.value) query = '';
	});

	// Focus the search box every time Launchpad opens.
	$effect(() => {
		if (is_launchpad_open.value) search_input_el?.focus();
	});

	// If a window gains focus while Launchpad is open — whether via a tile click above, or
	// by clicking a different Dock icon directly (the Dock stays clickable on top of this
	// overlay) — close Launchpad so the newly-focused window is visible.
	$effect(() => {
		apps.active;
		if (is_launchpad_open.value) untrack(close);
	});
</script>

<svelte:window onkeydown={onKeydown} />

{#if is_launchpad_open.value}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<section class="launchpad" onclick={onBackdropClick} use:elevation={'launchpad'}>
		<div class="search-box">
			<input
				type="search"
				placeholder="Search"
				bind:value={query}
				bind:this={search_input_el}
			/>
		</div>

		<div class="grid">
			{#each filtered_tiles as tile (tile.title)}
				<LaunchpadTile {tile} />
			{/each}
		</div>
	</section>
{/if}

<style>
	.launchpad {
		position: fixed;
		inset: 0;

		display: flex;
		flex-direction: column;
		align-items: center;

		padding: 4rem 2rem 2rem;

		background-color: hsla(0, 0%, 0%, 0.3);
		backdrop-filter: blur(40px);
	}

	.search-box {
		width: 100%;
		max-width: 20rem;

		margin-bottom: 3rem;

		input {
			width: 100%;

			padding: 0.5rem 1rem;

			border: none;
			border-radius: 999px;

			background-color: hsla(0, 0%, 100%, 0.2);
			color: white;

			font-size: 0.9rem;
			text-align: center;

			&::placeholder {
				color: hsla(0, 0%, 100%, 0.7);
			}

			&:focus {
				outline: none;
				background-color: hsla(0, 0%, 100%, 0.3);
			}
		}
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
		gap: 1.5rem;

		width: 100%;
		max-width: 60rem;

		overflow-y: auto;
	}
</style>
```

- [ ] **Step 2: Verify with svelte-check**

Run: `cd C:\Users\Lenovo\dev\macos-web && npx svelte-check --tsconfig ./tsconfig.json`
Expected: `0 ERRORS 0 WARNINGS`

- [ ] **Step 3: Commit**

```bash
git add src/components/Launchpad/Launchpad.svelte
git commit -m "Add Launchpad overlay component"
```

---

### Task 7: Mount Launchpad in Desktop.svelte and verify end-to-end

**Files:**
- Modify: `src/components/Desktop/Desktop.svelte`

**Interfaces:**
- Consumes: `Launchpad.svelte` (Task 6). No new interfaces produced — this is the final
  integration point.

- [ ] **Step 1: Render `<Launchpad />`**

Open `src/components/Desktop/Desktop.svelte`. Add the import:

```js
import Launchpad from '../Launchpad/Launchpad.svelte';
```

Add `<Launchpad />` as a sibling after `<Wallpaper />` (order relative to `BootupScreen`/
`SystemUpdate` doesn't matter — all of these use explicit z-index elevation tokens, so
paint order is controlled by z-index value, not DOM order):

```svelte
<div bind:this={mainEl} class="container">
	<main>
		<TopBar />
		<DesktopIcons />
		<WindowsArea />
		<Dock />
	</main>

	<Wallpaper />
	<Launchpad />
	<BootupScreen />
	<SystemUpdate />

	<ContextMenu target_element={mainEl} />
</div>
```

- [ ] **Step 2: Verify with svelte-check**

Run: `cd C:\Users\Lenovo\dev\macos-web && npx svelte-check --tsconfig ./tsconfig.json`
Expected: `0 ERRORS 0 WARNINGS`

- [ ] **Step 3: Manual end-to-end verification**

Start the dev server if not already running: `cd C:\Users\Lenovo\dev\macos-web && pnpm dev`.
Using a browser (or Playwright MCP tools — `browser_navigate`, `browser_evaluate`,
`browser_snapshot`, `browser_console_messages`, `browser_take_screenshot`), verify each of
the following. Do not report this task complete until every check below passes:

1. **Open/close via dock icon**: Navigate to `http://localhost:5173/`. Click the Launchpad
   dock icon (second icon, right after Finder). Confirm the full-screen grid appears with a
   search box at the top and tiles below. Click the same dock icon again. Confirm the
   overlay closes and the desktop underneath looks exactly as it did before (no layout
   shift in Dock/TopBar).

2. **Tile count**: With Launchpad open, run via `browser_evaluate`:
   `() => document.querySelectorAll('.launchpad .tile').length`
   Expected: `32`.

3. **Real-app tile opens a window and closes Launchpad**: With Launchpad open, click the
   "Calculator" tile. Confirm the Launchpad overlay closes and the Calculator window is now
   open and focused (check `browser_snapshot` for a window titled "Calculator", or check
   `apps.open.calculator === true` is not directly inspectable from outside, so rely on the
   visible window).

4. **Decorative tile bounces and does not close Launchpad**: Reopen Launchpad. Click the
   "Git" tile. Confirm the Launchpad overlay stays open (no window opens, no navigation).

5. **Search filters live**: Reopen Launchpad if closed. Type `"mongo"` into the search box.
   Confirm only the "MongoDB Compass" tile remains visible. Clear the search box. Confirm
   all 32 tiles reappear.

6. **Escape closes it**: With Launchpad open, press `Escape`. Confirm the overlay closes.

7. **Backdrop click closes it**: Reopen Launchpad. Click an empty area of the grid (not a
   tile, not the search box). Confirm the overlay closes.

8. **Dock stays usable on top of the overlay**: Reopen Launchpad. Without clicking a tile,
   click a *different* Dock icon directly (e.g. Kitty's dock icon). Confirm: (a) the click
   is not blocked by the overlay, (b) Launchpad closes automatically (via the `apps.active`
   watcher), and (c) the Kitty window is now visible and focused.

9. **Console is clean**: After all the above interactions, run `browser_console_messages`.
   Expected: 0 errors, 0 warnings.

- [ ] **Step 4: Commit**

```bash
git add src/components/Desktop/Desktop.svelte
git commit -m "Mount Launchpad overlay in Desktop"
```
