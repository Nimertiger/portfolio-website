<script lang="ts">
	import { untrack } from 'svelte';
	import MagnifyIcon from '~icons/mdi/magnify';
	import { elevation } from '🍎/actions';
	import { launchpad_tiles, type LaunchpadTile } from '🍎/configs/launchpad/launchpad.config.ts';
	import { apps } from '🍎/state/apps.svelte.ts';
	import { is_launchpad_open } from '🍎/state/launchpad.svelte.ts';
	import { is_spotlight_open } from '🍎/state/spotlight.svelte.ts';

	type LiquidGlassWindow = {
		__liquid_glass?: {
			createGlass: (
				node: HTMLElement,
				options: Record<string, unknown>,
			) => { update: (o: Record<string, unknown>) => void; destroy: () => void };
		};
	};

	const MAX_RESULTS = 9;

	let query = $state('');
	let selected_index = $state(0);
	let search_input_el = $state<HTMLInputElement>();
	let panel_el = $state<HTMLElement>();

	const results = $derived(
		query.trim().length === 0
			? []
			: launchpad_tiles
					.filter((tile) => tile.keywords.toLowerCase().includes(query.trim().toLowerCase()))
					.slice(0, MAX_RESULTS),
	);

	// Only the bare search row is a true pill (rounded ends); once results or a
	// "No Results" message push the panel taller, it reads as a rounded rect
	// instead — a full pill on a tall box would balloon into a giant stadium.
	const is_expanded = $derived(results.length > 0 || query.trim().length > 0);

	function close() {
		is_spotlight_open.value = false;
	}

	function open_tile(tile: LaunchpadTile) {
		// Decorative tiles (tools that don't run in a browser) have nothing to open —
		// same as clicking one in Launchpad, it's a no-op rather than a dead click.
		if (tile.kind !== 'app') return;

		apps.open[tile.app_id] = true;
		apps.active = tile.app_id;
		close();
	}

	function on_window_keydown(e: KeyboardEvent) {
		if (!is_spotlight_open.value) return;

		if (e.key === 'Escape') {
			close();
			return;
		}

		if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (results.length) selected_index = (selected_index + 1) % results.length;
			return;
		}

		if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (results.length) selected_index = (selected_index - 1 + results.length) % results.length;
			return;
		}

		if (e.key === 'Enter') {
			const tile = results[selected_index];
			if (tile) open_tile(tile);
		}
	}

	// Capture phase so this runs before the Spotlight toggle button's own onclick —
	// otherwise closing here and toggling there in the same click would cancel out.
	// The toggle button marks itself with data-spotlight-toggle so its own click is
	// left for its own handler instead of being treated as "outside".
	function on_window_click_capture(e: MouseEvent) {
		if (!is_spotlight_open.value) return;

		const target = e.target as HTMLElement;
		if (panel_el?.contains(target)) return;
		if (target.closest('[data-spotlight-toggle]')) return;

		close();
	}

	// Reset query/selection every time Spotlight closes, regardless of why.
	$effect(() => {
		if (!is_spotlight_open.value) {
			query = '';
			selected_index = 0;
		}
	});

	// Clamp selection whenever the result set narrows (e.g. while typing).
	$effect(() => {
		if (selected_index >= results.length) selected_index = Math.max(0, results.length - 1);
	});

	// Focus the search box every time Spotlight opens, and close Launchpad if it
	// was open — the two overlays don't make sense open at the same time.
	$effect(() => {
		if (is_spotlight_open.value) {
			untrack(() => {
				is_launchpad_open.value = false;
				search_input_el?.focus();
			});
		}
	});

	// Bends an aligned copy of the real desktop wallpaper behind the panel, using
	// liquidglass.dev's raw createGlass() engine in its default 'content' mode: a
	// plain CSS `filter: url(#...)` on a cloned background, which is genuine
	// refraction in every browser engine — unlike `mode: 'backdrop'`, which only
	// bends via `backdrop-filter: url()` in Chromium and is a flat CSS blur with
	// no lens at all everywhere else (Firefox included).
	function liquid_glass_backdrop(node: HTMLElement, params: { radius: number } = { radius: 22 }) {
		let destroyed = false;
		let glass: { update: (o: Record<string, unknown>) => void; destroy: () => void } | null = null;
		let current_radius = params.radius;

		const clone = document.createElement('span');
		clone.setAttribute('aria-hidden', 'true');
		clone.style.position = 'absolute';
		clone.style.left = '0';
		clone.style.top = '0';
		node.appendChild(clone);

		function align() {
			const source = document.querySelector<HTMLElement>('.background-cover');
			if (!source) return;

			const node_rect = node.getBoundingClientRect();
			const source_rect = source.getBoundingClientRect();
			const cs = getComputedStyle(source);

			clone.style.backgroundImage = cs.backgroundImage;
			clone.style.backgroundSize = cs.backgroundSize;
			clone.style.backgroundPosition = cs.backgroundPosition;
			clone.style.backgroundRepeat = cs.backgroundRepeat;
			clone.style.width = `${source_rect.width}px`;
			clone.style.height = `${source_rect.height}px`;
			clone.style.transform = `translate(${source_rect.left - node_rect.left}px, ${source_rect.top - node_rect.top}px)`;
		}

		function sync() {
			align();
			if (destroyed) return;

			const rect = node.getBoundingClientRect();
			if (!rect.width || !rect.height) return;

			// Keep the bent rim a roughly constant width even as the panel grows taller
			// to fit search results, instead of the bend thinning out on a bigger box.
			const half_min = Math.min(rect.width, rect.height) / 2;
			const bezel = Math.min(1, 26 / half_min);

			const options = {
				x: 0,
				y: 0,
				width: rect.width,
				height: rect.height,
				radius: current_radius,
				refraction: 48,
				bezel,
				curvature: 2.6,
				chroma: 0.12,
				specular: 0.9,
				specularWidth: 2.5,
				clip: true,
			};

			if (glass) {
				glass.update(options);
				return;
			}

			// Loaded globally in index.html, not imported here: Vite refuses to bundle an
			// import of a public/ JS file, since it's served as-is rather than processed.
			const create_glass = (window as unknown as LiquidGlassWindow).__liquid_glass
				?.createGlass;
			if (!create_glass) return;
			glass = create_glass(node, options);
		}

		sync();

		const resize_observer = new ResizeObserver(sync);
		resize_observer.observe(node);
		window.addEventListener('resize', sync);

		return {
			update(new_params: { radius: number }) {
				current_radius = new_params.radius;
				sync();
			},
			destroy() {
				destroyed = true;
				resize_observer.disconnect();
				window.removeEventListener('resize', sync);
				glass?.destroy();
				clone.remove();
			},
		};
	}
</script>

<svelte:window onkeydown={on_window_keydown} onclickcapture={on_window_click_capture} />

{#if is_spotlight_open.value}
	<div class="spotlight-position">
		<div bind:this={panel_el} class="spotlight" class:expanded={is_expanded} use:elevation={'spotlight'}>
			<div
				class="spotlight-glass"
				use:liquid_glass_backdrop={{ radius: is_expanded ? 22 : 999 }}
			></div>
			<div class="spotlight-tint"></div>
			<div class="spotlight-sheen"></div>

			<div class="spotlight-content">
				<div class="search-row">
					<MagnifyIcon class="spotlight-icon" />
					<input
						type="text"
						placeholder="Spotlight Search"
						bind:value={query}
						bind:this={search_input_el}
					/>
				</div>

				{#if results.length > 0}
					<ul class="results">
						{#each results as tile, i (tile.title)}
							<li>
								<button
									class="result"
									class:selected={i === selected_index}
									onmouseenter={() => (selected_index = i)}
									onclick={() => open_tile(tile)}
								>
									<img src={tile.icon} alt="" draggable="false" />
									<span>{tile.title}</span>
								</button>
							</li>
						{/each}
					</ul>
				{:else if query.trim().length > 0}
					<p class="no-results">No Results</p>
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	.spotlight-position {
		position: fixed;
		top: 12vh;
		left: 50%;
		transform: translateX(-50%);

		width: 40rem;
		max-width: calc(100vw - 2rem);
	}

	.spotlight {
		position: relative;
		overflow: hidden;

		/* A pill at rest — a full capsule on a box this short — settles into a
		   modest rounded rect once results push it taller (see .expanded). */
		border-radius: 9999px;
		box-shadow:
			0 4px 12px hsla(0, 0%, 0%, 0.18),
			0 1px 3px hsla(0, 0%, 0%, 0.12);

		font-family: var(--system-font-family);

		&.expanded {
			border-radius: 1.375rem;
		}
	}

	.spotlight-glass {
		position: absolute;
		inset: 0;
		overflow: hidden;

		border-radius: inherit;
	}

	.spotlight-tint {
		position: absolute;
		inset: 0;

		background-color: hsla(220, 25%, 8%, 0.1);
	}

	/* Fakes the curved-glass lighting cues a flat gradient backdrop can't supply
	   on its own: a bright highlight along the top rim and a soft shade pooling
	   at the bottom, like light grazing a convex surface. */
	.spotlight-sheen {
		position: absolute;
		inset: 0;

		box-shadow: inset 0 -14px 20px -10px hsla(0, 0%, 0%, 0.3);
		background: linear-gradient(
			180deg,
			hsla(0, 0%, 100%, 0.08) 0%,
			hsla(0, 0%, 100%, 0.02) 35%,
			hsla(0, 0%, 100%, 0.06) 100%
		);
	}

	.spotlight-content {
		position: relative;

		padding: 0.75rem;
	}

	.search-row {
		display: flex;
		align-items: center;
		gap: 0.6rem;

		padding: 0.5rem 0.6rem;
	}

	:global(.spotlight-icon) {
		flex-shrink: 0;

		width: 1.3rem;
		height: 1.3rem;

		color: hsla(0, 0%, 100%, 0.85);
		filter: drop-shadow(0 1px 3px hsla(0, 0%, 0%, 0.5));
	}

	.search-row input {
		flex: 1 1 auto;

		border: none;
		background: transparent;
		color: white;
		text-shadow: 0 1px 3px hsla(0, 0%, 0%, 0.5);

		font-size: 1.3rem;

		&::placeholder {
			color: hsla(0, 0%, 100%, 0.7);
		}

		&:focus,
		&:focus-visible {
			outline: none;
			box-shadow: none;
		}
	}

	.results {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;

		margin-top: 0.4rem;
		padding-top: 0.5rem;

		border-top: 1px solid hsla(0, 0%, 100%, 0.15);
	}

	.result {
		display: flex;
		align-items: center;
		gap: 0.7rem;

		width: 100%;

		padding: 0.4rem 0.6rem;
		border: none;
		border-radius: 0.5rem;

		background: none;
		color: white;
		text-shadow: 0 1px 3px hsla(0, 0%, 0%, 0.5);

		text-align: left;

		cursor: var(--system-cursor-default), auto;

		&.selected {
			background-color: hsla(0, 0%, 100%, 0.18);
		}

		img {
			width: 1.7rem;
			height: 1.7rem;
			object-fit: contain;

			flex-shrink: 0;
		}

		span {
			font-size: 0.95rem;
		}
	}

	.no-results {
		margin-top: 0.4rem;
		padding: 0.6rem;

		color: hsla(0, 0%, 100%, 0.6);

		font-size: 0.9rem;
		text-align: center;
	}
</style>
