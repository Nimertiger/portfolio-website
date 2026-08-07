<script lang="ts">
	// Sample placeholder books — replace with what you're actually reading.
	const books = [
		{ title: 'Add your books here', description: 'Replace this sample entry in MyBooks.svelte.' },
	];
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span>My Books</span>
	</header>

	<div class="content">
		<div class="grid">
			{#each books as book}
				<div class="tile">
					<svg class="tile-icon" viewBox="0 0 64 64" width="48" height="48">
						<rect x="14" y="6" width="36" height="52" rx="2" fill="var(--system-color-primary)" opacity="0.85" />
						<rect x="14" y="6" width="6" height="52" fill="var(--system-color-primary)" opacity="1" />
					</svg>
					<span class="tile-label">{book.title}</span>
					<p class="tile-description">{book.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 3rem 1fr;

		height: 100%;
		border-radius: inherit;

		background-color: hsla(var(--system-color-light-hsl), 0.6);
		backdrop-filter: blur(20px);

		color: var(--system-color-dark);
	}

	.titlebar {
		display: flex;
		align-items: center;
		justify-content: center;

		border-top-left-radius: inherit;
		border-top-right-radius: inherit;

		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.1);

		user-select: none;

		span {
			font-weight: 500;
			font-size: 0.9rem;
			letter-spacing: 0.5px;
			opacity: 0.8;
		}
	}

	.content {
		overflow-y: auto;
		padding: 1.25rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: 1.25rem;
	}

	.tile {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.4rem;

		text-align: center;
	}

	.tile-label {
		font-weight: 600;
		font-size: 0.85rem;
	}

	.tile-description {
		margin: 0;
		font-size: 0.75rem;
		opacity: 0.65;
		line-height: 1.35;
	}
</style>
