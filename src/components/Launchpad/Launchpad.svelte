<script lang="ts">
	import { untrack } from 'svelte';
	import { sineInOut } from 'svelte/easing';
	import MagnifyIcon from '~icons/mdi/magnify';
	import { elevation } from '🍎/actions';
	import { launchpad_tiles } from '🍎/configs/launchpad/launchpad.config.ts';
	import { apps } from '🍎/state/apps.svelte.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';
	import { is_launchpad_open } from '🍎/state/launchpad.svelte.ts';
	import { is_spotlight_open } from '🍎/state/spotlight.svelte.ts';
	import LaunchpadTile from './LaunchpadTile.svelte';

	const TILES_PER_PAGE = 16;

	let query = $state('');
	let current_page = $state(0);
	let search_input_el = $state<HTMLInputElement>();

	const is_searching = $derived(query.trim().length > 0);

	// Fallback width for browsers without `field-sizing: content` support (Firefox, and
	// Safari only very recently) — without this, the input would fall back to its default
	// intrinsic width, which `max-width: 8rem` would then clamp to exactly 8rem, reproducing
	// the original off-center bug. `field-sizing: content` overrides this in browsers that
	// support it; this is just the approximation for browsers that don't.
	const input_width_ch = $derived(Math.max(query.length, 'Search'.length) + 1);

	const filtered_tiles = $derived(
		launchpad_tiles.filter((tile) =>
			tile.keywords.toLowerCase().includes(query.trim().toLowerCase()),
		),
	);

	const page_count = $derived(Math.ceil(launchpad_tiles.length / TILES_PER_PAGE));

	// Search results show as one flat, unpaginated list — pagination only applies to browsing.
	const visible_tiles = $derived(
		is_searching
			? filtered_tiles
			: filtered_tiles.slice(
					current_page * TILES_PER_PAGE,
					(current_page + 1) * TILES_PER_PAGE,
				),
	);

	let touch_start_x: number | null = null;
	let touch_start_y: number | null = null;

	const SWIPE_THRESHOLD = 50;

	// Lets a finger swipe between Launchpad pages on touch devices, mirroring
	// the pagination dots. Desktop mouse interaction is unaffected since these
	// events never fire without a touchscreen.
	function on_grid_touch_start(e: TouchEvent) {
		const touch = e.touches[0];
		if (!touch) return;
		touch_start_x = touch.clientX;
		touch_start_y = touch.clientY;
	}

	function on_grid_touch_end(e: TouchEvent) {
		if (touch_start_x === null || touch_start_y === null) return;

		const touch = e.changedTouches[0];
		const start_x = touch_start_x;
		const start_y = touch_start_y;
		touch_start_x = null;
		touch_start_y = null;

		if (!touch || is_searching || page_count <= 1) return;

		const delta_x = touch.clientX - start_x;
		const delta_y = touch.clientY - start_y;

		if (Math.abs(delta_x) < SWIPE_THRESHOLD || Math.abs(delta_x) < Math.abs(delta_y)) return;

		current_page =
			delta_x < 0 ? Math.min(current_page + 1, page_count - 1) : Math.max(current_page - 1, 0);
	}

	// Without a touchend, e.g. if the browser decided to take over the gesture
	// itself (see touch-action: none below), the next swipe's delta would
	// otherwise be computed from this stale start point.
	function on_grid_touch_cancel() {
		touch_start_x = null;
		touch_start_y = null;
	}

	function close() {
		is_launchpad_open.value = false;
	}

	function onBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) close();
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && is_launchpad_open.value) {
			close();
			return;
		}

		// Cmd+K (or Ctrl+K on non-Mac) opens Launchpad straight into the search box.
		// Deliberately not Cmd+Space: real macOS intercepts that at the OS level before
		// it ever reaches the browser, so it wouldn't reliably work for Mac visitors.
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			is_launchpad_open.value = true;
		}
	}

	function launchpad_transition(
		_: HTMLElement,
		{ duration = preferences.reduced_motion ? 0 : 300 }: SvelteTransitionConfig = {},
	): SvelteTransitionReturnType {
		return {
			duration,
			easing: sineInOut,
			css: (t) => `opacity: ${t}; transform: scale(${1.2 - t * 0.2})`,
		};
	}

	// Reset the search box and page every time Launchpad closes, regardless of why.
	$effect(() => {
		if (!is_launchpad_open.value) {
			query = '';
			current_page = 0;
		}
	});

	// Focus the search box every time Launchpad opens, and close Spotlight if it
	// was open — the two overlays don't make sense open at the same time.
	$effect(() => {
		if (is_launchpad_open.value) {
			untrack(() => (is_spotlight_open.value = false));
			search_input_el?.focus();
		}
	});

	// If a window gains focus while Launchpad is open — whether via a tile click above, or
	// by clicking a different Dock icon directly (the Dock stays clickable on top of this
	// overlay) — close Launchpad so the newly-focused window is visible.
	$effect(() => {
		apps.active;
		if (untrack(() => is_launchpad_open.value)) untrack(close);
	});
</script>

<svelte:window onkeydown={onKeydown} />

{#if is_launchpad_open.value}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<section
		class="launchpad"
		onclick={onBackdropClick}
		use:elevation={'launchpad'}
		transition:launchpad_transition
	>
		<div class="search-box">
			<MagnifyIcon class="search-icon" />
			<input
				type="search"
				placeholder="Search"
				bind:value={query}
				bind:this={search_input_el}
				style:width="{input_width_ch}ch"
			/>
		</div>

		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="grid"
			onclick={onBackdropClick}
			ontouchstart={on_grid_touch_start}
			ontouchend={on_grid_touch_end}
			ontouchcancel={on_grid_touch_cancel}
		>
			{#each visible_tiles as tile (tile.title)}
				<LaunchpadTile {tile} />
			{/each}
		</div>

		{#if !is_searching && page_count > 1}
			<div class="pagination-dots">
				{#each { length: page_count } as _, i}
					<button
						class="dot"
						class:active={i === current_page}
						aria-label="Page {i + 1} of {page_count}"
						onclick={() => (current_page = i)}
					></button>
				{/each}
			</div>
		{/if}
	</section>
{/if}

<style>
	.launchpad {
		position: fixed;
		inset: 0;

		display: flex;
		flex-direction: column;
		align-items: center;

		padding: 3rem 2rem 2rem;

		background-color: hsla(0, 0%, 0%, 0.3);
		backdrop-filter: blur(40px);
	}

	.search-box {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;

		width: 100%;
		max-width: 16rem;
		margin: 0 auto 2.5rem;

		padding: 0.4rem 0.9rem;

		border-radius: 0.3rem;
		border: 1px solid hsla(0, 0%, 100%, 0.15);

		background-color: hsla(0, 0%, 100%, 0.1);

		transition:
			background-color 150ms ease,
			border-color 150ms ease;

		&:focus-within {
			border-color: hsla(0, 0%, 100%, 0.25);
			background-color: hsla(0, 0%, 100%, 0.15);
		}

		:global(.search-icon) {
			flex-shrink: 0;

			width: 0.95rem;
			height: 0.95rem;

			color: hsla(0, 0%, 100%, 0.7);
		}

		input {
			/* Hugs the placeholder/typed text instead of reserving a fixed 8rem box —
			   a fixed width left the icon+text pair looking shoved to one side, since
			   the icon sits outside the input and can't help balance its empty space.
			   field-sizing is Chrome-only (not Firefox, only very recent Safari); the
			   inline `style:width` (input_width_ch, in the script above) is the fallback
			   for everyone else, so this isn't Chrome-only in practice. */
			field-sizing: content;
			min-width: 3.5rem;
			max-width: 8rem;
			flex-shrink: 0;

			/* type="search" carries Chrome's native decoration (including a focus
			   rectangle `outline` can't reach) — appearance: none drops it so our
			   own styling is all that renders. */
			appearance: none;
			-webkit-appearance: none;

			/* type="search" still draws its own cancel/decoration buttons even with
			   appearance: none above — those show up as a small square. */
			&::-webkit-search-decoration,
			&::-webkit-search-cancel-button,
			&::-webkit-search-results-button,
			&::-webkit-search-results-decoration {
				display: none;
			}

			border: none;
			background: transparent;
			color: white;

			font-size: 0.85rem;
			text-align: left;

			&::placeholder {
				color: hsla(0, 0%, 100%, 0.7);
			}

			&:focus,
			&:focus-visible {
				outline: none;
				box-shadow: none;
			}
		}
	}

	.grid {
		touch-action: none;

		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
		gap: 1.5rem;

		width: 100%;
		max-width: 60rem;
	}

	.pagination-dots {
		display: flex;
		gap: 0.6rem;

		/* Absolutely positioned (not flex auto-margin) so it's always a fixed
		   distance above the Dock (height: 5.2rem in Dock.svelte), regardless
		   of viewport height, zoom level, or how tall the grid content is. */
		position: absolute;
		bottom: 6.5rem;
		left: 50%;
		transform: translateX(-50%);
	}

	.dot {
		width: 7px;
		height: 7px;

		padding: 0;
		border: none;
		border-radius: 50%;

		background-color: hsla(0, 0%, 100%, 0.35);

		cursor: var(--system-cursor-default), auto;

		transition: background-color 150ms ease;

		&.active {
			background-color: hsla(0, 0%, 100%, 0.9);
		}

		&:hover {
			background-color: hsla(0, 0%, 100%, 0.6);
		}
	}
</style>
