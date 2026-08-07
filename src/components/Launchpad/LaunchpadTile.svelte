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
