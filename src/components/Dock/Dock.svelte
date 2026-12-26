<svelte:options runes={true} />

<script lang="ts">
	import { elevation } from '🍎/actions';
	import { apps_config } from '🍎/configs/apps/apps-config';
	import { apps } from '🍎/state/apps.svelte';
	import { system_needs_update } from '🍎/state/system.svelte';
	import { is_dock_hidden } from '🍎/state/dock.svelte';
	import { preferences } from '🍎/state/preferences.svelte';
	import DockItem from './DockItem.svelte';
	import { untrack } from 'svelte';

	let dock_mouse_x = $state<number | null>(null);

	const HIDDEN_DOCK_THRESHOLD = 30;
	let bodyHeight = $state(0);
	let mouseY = $state(0);

	let dockContainerEl = $state<HTMLElement>();

	const debug_dock =
		typeof location !== 'undefined' && new URLSearchParams(location.search).has('debug_dock');
	let debug_pointer_count = $state(0);
	let debug_finder_width = $state<number | null>(null);
	let debug_last_pointer_type = $state('—');

	// Pointer Events unify mouse, touch and pen under one API: the magnify
	// effect is driven by the pointer's position while it's down/hovering,
	// regardless of input type. `touch-action: none` (below) stops the browser's
	// own scroll/zoom gestures, so no preventDefault() juggling is needed here.
	function on_pointer_move(event: PointerEvent) {
		dock_mouse_x = event.clientX;
		// Keeps the fullscreen auto-hide check (below) correct for touch too — it
		// compares mouseY against the screen bottom, but mouseY is otherwise only
		// ever set by a real `mousemove`, which touch input never fires. Left
		// unset, that check always saw a stale mouseY and reset dock_mouse_x to
		// null on every touch, the instant this handler set it.
		mouseY = event.clientY;

		if (debug_dock) {
			debug_pointer_count++;
			debug_last_pointer_type = event.pointerType;
			debug_finder_width =
				document
					.querySelector<HTMLImageElement>('.dock-open-app-button.finder img')
					?.getBoundingClientRect().width ?? null;
		}
	}

	function on_pointer_leave() {
		dock_mouse_x = null;
	}

	function on_pointer_up(event: PointerEvent) {
		// Mouse already fires its own native click; only touch/pen need a manual
		// one, since a pointer that moved across several icons before lifting
		// won't reliably fire a native click on the icon it ends up over.
		if (event.pointerType === 'touch' || event.pointerType === 'pen') {
			const target = document.elementFromPoint(event.clientX, event.clientY);
			target?.closest<HTMLButtonElement>('button.dock-open-app-button')?.click();
		}
	}

	function on_pointer_cancel() {
		dock_mouse_x = null;
	}

	$effect(() => {
		// Due to how pointer-events: none works, if dock auto opens, you move away, it won't close automatically.
		// So close it manually if mouse pointer goes out of the dock area.
		if (Math.abs(mouseY - bodyHeight) > dockContainerEl?.clientHeight) {
			untrack(() => (dock_mouse_x = null));
		}

		/**
		 * if mouseX != null then show the dock. No matter what
		 * When it becomes null, Then use the mouseY and bodyHeight to determine if the dock should be hidden
		 */
		if (dock_mouse_x !== null) {
			untrack(() => (is_dock_hidden.value = false));
			return;
		}

		if (!Object.values(apps.fullscreen).some(Boolean)) {
			untrack(() => (is_dock_hidden.value = false));
			return;
		}

		untrack(() => (is_dock_hidden.value = Math.abs(mouseY - bodyHeight) > HIDDEN_DOCK_THRESHOLD));
	});
</script>

<svelte:body onmousemove={({ y }) => (mouseY = y)} />

<svelte:window bind:innerHeight={bodyHeight} />

<section
	class="dock-container"
	class:dock-hidden={is_dock_hidden.value}
	bind:this={dockContainerEl}
	use:elevation={'dock'}
>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="dock-el"
		class:hidden={is_dock_hidden.value}
		onpointerdown={on_pointer_move}
		onpointermove={on_pointer_move}
		onpointerup={on_pointer_up}
		onpointerleave={on_pointer_leave}
		onpointercancel={on_pointer_cancel}
	>
		{#each Object.entries(apps_config).filter(([, config]) => config.show_in_dock) as [appID, config]}
			{#if config.dock_breaks_before}
				<div class="divider" aria-hidden="true"></div>
			{/if}

			<DockItem mouse_x={dock_mouse_x} app_id={appID} needs_update={system_needs_update.value} />
		{/each}
	</div>
</section>

{#if debug_dock}
	<div class="dock-debug-hud">
		pointer events: {debug_pointer_count} | type: {debug_last_pointer_type} | dock_mouse_x: {dock_mouse_x ??
			'null'} | finder img width: {debug_finder_width ?? '—'} | vv.scale: {typeof visualViewport !==
		'undefined'
			? visualViewport?.scale
			: '—'} | reduced_motion: {preferences.reduced_motion}
	</div>
{/if}

<style>
	.dock-container {
		padding-bottom: 0.7rem;
		left: 0;
		bottom: 0;

		width: 100%;
		height: 5.2rem;

		padding: 0.4rem;

		display: flex;
		justify-content: center;

		&:not(.dock-hidden) {
			pointer-events: none;
		}
	}

	.dock-el {
		background-color: hsla(var(--system-color-light-hsl), 0.4);

		box-shadow:
			inset 0 0 0 0.2px hsla(var(--system-color-grey-100-hsl), 0.7),
			0 0 0 0.2px hsla(var(--system-color-grey-900-hsl), 0.7),
			hsla(0, 0%, 0%, 0.3) 2px 5px 19px 7px;

		position: relative;

		padding: 0.3rem;

		border-radius: 1.2rem;

		height: 100%;

		display: flex;
		align-items: flex-end;

		transition: transform 0.3s ease;

		touch-action: none;

		&:not(.hidden) {
			pointer-events: auto;
		}

		&.hidden {
			transform: translate3d(0, 200%, 0);

			&::before {
				width: calc(100% - 2px);
				height: calc(100% - 2px);

				margin-top: 1px;
				margin-left: 1px;
			}
		}

		&::before {
			content: '';

			border-radius: 20px;

			width: 100%;
			height: 100%;

			border: inherit;

			backdrop-filter: blur(10px);

			position: absolute;
			top: 0;
			left: 0;

			z-index: -1;
		}
	}

	.dock-debug-hud {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 999999;

		background: black;
		color: lime;

		font-size: 10px;
		font-family: monospace;
		padding: 4px;

		pointer-events: none;
	}

	.divider {
		height: 100%;
		width: 0.2px;

		background-color: hsla(var(--system-color-dark-hsl), 0.3);

		margin: 0 4px;
	}
</style>
