<script lang="ts">
	import { onDestroy, onMount } from 'svelte';

	import DarkMode from '~icons/gg/dark-mode';
	import CheckedIcon from '~icons/ic/outline-check';
	import TransitionMaskedIcon from '~icons/mdi/transition-masked';
	import NotchIcon from '~icons/pepicons/smartphone-notch';

	import { colors } from '🍎/configs/theme/colors.config';
	import { wallpapers_config } from '🍎/configs/wallpapers/wallpaper.config';
	import { apps } from '🍎/state/apps.svelte.ts';
	import { should_show_notch } from '🍎/state/menubar.svelte';
	import { now_playing, subscribeNowPlaying } from '🍎/state/now-playing.svelte.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	import ActionCenterSurface from './ActionCenterSurface.svelte';
	import ActionCenterTile from './ActionCenterTile.svelte';

	let {
		is_theme_warning_dialog_open: _is_theme_warning_dialog_open = $bindable(),
	}: { is_theme_warning_dialog_open: boolean } = $props();

	let containerEl: HTMLElement;

	function toggleTheme() {
		if (
			wallpapers_config[preferences.wallpaper.id].type === 'dynamic' &&
			preferences.wallpaper.canControlTheme
		) {
			_is_theme_warning_dialog_open = true;
			return;
		}

		preferences.theme.scheme = preferences.theme.scheme === 'light' ? 'dark' : 'light';
	}

	function toggleNotch() {
		should_show_notch.value = !should_show_notch.value;
	}

	function toggleMotionPreference() {
		preferences.reduced_motion = !preferences.reduced_motion;
	}

	function openWallpapersApp() {
		apps.open.wallpapers = true;
		apps.active = 'wallpapers';
	}

	function openSpotifyApp() {
		apps.open['spotify-disco'] = true;
		apps.active = 'spotify-disco';
	}

	let unsubscribeNowPlaying: () => void;

	onMount(() => {
		containerEl?.focus();
		unsubscribeNowPlaying = subscribeNowPlaying();
	});

	onDestroy(() => unsubscribeNowPlaying?.());
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<section
	class="container"
	class:dark={preferences.theme.scheme === 'dark'}
	tabindex={-1}
	bind:this={containerEl}
>
	<!-- Main controls: Wifi, Bluetooth, Airdrop -->
	<ActionCenterSurface
		grid={[
			[1, 6],
			[1, 2],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={toggleTheme}>
			<span class="toggle-icon" class:filled={preferences.theme.scheme === 'dark'}>
				<DarkMode />
			</span>
			Dark mode
		</ActionCenterTile>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[7, 6],
			[1, 2],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={toggleMotionPreference}>
			<span class="toggle-icon" class:filled={!preferences.reduced_motion}>
				<TransitionMaskedIcon />
			</span>
			Animations
		</ActionCenterTile>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[1, 12],
			[3, 2],
		]}
	>
		<ActionCenterTile grid={[1, 1]} role="region">
			<div class="color-picker">
				<p>System Color</p>
				<div class="color-palette">
					{#each Object.keys(colors) as colorID}
						{@const { contrastHsl, hsl } = colors[colorID][preferences.theme.scheme]}

						<button
							style:--color-hsl={hsl}
							style:--color-contrast-hsl={contrastHsl}
							onclick={() => (preferences.theme.primaryColor = colorID)}
						>
							{#if preferences.theme.primaryColor === colorID}
								<CheckedIcon />
							{/if}
						</button>
					{/each}
				</div>
			</div>
		</ActionCenterTile>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[1, 12],
			[5, 3],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={openWallpapersApp}>
			<div class="wallpaper-tile">
				<img
					class="wallpaper-thumbnail"
					src={wallpapers_config[preferences.wallpaper.id].thumbnail}
					alt="Current wallpaper"
				/>

				<div class="wallpaper-info">
					<h3>{wallpapers_config[preferences.wallpaper.id].name}</h3>
					<p>{wallpapers_config[preferences.wallpaper.id].type} wallpaper</p>
				</div>
			</div>
		</ActionCenterTile>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[1, 12],
			[8, 2],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={toggleNotch}>
			<div class="notch-tile">
				<span class="toggle-icon" class:filled={should_show_notch.value}>
					<NotchIcon />
				</span>
				Notch
			</div>
		</ActionCenterTile>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[1, 12],
			[10, 3],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={openSpotifyApp}>
			<div class="music-tile">
				{#if now_playing.track}
					{@const track = now_playing.track}
					{#if track.image}
						<img class="music-art" src={track.image} alt="{track.album} cover" />
					{:else}
						<div class="music-art placeholder"></div>
					{/if}

					<div class="music-info">
						<p class="music-eyebrow" class:live={track.isNowPlaying}>
							{#if track.isNowPlaying}
								<span class="bars"><span></span><span></span><span></span></span>
								Now Playing
							{:else}
								Music
							{/if}
						</p>
						<h3 class="music-title">{track.name}</h3>
						<p class="music-artist">{track.artist}</p>
					</div>
				{:else}
					<div class="music-art placeholder"></div>
					<div class="music-info">
						<p class="music-eyebrow">Music</p>
						<h3 class="music-title">Nothing Playing</h3>
					</div>
				{/if}
			</div>
		</ActionCenterTile>
	</ActionCenterSurface>
</section>

<style>
	.container {
		--border-size: 0;

		display: grid;
		grid-template-columns: repeat(12, 1fr);
		grid-auto-rows: minmax(1.55rem, auto);
		gap: 0.75rem;

		width: 19.5rem;

		padding: 0.75rem;

		position: relative;

		user-select: none;

		background-color: hsla(var(--system-color-light-hsl), 0.3);

		border-radius: 1rem;

		box-shadow:
			hsla(0, 0%, 0%, 0.3) 0px 0px 11px 0px,
			inset 0 0 0 var(--border-size) hsla(var(--system-color-dark-hsl), 0.3),
			0 0 0 var(--border-size) hsla(var(--system-color-light-hsl), 0.3);

		&.dark {
			--border-size: 0.5px;
		}

		&::before {
			content: '';

			width: 100%;
			height: 100%;

			border-radius: inherit;

			position: absolute;
			left: 0;
			top: 0;

			z-index: -1;
			backdrop-filter: blur(12px);
		}
	}

	.toggle-icon {
		--size: 1.7rem;

		--bgcolor: var(--system-color-dark-hsl);
		--bgalpha: 0.1;

		--svgcolor: var(--system-color-light-contrast-hsl);
		--svgalpha: 0.9;

		height: var(--size) !important;
		width: var(--size);

		padding: 0;

		display: flex;
		justify-content: center;
		place-items: center;

		border-radius: 50%;

		background-color: hsla(var(--bgcolor), var(--bgalpha));

		transition:
			box-shadow 100ms ease,
			background-color 150ms ease;

		:global(svg) {
			color: hsla(var(--svgcolor), var(--svgalpha));
		}

		&:focus-visible {
			box-shadow: 0 0 0 0.25rem hsla(var(--bgcolor), 0.4);
		}

		&.filled {
			--bgcolor: var(--system-color-primary-hsl);
			--bgalpha: 1;

			--svgcolor: var(--system-color-primary-contrast-hsl);
			--svgalpha: 1;
		}
	}

	.music-tile {
		height: 100%;
		width: 100%;

		display: grid;
		grid-template-columns: auto 1fr;
		gap: 1rem;
		align-items: center;

		padding: 0.5rem;
		margin: -0.5rem;

		border-radius: inherit;

		background: linear-gradient(160deg, #2a2a2a, #0d0d0d);
		color: white;
	}

	.music-art {
		aspect-ratio: 1 / 1;
		height: 3.75rem;

		object-fit: cover;

		border-radius: 0.4rem;

		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);

		&.placeholder {
			background-color: #222;
		}
	}

	.music-info {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;

		min-width: 0;
	}

	.music-eyebrow {
		display: flex;
		align-items: center;
		gap: 0.35rem;

		margin: 0;

		color: hsla(0, 0%, 100%, 0.5);
		font-size: 0.65rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;

		&.live {
			color: #1db954;
		}
	}

	.bars {
		display: flex;
		align-items: flex-end;
		gap: 1.5px;

		height: 0.6rem;

		span {
			width: 2px;
			background-color: #1db954;
			animation: bounce 0.9s ease-in-out infinite;
		}

		span:nth-child(1) {
			height: 40%;
			animation-delay: -0.6s;
		}
		span:nth-child(2) {
			height: 100%;
			animation-delay: -0.3s;
		}
		span:nth-child(3) {
			height: 60%;
			animation-delay: 0s;
		}
	}

	@keyframes bounce {
		0%,
		100% {
			transform: scaleY(0.4);
		}
		50% {
			transform: scaleY(1);
		}
	}

	.music-title {
		margin: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		font-size: 0.95rem;
		font-weight: 700;
	}

	.music-artist {
		margin: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		opacity: 0.7;
		font-size: 0.8rem;
	}

	.wallpaper-tile {
		height: 100%;
		width: 100%;

		display: grid;
		grid-template-columns: auto 1fr;
		gap: 1rem;
		align-items: center;

		padding: 0.25rem 0 0.25rem 0.25rem;

		img {
			aspect-ratio: 1 / 1;
			height: 4.5rem;

			object-fit: cover;

			border-radius: 0.5rem;
		}

		h3 {
			width: 100%;

			font-size: 1rem;
			line-height: 1.618;
		}

		p {
			text-transform: capitalize;
			font-size: 0.8rem;
			font-weight: 400;
		}
	}

	.color-picker {
		height: max-content;
		width: 100%;

		display: grid;
		gap: 0.5rem;

		padding: 0.25rem;

		.color-palette {
			margin-top: 0.5rem;

			display: flex;
			justify-content: space-between;

			width: 100%;

			button {
				height: 1.4rem;
				width: 1.4rem;

				color: hsl(var(--color-contrast-hsl));

				border-radius: 50%;

				background-color: hsl(var(--color-hsl));

				transition: box-shadow 200ms ease-in;

				&:hover,
				&:focus-visible {
					box-shadow: 0 0 0 0.2rem hsla(var(--color-hsl), 0.25);
				}
			}
		}
	}

	.notch-tile {
		display: flex;
		gap: 0.5rem;
		align-items: center;

		padding: 0 0.6rem;

		width: 100%;
		height: 100%;
	}
</style>
