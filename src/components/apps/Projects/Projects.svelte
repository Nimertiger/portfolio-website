<script lang="ts">
	// Sample placeholder entries — replace with your real projects.
	const projects = [
		{
			name: 'Add your project here',
			description:
				'Short description of the project, what problem it solves, and what you built. Replace this sample entry in Projects.svelte.',
			tags: ['Next.js', 'TypeScript'],
			link: '#',
		},
	];
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span>Projects</span>
	</header>

	<div class="content">
		{#if projects.length === 0}
			<p class="empty">Nothing here yet.</p>
		{:else}
			<div class="grid">
				{#each projects as project}
					<a class="card" href={project.link} target="_blank" rel="noopener noreferrer">
						<div class="name">{project.name}</div>
						<p class="description">{project.description}</p>
						<div class="tags">
							{#each project.tags as tag}
								<span class="tag">{tag}</span>
							{/each}
						</div>
					</a>
				{/each}
			</div>
		{/if}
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

	.empty {
		opacity: 0.6;
		font-size: 0.9rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 0.75rem;
	}

	.card {
		display: block;

		padding: 0.9rem;
		border-radius: 0.6rem;

		background-color: hsla(var(--system-color-light-hsl), 0.4);
		border: 1px solid hsla(var(--system-color-dark-hsl), 0.15);
		text-decoration: none;
		color: inherit;

		transition:
			border-color 150ms ease,
			background-color 150ms ease;

		&:hover {
			background-color: hsla(var(--system-color-light-hsl), 0.6);
			border-color: var(--system-color-primary);
		}
	}

	.name {
		font-weight: 600;
		font-size: 0.95rem;
	}

	.description {
		margin-top: 0.4rem;
		font-size: 0.85rem;
		opacity: 0.75;
		line-height: 1.4;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;

		margin-top: 0.6rem;
	}

	.tag {
		font-size: 0.7rem;
		padding: 0.15rem 0.45rem;
		border-radius: 0.3rem;

		border: 1px solid hsla(var(--system-color-primary-hsl), 0.4);
		opacity: 0.75;
	}
</style>
