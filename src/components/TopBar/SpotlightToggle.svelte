<script lang="ts">
	import MagnifyIcon from '~icons/mdi/magnify';
	import { is_spotlight_open } from '🍎/state/spotlight.svelte.ts';

	function toggle() {
		is_spotlight_open.value = !is_spotlight_open.value;
	}
</script>

<button data-spotlight-toggle onclick={toggle} aria-label="Spotlight Search">
	<MagnifyIcon />
</button>

<style>
	button {
		height: 100%;
		width: max-content;

		padding: 0 0.5rem;

		border-radius: 0.25rem;

		:global(svg) {
			height: 0.95rem;
			width: 0.95rem;

			color: var(--system-color-light-contrast);
		}
	}
</style>
