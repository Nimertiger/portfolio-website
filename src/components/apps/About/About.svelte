<script lang="ts">
	import { preferences } from '🍎/state/preferences.svelte.ts';
	import ResumeIcon from '~icons/mdi/file-document';
	import EmailIcon from '~icons/mdi/email';
	import GithubIcon from '~icons/mdi/github';
	import LinkedinIcon from '~icons/mdi/linkedin';
	import XIcon from '~icons/mdi/twitter';

	function external(node: HTMLAnchorElement) {
		node.rel = 'noopener noreferrer';
		node.target = '_blank';
	}
</script>

<section class="container">
	<header class="titlebar app-window-drag-handle">
		<span>About Me</span>
	</header>

	<aside class:light={preferences.theme.scheme === 'light'}>
		<nav>
			<a href="/resume.pdf" use:external> <ResumeIcon /> Resume </a>
			<a href="mailto:you@example.com"> <EmailIcon /> Email </a>

			<hr />

			<a href="https://github.com/Nimertiger" use:external>
				<GithubIcon />
				GitHub
			</a>
			<a href="https://www.linkedin.com/in/mohamed-nimer-5aa51a244/" use:external>
				<LinkedinIcon />
				LinkedIn
			</a>
			<a href="https://x.com/mohammednimer9" use:external> <XIcon /> X </a>
		</nav>
	</aside>

	<section class="content">
		<div class="avatar">MN</div>

		<br />

		<span class="full-name">MOHAMED NIMER</span>

		<br /><br />

		<p>
			I'm a third year Computer Science student at the American University of Sharjah (AUS),
			specializing in Operations Research and Data Analytics, with a strong interest in Quantitative
			Data and Trading.
		</p>

		<br /><br />

		<p>
			My academic training focuses on probability, statistics, optimization, and mathematical
			modeling. I am actively developing my programming skills (Python, C++) to translate
			mathematical ideas into data-driven and algorithmic solutions, through personal projects and
			self learning.
		</p>

		<br /><br />

		<p>
			I am currently seeking Summer Internship opportunities in Quantitative Trading, Research, or
			data-focused roles where strong mathematical reasoning and disciplined problem-solving are
			essential.
		</p>
	</section>
</section>

<style>
	.container {
		--color: var(--system-color-light-hsl);

		display: grid;
		grid-template-columns: 12rem 1fr;
		grid-template-rows: 3rem minmax(0, 1fr);

		border-radius: inherit;

		background-image: linear-gradient(
			to right,
			hsla(var(--color), 0.7) 12rem,
			hsla(var(--color), 1) 12rem 100%
		);

		transition: --color 200ms ease-in;

		color: var(--system-color-dark);
	}

	:global(body.dark) .container {
		--color: 240, 5%, 4%;
	}

	.titlebar {
		grid-area: 1 / 1 / span 1 / span 2;

		display: flex;
		justify-content: center;

		z-index: 1;

		padding: 0.9rem 1rem;

		width: 100%;

		border-top-left-radius: inherit;
		border-top-right-radius: inherit;

		user-select: none;

		span {
			color: hsla(var(--system-color-dark-hsl), 0.8);
			font-weight: 500;
			font-size: 0.9rem;
			letter-spacing: 0.5px;
		}
	}

	aside {
		grid-area: 1 / 1 / span 2 / span 1;

		transform: translateZ(0);

		height: calc(100% - 2.7px);
		width: calc(12rem - 2.27px);

		margin: 1.8px 0 0px 1.8px;

		border-top-left-radius: 0.5rem;
		border-bottom-left-radius: inherit;

		&::before {
			content: '';

			width: inherit;
			height: inherit;

			border-radius: inherit;

			position: fixed;
			left: 0;
			top: 0;

			z-index: -1;
			backdrop-filter: blur(12px);
		}

		&.light {
			height: calc(100% - 3px);
			width: calc(12rem - 2.5px);

			margin: 1.7px 0 0px 1.7px;

			border-top-left-radius: 0.5rem;
			border-bottom-left-radius: 0.5rem;
		}

		nav {
			display: flex;
			flex-direction: column;
			gap: 0.2rem;

			margin: 4rem 0.6rem;

			hr {
				display: block;

				width: 100%;
				height: 1px;

				background-color: hsla(var(--system-color-dark-hsl), 0.2);

				border: none;
			}

			a {
				display: flex;
				gap: 0.4rem;
				align-items: center;

				color: hsla(var(--system-color-dark-hsl), 0.9);
				text-decoration: none;
				font-weight: 400;

				padding: 0.5rem 0.5rem;

				border-radius: 0.4rem;

				transition: background-color 100ms ease;

				&:hover {
					background-color: hsla(var(--system-color-dark-hsl), 0.2);
				}
			}
		}
	}

	.content {
		grid-area: 2 / 2 / span 1 / span 1;

		display: flex;
		flex-direction: column;
		align-items: center;

		padding: 1rem;

		min-height: 0;
		overflow-y: auto;
		scrollbar-width: auto;
		scrollbar-color: hsla(var(--system-color-dark-hsl), 0.4) transparent;

		& > * {
			flex-shrink: 0;
		}

		&::-webkit-scrollbar {
			width: 10px;
		}

		&::-webkit-scrollbar-track {
			background: transparent;
		}

		&::-webkit-scrollbar-thumb {
			background-color: hsla(var(--system-color-dark-hsl), 0.4);
			border-radius: 999px;
			border: 2px solid transparent;
			background-clip: padding-box;
		}

		&::-webkit-scrollbar-thumb:hover {
			background-color: hsla(var(--system-color-dark-hsl), 0.6);
		}
	}

	.full-name {
		font-family: 'Times New Roman', Times, serif;
		font-style: italic;
		font-size: xxx-large;

		color: hsla(var(--system-color-dark-hsl), 0.55);
	}

	.avatar {
		height: 200px;
		width: 200px;

		border-radius: 50%;

		display: flex;
		align-items: center;
		justify-content: center;

		background-color: #8b5cf6;
		color: #0a0a0a;

		font-size: 3rem;
		font-weight: 700;
	}

	p {
		line-height: 1.618rem;
	}
</style>
