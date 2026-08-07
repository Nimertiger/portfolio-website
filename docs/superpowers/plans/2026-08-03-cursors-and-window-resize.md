# Cursors & Window Resizing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wire up the site's existing (mostly unused) macOS-style custom cursor system to real scenarios — text inputs, disabled controls, window dragging, an Option-key hold, a hidden pirate Easter egg — and add window resizing (drag handles on all 8 edges/corners), since the resize cursor assets have no purpose without it.

**Architecture:** Static, always-true cursor rules (pointer on links, text-select on inputs, unavailable on disabled controls) live in `global.css` as plain selectors. Dynamic cursor states (drag, resize, Option-held, pirate) are driven by a `body` class toggled by the relevant interaction, with a matching CSS rule. Window resizing is a new sibling component (`ResizeHandles.svelte`) rendered inside `Window.svelte`, driving `windowEl.style.width/height/translate` directly via pointer events — verified empirically to compose correctly with the existing `@neodrag/svelte`-based window dragging with no reconciliation needed.

**Tech Stack:** Svelte 5 (runes), `@neodrag/svelte` (existing window dragging, untouched by this plan), Vite, plain CSS (no preprocessor).

## Global Constraints

- Repo root for all file paths below: `C:\Users\Lenovo\dev\macos-web\.worktrees\cursors-and-resize`
- Don't touch `.worktrees/launchpad` — a separate, unrelated feature branch.
- Don't modify `@neodrag/svelte`'s `position` plugin usage in `Window.svelte` (currently `position({ default: defaultPosition })`) — this plan's resize mechanism deliberately does not use it (see Task 7 rationale).
- All new/changed cursor CSS custom properties follow the existing `--system-cursor-*` naming convention in `src/css/theme.css`.
- Every task must build (`pnpm run check` — `svelte-check`) and be manually verified in the browser (`pnpm run dev`) before committing; this repo has no unit-test suite for UI interaction, so "testing" below means concrete manual verification steps, not automated tests.

---

### Task 1: Cursor CSS variables — add missing, remove dead

**Files:**
- Modify: `src/css/theme.css:68-77`
- Create: `public/cursors/horizontal-resize.svg`

**Interfaces:**
- Produces: CSS custom properties `--system-cursor-unavailable`, `--system-cursor-move`, `--system-cursor-alt-select`, `--system-cursor-vertical-resize`, `--system-cursor-horizontal-resize`, `--system-cursor-diagonal-resize-1`, `--system-cursor-diagonal-resize-2`, `--system-cursor-pirate` — all later tasks reference these exact names.

- [ ] **Step 1: Create the horizontal-resize cursor asset**

`public/cursors/vertical-resize.svg` is a double-headed vertical arrow with a base64-embedded PNG. There's no horizontal equivalent shipped. Derive one by rotating the existing image 90° via the SVG's own `<image>` transform — same pixel data, no new artwork needed.

Read `public/cursors/vertical-resize.svg` first to confirm the exact base64 payload (it must be copied byte-for-byte), then create `public/cursors/horizontal-resize.svg`:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="32px" height="32px" viewBox="0 0 32 32" enable-background="new 0 0 32 32" xml:space="preserve">  <image id="image0" width="32" height="32" x="0" y="0" transform="rotate(90 16 16)"
    href="data:image/png;base64,<PASTE THE EXACT BASE64 PAYLOAD FROM vertical-resize.svg HERE, UNCHANGED>" />
</svg>
```

The only differences from `vertical-resize.svg` are the added `transform="rotate(90 16 16)"` attribute on the `<image>` element (rotating around the 32×32 canvas's center point) and nothing else — the `href` payload must be copied exactly.

- [ ] **Step 2: Add the missing cursor variables, remove the dead one**

In `src/css/theme.css`, the `:root` block currently has (lines 68-77):

```css
	/* // Cursors */
	--system-cursor-default: url('/cursors/normal-select.svg');
	--system-cursor-pointer: url('/cursors/link-select.svg');
	--system-cursor-text-select: url('/cursors/text-select.svg');
	--system-cursor-help-select: url('/cursors/help-select.svg');

	/* // the following two cursors are animated, but will be rendered as a static
  // image by the browser */
	--system-cursor-busy: url('/cursors/busy.webp');
	--system-cursor-working-in-bg: url('/cursors/working-in-background.webp');
}
```

Replace it with:

```css
	/* // Cursors */
	--system-cursor-default: url('/cursors/normal-select.svg');
	--system-cursor-pointer: url('/cursors/link-select.svg');
	--system-cursor-text-select: url('/cursors/text-select.svg');
	--system-cursor-unavailable: url('/cursors/unavailable.svg');
	--system-cursor-move: url('/cursors/move.svg');
	--system-cursor-alt-select: url('/cursors/alt-select.svg');
	--system-cursor-vertical-resize: url('/cursors/vertical-resize.svg');
	--system-cursor-horizontal-resize: url('/cursors/horizontal-resize.svg');
	--system-cursor-diagonal-resize-1: url('/cursors/diagonal-resize-1.svg');
	--system-cursor-diagonal-resize-2: url('/cursors/diagonal-resize-2.svg');
	--system-cursor-pirate: url('/cursors/pirate.svg');

	/* // the following two cursors are animated, but will be rendered as a static
  // image by the browser */
	--system-cursor-busy: url('/cursors/busy.webp');
	--system-cursor-working-in-bg: url('/cursors/working-in-background.webp');
}
```

(`--system-cursor-help-select` is removed — it pointed to `/cursors/help-select.svg`, which doesn't exist in `public/cursors/`, and nothing in the codebase references the variable.)

- [ ] **Step 3: Verify no other reference to the deleted variable**

Run: `grep -rn "system-cursor-help-select" src/`
Expected: no output (confirms nothing else depended on the deleted variable).

- [ ] **Step 4: Verify the app still builds**

Run: `pnpm run check`
Expected: no new errors.

- [ ] **Step 5: Commit**

```bash
git add public/cursors/horizontal-resize.svg src/css/theme.css
git commit -m "Add missing cursor CSS variables, remove dead help-select reference"
```

---

### Task 2: Static cursor rules — links, text inputs, disabled controls

**Files:**
- Modify: `src/css/global.css:1-19`

**Interfaces:**
- Consumes: CSS variables from Task 1 (`--system-cursor-unavailable`, `--system-cursor-text-select`) plus the pre-existing `--system-cursor-pointer`.

- [ ] **Step 1: Add the rules**

`global.css` already has `button { cursor: var(--system-cursor-default), auto; ... }` (lines 46-73) and a catch-all `* { cursor: var(--system-cursor-default), auto; }` (lines 75-77) — both stay untouched. Real `<a>` tags (e.g. the Resume/Email/GitHub/LinkedIn/X links in `src/components/apps/About/About.svelte`) currently fall through to that catch-all and render the plain arrow instead of a pointing hand. Add, right after the existing `body { ... }` block (after line 19):

```css
a {
	cursor: var(--system-cursor-pointer), pointer;
}

input,
textarea,
[contenteditable='true'] {
	cursor: var(--system-cursor-text-select), text;
}

button:disabled,
input:disabled,
textarea:disabled,
[aria-disabled='true'] {
	cursor: var(--system-cursor-unavailable), not-allowed;
}
```

Do **not** add a blanket rule for `button` or `[role='button']` — native buttons keep the default arrow, matching real macOS and the pre-existing `.launch`-style opt-ins in `Claude.svelte`/`SafariOld.svelte`, which are left as-is.

- [ ] **Step 2: Manually verify in the browser**

Run: `pnpm run dev`, open the printed localhost URL in a browser.
- Open the "About Me" window (or click its dock icon) and hover the Resume/Email/GitHub/LinkedIn/X links — expect a pointing-hand cursor.
- Hover any native button (e.g. a traffic-light button, a dock icon) — expect the plain arrow, unchanged from before.
- Click into any text input (e.g. the Launchpad search box, if the `launchpad-feature` branch's work is present; otherwise any input in an open app window) — expect an I-beam cursor.

Expected: pointing hand only over real links; everything else unchanged.

- [ ] **Step 3: Commit**

```bash
git add src/css/global.css
git commit -m "Wire up pointer, text-select, and unavailable cursors site-wide"
```

---

### Task 3: `min_width`/`min_height` on app config

**Files:**
- Modify: `src/helpers/create-app-config.ts`

**Interfaces:**
- Produces: `AppConfig.min_width: number`, `AppConfig.min_height: number` (always present after defaulting — later tasks read `apps_config[app_id].min_width`/`.min_height` and can assume they're numbers, never `undefined`).

- [ ] **Step 1: Add the fields**

Current file:

```ts
export type AppConfig = {
	title: string;

	resizable?: boolean;
	expandable?: boolean;
	height?: string | number;
	width?: string | number;

	should_open_window?: boolean;

	/** The action to do when dock button is clicked */
	external_action?: (e: unknown) => void;

	/** Break before this app */
	dock_breaks_before?: boolean;

	/** Set to false for apps that only live on the desktop, not the dock */
	show_in_dock?: boolean;
};

export const create_app_config = (et: AppConfig) =>
	({
		should_open_window: true,
		dock_breaks_before: false,
		show_in_dock: true,

		resizable: true,
		expandable: false,

		width: 600,
		height: 500,
		...et,
	}) satisfies AppConfig;
```

Replace with:

```ts
export type AppConfig = {
	title: string;

	resizable?: boolean;
	expandable?: boolean;
	height?: string | number;
	width?: string | number;

	/** Minimum width in px the window can be resized down to. Defaults to 320. */
	min_width?: number;
	/** Minimum height in px the window can be resized down to. Defaults to 240. */
	min_height?: number;

	should_open_window?: boolean;

	/** The action to do when dock button is clicked */
	external_action?: (e: unknown) => void;

	/** Break before this app */
	dock_breaks_before?: boolean;

	/** Set to false for apps that only live on the desktop, not the dock */
	show_in_dock?: boolean;
};

export const create_app_config = (et: AppConfig) =>
	({
		should_open_window: true,
		dock_breaks_before: false,
		show_in_dock: true,

		resizable: true,
		expandable: false,

		width: 600,
		height: 500,

		min_width: 320,
		min_height: 240,
		...et,
	}) satisfies AppConfig;
```

- [ ] **Step 2: Verify types check**

Run: `pnpm run check`
Expected: no new errors (every existing `create_app_config({...})` call in `src/configs/apps/apps-config.ts` is unaffected since the new fields are optional with defaults).

- [ ] **Step 3: Commit**

```bash
git add src/helpers/create-app-config.ts
git commit -m "Add min_width/min_height fields to app config, defaulting to 320x240"
```

---

### Task 4: Move cursor while dragging a window

**Files:**
- Modify: `src/components/Desktop/Window/Window.svelte:138-158`

**Interfaces:**
- Consumes: `apps.is_being_dragged: boolean` (existing state in `src/state/apps.svelte.ts`, already set/unset by this same file's `onAppDragStart`/`onAppDragEnd`).
- Consumes: `--system-cursor-move` (from Task 1).

- [ ] **Step 1: Add the class and cursor rule**

In the `<section>` template (currently lines 138-158), add a `class:being-dragged` binding:

```svelte
<section
	role="application"
	class="container"
	class:dark={preferences.theme.scheme === 'dark'}
	class:active={apps.active === app_id}
	class:being-dragged={apps.is_being_dragged}
	style:width="{+width / remModifier}rem"
	style:height="{+height / remModifier}rem"
	style:z-index={apps.z_indices[app_id]}
	tabindex="-1"
	bind:this={windowEl}
	{@attach draggable(() => [
		controls({ allow: ControlFrom.selector('.app-window-drag-handle') }),
		bounds(BoundsFrom.viewport({ bottom: -6000, top: 27.2, left: -6000, right: -6000 })),
		disabledComp,
		position({ default: defaultPosition }),
		events({ onDragStart: onAppDragStart, onDragEnd: onAppDragEnd }),
	])}
	onclick={focusApp}
	onkeydown={() => {}}
	out:windowCloseTransition
>
```

In the `<style>` block's `.container` rule (around line 184), the existing line is:

```css
		cursor: var(--system-cursor-default), auto;
```

Add immediately after it, still inside `.container { ... }`:

```css
		&.being-dragged {
			cursor: var(--system-cursor-move), move;
		}
```

- [ ] **Step 2: Manually verify in the browser**

Run: `pnpm run dev`. Click and hold a window's title bar and drag it — expect the 4-way move cursor while dragging, reverting to the normal arrow on release.

- [ ] **Step 3: Commit**

```bash
git add src/components/Desktop/Window/Window.svelte
git commit -m "Show the move cursor while a window is being dragged"
```

---

### Task 5: Alt/Option-held cursor

**Files:**
- Modify: `src/components/Desktop/Desktop.svelte`
- Modify: `src/css/global.css`

**Interfaces:**
- Produces: `body.alt-held` class, toggled globally.
- Consumes: `--system-cursor-alt-select` (from Task 1).

- [ ] **Step 1: Add the global CSS rule**

In `src/css/global.css`, add (anywhere after the `body { ... }` block; ordering relative to Task 2's rules doesn't matter since selectors don't overlap):

```css
body.alt-held,
body.alt-held * {
	cursor: var(--system-cursor-alt-select), auto;
}
```

(Needs `body.alt-held *`, not just `body.alt-held` — `cursor` is inherited, but any element's own `cursor` rule, like `button { cursor: default }`, wins over an inherited value, so every element needs the override to actually see the alt cursor everywhere.)

- [ ] **Step 2: Add the key listener**

In `src/components/Desktop/Desktop.svelte`, current script block:

```svelte
<script>
	import Dock from '../Dock/Dock.svelte';
	import TopBar from '../TopBar/TopBar.svelte';
	import Wallpaper from '../apps/WallpaperApp/Wallpaper.svelte';
	import BootupScreen from './BootupScreen.svelte';
	import ContextMenu from './ContextMenu.svelte';
	import DesktopIcons from './DesktopIcons.svelte';
	import SystemUpdate from './SystemUpdate.svelte';
	import WindowsArea from './Window/WindowsArea.svelte';

	const isMac = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform);

	if (!isMac) {
		Promise.all([
			import('@fontsource/inter/latin-ext-300.css'),
			import('@fontsource/inter/latin-ext-400.css'),
			import('@fontsource/inter/latin-ext-500.css'),
			import('@fontsource/inter/latin-ext-600.css'),
		]);
	}
	/** @type {HTMLElement} */
	let mainEl;
</script>
```

Add, after the existing `let mainEl;` line:

```js
	function setAltHeld(held) {
		document.body.classList.toggle('alt-held', held);
	}

	function onKeydown(e) {
		if (e.key === 'Alt') setAltHeld(true);
	}

	function onKeyup(e) {
		if (e.key === 'Alt') setAltHeld(false);
	}

	// Covers the case where Alt is released while the window/tab doesn't have
	// focus (e.g. alt-tabbing away) — keydown/keyup alone would leave the
	// cursor stuck on alt-select forever in that case.
	function onWindowBlur() {
		setAltHeld(false);
	}
```

Add `<svelte:window ... />` right before the closing of the component's markup (immediately before the `<div bind:this={mainEl} ...>` line):

```svelte
<svelte:window onkeydown={onKeydown} onkeyup={onKeyup} onblur={onWindowBlur} />

<div bind:this={mainEl} class="container">
```

- [ ] **Step 3: Manually verify in the browser**

Run: `pnpm run dev`. Hold Option (Mac) / Alt (Windows/Linux) anywhere on the page — expect the cursor to switch to the thin alt-select arrow. Release — expect it to revert. Hold Alt, then switch to a different application (e.g. Alt+Tab) without releasing Alt first, then come back — expect the cursor to have reverted to normal (not stuck).

- [ ] **Step 4: Commit**

```bash
git add src/components/Desktop/Desktop.svelte src/css/global.css
git commit -m "Swap to the alt-select cursor site-wide while Option/Alt is held"
```

---

### Task 6: Hidden pirate cursor Easter egg

**Files:**
- Modify: `src/state/preferences.svelte.ts`
- Modify: `src/css/global.css`
- Modify: `src/components/apps/Kitty/Kitty.svelte`

**Interfaces:**
- Produces: `preferences.pirate_cursor: boolean` (persisted, same pattern as `preferences.reduced_motion`).
- Consumes: `--system-cursor-pirate` (from Task 1).

- [ ] **Step 1: Add the persisted preference and body-class effect**

In `src/state/preferences.svelte.ts`, current:

```ts
export const preferences = persisted('macos:preferences', {
	reduced_motion: matchMedia('(prefers-reduced-motion)').matches,
	theme: {
		scheme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
		primaryColor: 'blue',
	} as Theme,
	wallpaper: {
		image: 'ventura-2',
		id: 'ventura',
		canControlTheme: true,
	} as WallpaperSettings,
});

$effect.root(() => {
	$effect(() => {
		// Color scheme
		const { classList } = document.body;
		classList.remove('light', 'dark');
		classList.add(preferences.theme.scheme);

		// Primary color
		const colorObj = colors[preferences.theme.primaryColor][preferences.theme.scheme];
		document.body.style.setProperty('--system-color-primary', `hsl(${colorObj.hsl})`);
		document.body.style.setProperty('--system-color-primary-hsl', `${colorObj.hsl}`);
		document.body.style.setProperty(
			'--system-color-primary-contrast',
			`hsl(${colorObj.contrastHsl})`,
		);
		document.body.style.setProperty(
			'--system-color-primary-contrast-hsl',
			`${colorObj.contrastHsl}`,
		);
	});
});
```

Change to:

```ts
export const preferences = persisted('macos:preferences', {
	reduced_motion: matchMedia('(prefers-reduced-motion)').matches,
	pirate_cursor: false,
	theme: {
		scheme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
		primaryColor: 'blue',
	} as Theme,
	wallpaper: {
		image: 'ventura-2',
		id: 'ventura',
		canControlTheme: true,
	} as WallpaperSettings,
});

$effect.root(() => {
	$effect(() => {
		// Color scheme
		const { classList } = document.body;
		classList.remove('light', 'dark');
		classList.add(preferences.theme.scheme);

		// Primary color
		const colorObj = colors[preferences.theme.primaryColor][preferences.theme.scheme];
		document.body.style.setProperty('--system-color-primary', `hsl(${colorObj.hsl})`);
		document.body.style.setProperty('--system-color-primary-hsl', `${colorObj.hsl}`);
		document.body.style.setProperty(
			'--system-color-primary-contrast',
			`hsl(${colorObj.contrastHsl})`,
		);
		document.body.style.setProperty(
			'--system-color-primary-contrast-hsl',
			`${colorObj.contrastHsl}`,
		);
	});

	$effect(() => {
		document.body.classList.toggle('pirate-cursor', preferences.pirate_cursor);
	});
});
```

- [ ] **Step 2: Add the global override CSS**

In `src/css/global.css`, add:

```css
body.pirate-cursor,
body.pirate-cursor *,
body.pirate-cursor *::before,
body.pirate-cursor *::after {
	cursor: var(--system-cursor-pirate), auto !important;
}
```

(`!important` plus targeting every element directly — not just `body` — is required for the same inheritance reason as Task 5's alt-held rule: without it, `button { cursor: default }` and similar rules would still win over an inherited value.)

- [ ] **Step 3: Add the secret Kitty command**

In `src/components/apps/Kitty/Kitty.svelte`, add the import at the top of the `<script>` block:

```ts
	import { preferences } from '🍎/state/preferences.svelte.ts';
```

In `runCommand` (current lines 163-206), add a new branch before the final `commands[cmd]` fallback (i.e. right after the existing `cmatrix` branch, before line 202's `const output = commands[cmd];`):

```ts
		if (cmd === 'arrr') {
			preferences.pirate_cursor = !preferences.pirate_cursor;
			t.writeln('');
			t.writeln(preferences.pirate_cursor ? 'Arrr, the cursor be a skull now.' : 'Cursor restored, matey.');
			writePrompt(t);
			return;
		}
```

Do **not** add `arrr` to the `help` command's listed command string (`'Available commands: help, whoami, about, projects, resume, neofetch, cmatrix [rainbow], clear'`) — it stays a secret, matching the real macOS Easter egg's undocumented nature.

- [ ] **Step 4: Manually verify in the browser**

Run: `pnpm run dev`. Open the Kitty terminal app, type `arrr`, press Enter — expect the cursor to become the skull-and-crossbones everywhere on the page (not just inside the terminal), and a confirmation line printed in the terminal. Type `arrr` again — expect it to revert. Type `help` — expect `arrr` to NOT appear in the listed commands. Reload the page after enabling it — expect the pirate cursor to still be active (persisted).

- [ ] **Step 5: Commit**

```bash
git add src/state/preferences.svelte.ts src/css/global.css src/components/apps/Kitty/Kitty.svelte
git commit -m "Add hidden 'arrr' Kitty command toggling a site-wide pirate cursor Easter egg"
```

---

### Task 7: Window resizing — E/S/SE handles only (no position change)

This is the safe half of resizing: these three handles only ever change `width`/`height`, never touch the window's position, and never interact with `@neodrag/svelte` at all. A reviewer can accept this task independently of Task 8.

**Files:**
- Create: `src/components/Desktop/Window/ResizeHandles.svelte`
- Modify: `src/components/Desktop/Window/Window.svelte`

**Interfaces:**
- Produces: `ResizeHandles.svelte` component, props `{ windowEl: HTMLElement, min_width: number, min_height: number, disabled: boolean }`.
- Consumes: `apps_config[app_id].resizable`, `.min_width`, `.min_height` (Task 3), `is_maximized` (existing local state in `Window.svelte`).

- [ ] **Step 1: Create the component with only the E/S/SE handles**

Create `src/components/Desktop/Window/ResizeHandles.svelte`:

```svelte
<script lang="ts">
	const {
		windowEl,
		min_width,
		min_height,
		disabled,
	}: {
		windowEl: HTMLElement;
		min_width: number;
		min_height: number;
		disabled: boolean;
	} = $props();

	function onPointerDownE(e: PointerEvent) {
		if (disabled) return;
		e.preventDefault();
		e.stopPropagation();

		const target = e.currentTarget as HTMLElement;
		target.setPointerCapture(e.pointerId);

		const startX = e.clientX;
		const startWidth = windowEl.getBoundingClientRect().width;

		function onPointerMove(e: PointerEvent) {
			const dx = e.clientX - startX;
			const newWidth = Math.max(min_width, startWidth + dx);
			windowEl.style.width = `${newWidth}px`;
		}

		function onPointerUp(e: PointerEvent) {
			target.releasePointerCapture(e.pointerId);
			target.removeEventListener('pointermove', onPointerMove);
			target.removeEventListener('pointerup', onPointerUp);
		}

		target.addEventListener('pointermove', onPointerMove);
		target.addEventListener('pointerup', onPointerUp);
	}

	function onPointerDownS(e: PointerEvent) {
		if (disabled) return;
		e.preventDefault();
		e.stopPropagation();

		const target = e.currentTarget as HTMLElement;
		target.setPointerCapture(e.pointerId);

		const startY = e.clientY;
		const startHeight = windowEl.getBoundingClientRect().height;

		function onPointerMove(e: PointerEvent) {
			const dy = e.clientY - startY;
			const newHeight = Math.max(min_height, startHeight + dy);
			windowEl.style.height = `${newHeight}px`;
		}

		function onPointerUp(e: PointerEvent) {
			target.releasePointerCapture(e.pointerId);
			target.removeEventListener('pointermove', onPointerMove);
			target.removeEventListener('pointerup', onPointerUp);
		}

		target.addEventListener('pointermove', onPointerMove);
		target.addEventListener('pointerup', onPointerUp);
	}

	function onPointerDownSE(e: PointerEvent) {
		if (disabled) return;
		e.preventDefault();
		e.stopPropagation();

		const target = e.currentTarget as HTMLElement;
		target.setPointerCapture(e.pointerId);

		const startX = e.clientX;
		const startY = e.clientY;
		const startWidth = windowEl.getBoundingClientRect().width;
		const startHeight = windowEl.getBoundingClientRect().height;

		function onPointerMove(e: PointerEvent) {
			const dx = e.clientX - startX;
			const dy = e.clientY - startY;
			windowEl.style.width = `${Math.max(min_width, startWidth + dx)}px`;
			windowEl.style.height = `${Math.max(min_height, startHeight + dy)}px`;
		}

		function onPointerUp(e: PointerEvent) {
			target.releasePointerCapture(e.pointerId);
			target.removeEventListener('pointermove', onPointerMove);
			target.removeEventListener('pointerup', onPointerUp);
		}

		target.addEventListener('pointermove', onPointerMove);
		target.addEventListener('pointerup', onPointerUp);
	}
</script>

{#if !disabled}
	<div class="handle e" onpointerdown={onPointerDownE}></div>
	<div class="handle s" onpointerdown={onPointerDownS}></div>
	<div class="handle se" onpointerdown={onPointerDownSE}></div>
{/if}

<style>
	.handle {
		position: absolute;
		z-index: 1;
	}

	.handle.e {
		top: 8px;
		bottom: 8px;
		right: -3px;
		width: 6px;
		cursor: var(--system-cursor-horizontal-resize), ew-resize;
	}

	.handle.s {
		left: 8px;
		right: 8px;
		bottom: -3px;
		height: 6px;
		cursor: var(--system-cursor-vertical-resize), ns-resize;
	}

	.handle.se {
		bottom: -3px;
		right: -3px;
		width: 10px;
		height: 10px;
		cursor: var(--system-cursor-diagonal-resize-1), nwse-resize;
	}
</style>
```

- [ ] **Step 2: Mount it inside Window.svelte**

In `src/components/Desktop/Window/Window.svelte`, add the import near the other component imports (after `import TrafficLights from './TrafficLights.svelte';`):

```ts
	import ResizeHandles from './ResizeHandles.svelte';
```

Add the component right after the closing `</div>` of `.tl-container` and before `<AppNexus ... />` (so it renders as a sibling inside `.container`, which is `position: absolute`, making the handles' own `position: absolute` positioned correctly relative to it):

```svelte
		<ResizeHandles
			{windowEl}
			min_width={apps_config[app_id].min_width}
			min_height={apps_config[app_id].min_height}
			disabled={!apps_config[app_id].resizable || is_maximized}
		/>
```

(`windowEl` is `undefined` until `bind:this` runs on mount, but Svelte defers rendering child component props until after the parent's own bindings resolve within the same tick, and `ResizeHandles` doesn't read `windowEl` until a `pointerdown` fires — by which point the window has long since mounted.)

- [ ] **Step 3: Manually verify in the browser**

Run: `pnpm run dev`. Open any resizable window (e.g. VSCode, Finder — anything except Calculator). Drag its right edge — width grows/shrinks, left edge and height stay fixed. Drag the bottom edge — same for height. Drag the bottom-right corner — both change together. Try to shrink below a few hundred px in either dimension — it stops at the `min_width`/`min_height` floor instead of collapsing further. Open Calculator — confirm no resize handles appear (hovering its edges shows no resize cursor and dragging does nothing). Maximize a window, confirm no handles are active while maximized.

- [ ] **Step 4: Commit**

```bash
git add src/components/Desktop/Window/ResizeHandles.svelte src/components/Desktop/Window/Window.svelte
git commit -m "Add bottom/right/bottom-right window resize handles"
```

---

### Task 8: Window resizing — N/W/NW/NE/SW handles (position-shifting)

These five handles move the window's visual top-left corner as well as its size — the riskier half, since it's the one place this feature touches window *position*, which `@neodrag/svelte` also manages. **This was believed empirically verified working at the time this task was written** (see the design spec's "Implementation: window resizing" section) using a direct `windowEl.style.translate` write during the resize gesture, with no interaction with `@neodrag/svelte`'s `position` plugin, `Compartment`, or exported `instances` map at all — two alternatives that *do* go through that plugin were tried and both permanently broke repainting after the first forced update. Step 5 below re-verifies this exact behavior against the real component (the earlier verification used a temporary console-exposed hook on unmodified code, not this actual handle implementation) before moving on. **That re-verification found a real jump (see Step 5's Resolution note below) — the shipped code does read/write the `instances` map after all, but through a different, narrower mechanism than the two ruled out here. Don't take this paragraph as current truth; see the Resolution note and the corrected design spec.**

**Files:**
- Modify: `src/components/Desktop/Window/ResizeHandles.svelte`

**Interfaces:**
- Consumes: same props as Task 7. No new props.

- [ ] **Step 1: Add a shared helper for position-shifting handles**

The N/W/NW/NE/SW handles all follow the same shape: some combination of "shrink from this side and shift the origin" vs "just grow/shrink, no shift" (which E/S/SE already do). Add a single generic pointer-down handler parameterized by which edges are active, replacing the three specific ones from Task 7 (this keeps all 8 handles' logic in one place instead of duplicating the growing-only cases).

Replace the entire `<script>` block in `src/components/Desktop/Window/ResizeHandles.svelte` with:

```svelte
<script lang="ts">
	const {
		windowEl,
		min_width,
		min_height,
		disabled,
	}: {
		windowEl: HTMLElement;
		min_width: number;
		min_height: number;
		disabled: boolean;
	} = $props();

	type HandleId = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

	function parseTranslate(el: HTMLElement): { x: number; y: number } {
		const raw = getComputedStyle(el).translate;
		if (raw === 'none') return { x: 0, y: 0 };
		const [x, y] = raw.split(' ').map((v) => parseFloat(v));
		return { x, y };
	}

	function onPointerDown(handle: HandleId, e: PointerEvent) {
		if (disabled) return;
		e.preventDefault();
		e.stopPropagation();

		const target = e.currentTarget as HTMLElement;
		target.setPointerCapture(e.pointerId);

		const startX = e.clientX;
		const startY = e.clientY;
		const rect = windowEl.getBoundingClientRect();
		const startWidth = rect.width;
		const startHeight = rect.height;
		const startTranslate = parseTranslate(windowEl);

		const affectsEast = handle.includes('e');
		const affectsWest = handle.includes('w');
		const affectsNorth = handle.includes('n');
		const affectsSouth = handle.includes('s');

		function onPointerMove(e: PointerEvent) {
			const dx = e.clientX - startX;
			const dy = e.clientY - startY;

			let newWidth = startWidth;
			let newTx = startTranslate.x;
			if (affectsEast) newWidth = startWidth + dx;
			if (affectsWest) {
				newWidth = startWidth - dx;
				newTx = startTranslate.x + dx;
			}
			if (newWidth < min_width) {
				if (affectsWest) newTx -= min_width - newWidth;
				newWidth = min_width;
			}

			let newHeight = startHeight;
			let newTy = startTranslate.y;
			if (affectsSouth) newHeight = startHeight + dy;
			if (affectsNorth) {
				newHeight = startHeight - dy;
				newTy = startTranslate.y + dy;
			}
			if (newHeight < min_height) {
				if (affectsNorth) newTy -= min_height - newHeight;
				newHeight = min_height;
			}

			windowEl.style.width = `${newWidth}px`;
			windowEl.style.height = `${newHeight}px`;
			if (affectsWest || affectsNorth) {
				windowEl.style.translate = `${newTx}px ${newTy}px 1e-9px`;
			}
		}

		function onPointerUp(e: PointerEvent) {
			target.releasePointerCapture(e.pointerId);
			target.removeEventListener('pointermove', onPointerMove);
			target.removeEventListener('pointerup', onPointerUp);
		}

		target.addEventListener('pointermove', onPointerMove);
		target.addEventListener('pointerup', onPointerUp);
	}
</script>

{#if !disabled}
	<div class="handle n" onpointerdown={(e) => onPointerDown('n', e)}></div>
	<div class="handle s" onpointerdown={(e) => onPointerDown('s', e)}></div>
	<div class="handle e" onpointerdown={(e) => onPointerDown('e', e)}></div>
	<div class="handle w" onpointerdown={(e) => onPointerDown('w', e)}></div>
	<div class="handle ne" onpointerdown={(e) => onPointerDown('ne', e)}></div>
	<div class="handle nw" onpointerdown={(e) => onPointerDown('nw', e)}></div>
	<div class="handle se" onpointerdown={(e) => onPointerDown('se', e)}></div>
	<div class="handle sw" onpointerdown={(e) => onPointerDown('sw', e)}></div>
{/if}
```

The `1e-9px` third `translate` component matches the exact format `@neodrag/svelte` itself writes (confirmed by reading its source, `chunk-4ZITEWYV.js`) — not required for correctness, just kept consistent with what's already on the element between drags.

- [ ] **Step 2: Add the remaining handle styles**

Replace the `<style>` block with:

```svelte
<style>
	.handle {
		position: absolute;
		z-index: 1;
	}

	.handle.n,
	.handle.s {
		left: 8px;
		right: 8px;
		height: 6px;
		cursor: var(--system-cursor-vertical-resize), ns-resize;
	}
	.handle.n {
		top: -3px;
	}
	.handle.s {
		bottom: -3px;
	}

	.handle.e,
	.handle.w {
		top: 8px;
		bottom: 8px;
		width: 6px;
		cursor: var(--system-cursor-horizontal-resize), ew-resize;
	}
	.handle.e {
		right: -3px;
	}
	.handle.w {
		left: -3px;
	}

	.handle.ne,
	.handle.nw,
	.handle.se,
	.handle.sw {
		width: 10px;
		height: 10px;
	}
	.handle.nw {
		top: -3px;
		left: -3px;
		cursor: var(--system-cursor-diagonal-resize-1), nwse-resize;
	}
	.handle.se {
		bottom: -3px;
		right: -3px;
		cursor: var(--system-cursor-diagonal-resize-1), nwse-resize;
	}
	.handle.ne {
		top: -3px;
		right: -3px;
		cursor: var(--system-cursor-diagonal-resize-2), nesw-resize;
	}
	.handle.sw {
		bottom: -3px;
		left: -3px;
		cursor: var(--system-cursor-diagonal-resize-2), nesw-resize;
	}
</style>
```

- [ ] **Step 3: Update Window.svelte's usage — no change needed**

The `<ResizeHandles ... />` usage added in Task 7, Step 2 already passes all the props this expanded version needs. Confirm by reading `src/components/Desktop/Window/Window.svelte` — no edit required here.

- [ ] **Step 4: Manually verify each handle individually**

Run: `pnpm run dev`. For each of N, W, NW, NE, SW: drag it and confirm (a) the opposite edge/corner stays visually fixed in place while the dragged edge moves, and (b) the cursor icon matches the direction (if `diagonal-resize-1`/`diagonal-resize-2` turn out swapped — i.e. NW/SE show the wrong icon relative to NE/SW — swap which constant each pair uses in Step 2's CSS; the asset choice here was made from a 32px thumbnail and flagged as needing a live check).

- [ ] **Step 5: Verify no jump when dragging immediately after a resize**

This is the critical regression test for the position-shifting mechanism:

1. Resize a window from its west (left) edge, shrinking or growing it.
2. Release the pointer.
3. Immediately grab the window's title bar and drag it to a new location.
4. Confirm the window moves smoothly from wherever it visually was after the resize — no snap/jump back to its pre-resize position at the start of the drag.
5. Repeat using the north edge and the northwest corner (the other handles that shift `translate`).
6. Repeat once more, but this time maximize and un-maximize the window after the resize, before dragging — confirm the maximize/restore animation and the drag afterward both still behave correctly (the resize's `translate` write composes with `maximizeApp`'s existing save/restore of `windowEl.style.transform`/`.translate`, which are separate CSS properties from each other).

Expected: no jump in any case. If a jump does occur, do not attempt to fix it by calling `@neodrag/svelte`'s exported `instances` map or any `ctx.setForcedPosition`-style API directly — that was tried during design and reliably broke repainting. Stop and re-open the design conversation instead.

**Resolution (recorded after execution):** a jump *did* occur — see `task-8-report.md`. The design-phase "no jump" verification turned out to be a false negative (its drag technique never actually engaged neodrag's gesture detection). The eventual fix does read/write the `instances` map, but not the mechanism this step warned about: it's a single non-reactive `ctx.offset` field write on `pointerup`/`pointercancel`, not the reactive `Compartment`/`setForcedPosition`-from-outside-the-lifecycle approach that broke painting during design. See the corrected design spec (`2026-08-03-cursors-and-window-resize-design.md`, "Implementation: window resizing") and `task-8-fix-report.md` for the full explanation.

- [ ] **Step 6: Commit**

```bash
git add src/components/Desktop/Window/ResizeHandles.svelte
git commit -m "Add top/left/corner window resize handles with position shifting"
```

---

## Self-Review Notes

- **Spec coverage:** All mapped scenarios from the design spec's asset table have a task — pointer/text-select/unavailable (Task 2), move (Task 4), alt-select (Task 5), pirate (Task 6), all resize cursors + resizing itself (Tasks 7-8). `precision-select`, `handwriting`, `busy`, `working-in-background` are deliberately left unused per the spec — no task needed.
- **Type consistency:** `ResizeHandles` props (`windowEl`, `min_width`, `min_height`, `disabled`) are identical between Task 7's initial version and Task 8's replacement — Task 8 only replaces the `<script>`/`<style>` bodies, not the prop contract, so `Window.svelte`'s usage from Task 7 Step 2 needs no changes.
- **Scope:** Kept to one cohesive area (cursors + the resize feature they depend on), per the user's explicit choice of one combined spec over splitting it. Tasks are still independently reviewable/revertable (7 vs 8, and 1-6 each stand alone).
