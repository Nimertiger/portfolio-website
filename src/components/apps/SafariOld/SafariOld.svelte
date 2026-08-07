<script lang="ts">
	const homepage = { label: 'quantpedia.com', href: 'https://quantpedia.com' };

	const favorites = [
		{ label: 'GitHub', href: 'https://github.com/Nimertiger', glyph: 'G' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohamed-nimer-5aa51a244/', glyph: 'in' },
		{ label: 'X', href: 'https://x.com/mohammednimer9', glyph: 'X' },
		{ label: 'Resume', href: '/resume.pdf', glyph: '📄' },
	];

	let addressText = $state(homepage.label);
	let showChrome = $state(true);

	function visitExternal(href: string) {
		window.open(href, '_blank', 'noopener,noreferrer');
	}
</script>

<section class="container">
	<header class="toolbar app-window-drag-handle">
		<div class="tl-spacer"></div>

		<div class="nav-buttons">
			<button class="nav-btn" disabled aria-label="Back">
				<svg viewBox="0 0 12 12" width="11" height="11"><path d="M8 1.5 3 6l5 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
			</button>
			<button class="nav-btn" disabled aria-label="Forward">
				<svg viewBox="0 0 12 12" width="11" height="11"><path d="m4 1.5 5 4.5-5 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
			</button>
		</div>

		<div class="address-bar">
			<svg class="lock" viewBox="0 0 12 12" width="10" height="10">
				<path
					fill="currentColor"
					d="M3 5V3.5a3 3 0 0 1 6 0V5h.25A.75.75 0 0 1 10 5.75v4.5a.75.75 0 0 1-.75.75h-6.5A.75.75 0 0 1 2 10.25v-4.5A.75.75 0 0 1 2.75 5H3Zm1.2 0h3.6V3.5a1.8 1.8 0 0 0-3.6 0V5Z"
				/>
			</svg>
			<span class="address-text">{addressText}</span>
		</div>

		<div class="trailing-buttons">
			<button class="nav-btn" aria-label="Show tab overview" onclick={() => (showChrome = !showChrome)}>
				<svg viewBox="0 0 14 14" width="13" height="13">
					<rect x="1" y="3" width="5" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.1" />
					<rect x="8" y="3" width="5" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.1" />
				</svg>
			</button>
		</div>
	</header>

	{#if showChrome}
		<nav class="favorites-bar">
			{#each favorites as fav}
				<button class="fav-chip" onclick={() => visitExternal(fav.href)}>
					<span class="fav-glyph">{fav.glyph}</span>
					{fav.label}
				</button>
			{/each}
		</nav>
	{/if}

	<div class="content">
		<iframe class="page-frame" src={homepage.href} title={homepage.label} referrerpolicy="no-referrer"
		></iframe>
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 2.75rem auto 1fr;

		height: 100%;
		border-radius: inherit;
		overflow: hidden;

		background-color: var(--system-color-light);
		color: var(--system-color-dark);

		font-family:
			-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Helvetica, Arial, sans-serif;
	}

	.toolbar {
		display: flex;
		align-items: center;
		gap: 0.6rem;

		padding: 0 0.75rem;

		border-top-left-radius: inherit;
		border-top-right-radius: inherit;
		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.08);

		background-color: hsla(var(--system-color-dark-hsl), 0.02);

		user-select: none;
	}

	.tl-spacer {
		width: 3.6rem;
		flex-shrink: 0;
	}

	.nav-buttons {
		display: flex;
		gap: 0.15rem;
		flex-shrink: 0;
	}

	.nav-btn {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 1.6rem;
		height: 1.6rem;
		border-radius: 0.35rem;
		border: none;

		background: transparent;
		color: hsla(var(--system-color-dark-hsl), 0.55);
		cursor: var(--system-cursor-pointer, pointer), auto;

		&:hover:not(:disabled) {
			background-color: hsla(var(--system-color-dark-hsl), 0.08);
		}

		&:disabled {
			opacity: 0.35;
		}
	}

	.address-bar {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;

		flex: 1;
		max-width: 26rem;
		margin: 0 auto;

		padding: 0.3rem 0.9rem;
		border-radius: 0.5rem;

		background-color: hsla(var(--system-color-dark-hsl), 0.06);
		color: hsla(var(--system-color-dark-hsl), 0.65);

		font-size: 0.75rem;
	}

	.address-bar .lock {
		opacity: 0.6;
		flex-shrink: 0;
	}

	.address-text {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.trailing-buttons {
		display: flex;
		flex-shrink: 0;
	}

	.favorites-bar {
		display: flex;
		align-items: center;
		gap: 1.25rem;

		padding: 0.4rem 1rem;
		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.08);

		background-color: hsla(var(--system-color-dark-hsl), 0.015);
	}

	.fav-chip {
		display: flex;
		align-items: center;
		gap: 0.35rem;

		border: none;
		background: transparent;
		color: #0070d8;

		font-size: 0.75rem;
		cursor: var(--system-cursor-pointer, pointer), auto;

		&:hover {
			text-decoration: underline;
		}
	}

	.fav-glyph {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 1rem;
		height: 1rem;
		border-radius: 0.25rem;

		background-color: hsla(203, 100%, 45%, 0.12);

		font-size: 0.6rem;
		font-weight: 700;
	}

	.content {
		height: 100%;
		overflow: hidden;
	}

	.page-frame {
		width: 100%;
		height: 100%;
		border: 0;
	}
</style>
