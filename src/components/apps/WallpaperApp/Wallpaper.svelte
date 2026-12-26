<script lang="ts">
	import { untrack } from 'svelte';
	import { elevation } from '🍎/actions';
	import { wallpapers_config } from '🍎/configs/wallpapers/wallpaper.config.ts';
	import { smaller_closest_value } from '🍎/helpers/smaller-closest-value.ts';
	import { create_interval } from '🍎/state/interval.svelte.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	let visible_background_image = $state(preferences.wallpaper.image);
	let visible_background_position = $state(
		wallpapers_config[preferences.wallpaper.id]?.background_position ?? 'center',
	);

	const interval = create_interval(5 * 1000);

	$effect(() => {
		interval.value;
		preferences.theme.scheme;

		if (wallpapers_config[preferences.wallpaper.id].type === 'standalone') {
			untrack(
				() => (preferences.wallpaper.image = wallpapers_config[preferences.wallpaper.id].image),
			);
			return;
		}

		/** Only dynamic and light/dark wallpaper logic to tackle */
		// Now check if user really wants the change to happen.

		untrack(handleTheme);
		untrack(handleWallpaper);
	});

	function handleWallpaper() {
		const wallpaperTimestampsMap = wallpapers_config[preferences.wallpaper.id].timestamps.wallpaper;
		const timestamps = Object.keys(wallpaperTimestampsMap);

		// When the wallpaper doesn't drive the theme, the user picked the theme
		// manually — so the photo shown should match that choice, not the literal
		// clock (which is what the real hour would otherwise follow).
		const themeTimestampsMap = wallpapers_config[preferences.wallpaper.id].timestamps.theme;
		const hour = preferences.wallpaper.canControlTheme
			? new Date().getHours()
			: Number(
					Object.entries(themeTimestampsMap).find(
						([, scheme]) => scheme === preferences.theme.scheme,
					)?.[0] ?? new Date().getHours(),
				);

		const minTimestamp = Math.min(...timestamps);
		const maxTimestamp = Math.max(...timestamps);

		if (hour > maxTimestamp || hour < minTimestamp) {
			// Go for the min timestamp value
			if (wallpaperTimestampsMap[maxTimestamp]) {
				preferences.wallpaper.image = wallpaperTimestampsMap[maxTimestamp];
			}

			return;
		}

		// Now set the right timestamp
		const chosenTimeStamp = smaller_closest_value(timestamps, hour);

		if (wallpaperTimestampsMap[chosenTimeStamp]) {
			preferences.wallpaper.image = wallpaperTimestampsMap[chosenTimeStamp];
		}
	}

	function handleTheme() {
		if (!preferences.wallpaper.canControlTheme) return;

		const date = new Date();
		const hour = date.getHours();

		const themeTimestampsMap = wallpapers_config[preferences.wallpaper.id].timestamps.theme;
		const timestamps = Object.keys(themeTimestampsMap);

		const minTimestamp = Math.min(...timestamps);
		const maxTimestamp = Math.max(...timestamps);

		if (hour > maxTimestamp || hour < minTimestamp) {
			// Go for the min timestamp value
			preferences.theme.scheme = 'dark';
			return;
		}

		// Now set the right timestamp
		const chosenTimeStamp = smaller_closest_value(timestamps, hour);
		preferences.theme.scheme = themeTimestampsMap?.[chosenTimeStamp] || 'light';
	}

	function previewImageOnLoad() {
		visible_background_image = preferences.wallpaper.image;
		visible_background_position =
			wallpapers_config[preferences.wallpaper.id]?.background_position ?? 'center';
	}
</script>

<!-- This preload and render the image for browser but invisible to user -->
<img src={preferences.wallpaper.image} aria-hidden="true" alt="" onload={previewImageOnLoad} />

<div
	class="background-cover"
	style:background-image="url({visible_background_image})"
	style:background-position={visible_background_position}
	use:elevation={'wallpaper'}
></div>

<style>
	img {
		height: 1px;
		width: 1px;

		display: none;
	}

	.background-cover {
		height: 100%;
		width: 100%;

		position: fixed;
		top: 0;
		left: 0;

		will-change: background-image;

		transition: background-image 150ms ease-in;

		background-repeat: no-repeat;
		background-size: cover;
	}
</style>
