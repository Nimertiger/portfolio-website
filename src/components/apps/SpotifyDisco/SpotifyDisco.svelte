<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { now_playing, subscribeNowPlaying } from '🍎/state/now-playing.svelte.ts';

	function relativeTime(unixSeconds: number) {
		const diffMs = Date.now() - unixSeconds * 1000;
		const minutes = Math.floor(diffMs / 60000);
		if (minutes < 1) return 'just now';
		if (minutes < 60) return `${minutes}m ago`;
		const hours = Math.floor(minutes / 60);
		if (hours < 24) return `${hours}h ago`;
		return `${Math.floor(hours / 24)}d ago`;
	}

	let unsubscribe: () => void;
	onMount(() => (unsubscribe = subscribeNowPlaying()));
	onDestroy(() => unsubscribe?.());
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span>Spotify</span>
	</header>

	<div class="content">
		{#if now_playing.loading}
			<p class="status">Loading…</p>
		{:else if now_playing.errored}
			<p class="status">Couldn't reach Last.fm right now.</p>
		{:else if !now_playing.track}
			<p class="status">Nothing played yet.</p>
		{:else}
			{@const track = now_playing.track}
			<a class="now-playing" href={track.url} target="_blank" rel="noopener noreferrer">
				{#if track.image}
					<img class="art" src={track.image} alt="{track.album} cover" />
				{:else}
					<div class="art placeholder"></div>
				{/if}

				<div class="info">
					<div class="badge" class:live={track.isNowPlaying}>
						{#if track.isNowPlaying}
							<span class="bars"><span></span><span></span><span></span></span>
							Now Playing
						{:else}
							Last played {track.playedAt ? relativeTime(track.playedAt) : ''}
						{/if}
					</div>

					<h2 class="track-name">{track.name}</h2>
					<p class="artist">{track.artist}</p>
					{#if track.album}
						<p class="album">{track.album}</p>
					{/if}
				</div>
			</a>
		{/if}
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 2.5rem 1fr;

		height: 100%;
		border-radius: inherit;
		overflow: hidden;

		background: linear-gradient(180deg, #1a1a1a, #0d0d0d);
		color: white;
	}

	.titlebar {
		display: flex;
		align-items: center;
		justify-content: center;

		user-select: none;

		span {
			color: hsla(0, 0%, 100%, 0.7);
			font-size: 0.8rem;
			font-weight: 600;
		}
	}

	.content {
		display: flex;
		align-items: center;
		justify-content: center;

		padding: 1.5rem;
	}

	.status {
		opacity: 0.6;
		font-size: 0.85rem;
	}

	.now-playing {
		display: flex;
		align-items: center;
		gap: 1.25rem;

		width: 100%;
		max-width: 26rem;

		text-decoration: none;
		color: inherit;
	}

	.art {
		width: 7rem;
		height: 7rem;
		border-radius: 0.5rem;
		object-fit: cover;

		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
	}

	.art.placeholder {
		background-color: #222;
	}

	.info {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;

		min-width: 0;
	}

	.badge {
		display: flex;
		align-items: center;
		gap: 0.4rem;

		color: hsla(0, 0%, 100%, 0.5);
		font-size: 0.7rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.badge.live {
		color: #1db954;
	}

	.bars {
		display: flex;
		align-items: flex-end;
		gap: 1.5px;

		height: 0.7rem;

		span {
			width: 2.5px;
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

	.track-name {
		margin: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		font-size: 1.1rem;
		font-weight: 700;
	}

	.artist {
		margin: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		opacity: 0.85;
		font-size: 0.9rem;
	}

	.album {
		margin: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		opacity: 0.5;
		font-size: 0.8rem;
	}
</style>
