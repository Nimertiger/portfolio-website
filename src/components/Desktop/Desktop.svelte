<script>
	import Dock from '../Dock/Dock.svelte';
	import Launchpad from '../Launchpad/Launchpad.svelte';
	import Spotlight from '../Spotlight/Spotlight.svelte';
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
</script>

<svelte:window onkeydown={onKeydown} onkeyup={onKeyup} onblur={onWindowBlur} />

<div bind:this={mainEl} class="container">
	<main>
		<TopBar />
		<DesktopIcons />
		<WindowsArea />
		<Dock />
	</main>

	<Wallpaper />
	<Launchpad />
	<Spotlight />
	<BootupScreen />
	<SystemUpdate />

	<ContextMenu target_element={mainEl} />
</div>

<style>
	.container {
		height: 100%;
		width: 100%;
	}

	main {
		position: relative;

		height: 100%;
		width: 100%;

		display: grid;
		grid-template-rows: auto 1fr auto;
	}
</style>
