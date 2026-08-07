<script lang="ts">
	function launchClaude() {
		window.open(
			'https://claude.ai',
			'claude-standalone',
			'width=1100,height=760,menubar=no,toolbar=no,location=no,status=no,resizable=yes',
		);
	}
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span>Claude</span>
	</header>

	<div class="content">
		<div class="mark">✳</div>
		<h1>Claude</h1>
		<p>Claude can't be embedded here directly — Anthropic's site blocks being shown inside another page.</p>
		<button class="launch" onclick={launchClaude}>Open Claude</button>
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 2.5rem 1fr;

		height: 100%;
		border-radius: inherit;
		overflow: hidden;

		background: linear-gradient(180deg, #1a1613, #12100e);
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
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;

		padding: 1.5rem;
		text-align: center;
	}

	.mark {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 3.5rem;
		height: 3.5rem;
		border-radius: 1rem;

		background-color: #da7756;
		color: #1a1613;

		font-size: 1.6rem;
		font-weight: 700;

		margin-bottom: 0.5rem;
	}

	h1 {
		margin: 0;
		font-size: 1.2rem;
	}

	p {
		margin: 0;
		max-width: 22rem;

		color: hsla(0, 0%, 100%, 0.55);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.launch {
		margin-top: 0.75rem;

		padding: 0.55rem 1.4rem;
		border: none;
		border-radius: 0.5rem;

		background-color: #da7756;
		color: #1a1613;

		font-size: 0.85rem;
		font-weight: 600;
		cursor: var(--system-cursor-pointer, pointer), auto;

		transition: transform 100ms ease;

		&:hover {
			transform: scale(1.03);
		}
	}
</style>
