<script lang="ts">
	import { apps } from '🍎/state/apps.svelte.ts';

	function openApp(app_id: 'projects' | 'university' | 'my-books') {
		apps.open[app_id] = true;
		apps.active = app_id;
	}

	function openResume() {
		window.open('/resume.pdf', '_blank');
	}

	function openArchDotfiles() {
		window.open('https://github.com/Nimertiger/Dotfiles', '_blank', 'noopener,noreferrer');
	}

	function openLinkedIn() {
		window.open(
			'https://www.linkedin.com/in/mohamed-nimer-5aa51a244',
			'_blank',
			'noopener,noreferrer',
		);
	}
</script>

<div class="desktop-icons">
	<button class="icon" onclick={() => openApp('projects')} aria-label="Open Projects folder">
		<img src="/app-icons/folder/256.webp" alt="" draggable="false" />
		<span>Projects</span>
	</button>

	<button class="icon" onclick={() => openApp('university')} aria-label="Open University folder">
		<img
			src="/app-icons/university-better/Folder_University_BSTHd8quTk-103137499f_512x512x32.png"
			alt=""
			draggable="false"
		/>
		<span>University</span>
	</button>

	<button class="icon" onclick={() => openApp('my-books')} aria-label="Open My Books folder">
		<img src="/app-icons/books/256.png" alt="" draggable="false" />
		<span>My Books</span>
	</button>

	<button class="icon" onclick={openResume} aria-label="Open resume.pdf">
		<img
			src="/app-icons/pdf/Pdf_Document_ayIhAsqzsY_icns-8c0855801f_512x512x32.png"
			alt=""
			draggable="false"
		/>
		<span>resume.pdf</span>
	</button>

	<button class="icon" onclick={openArchDotfiles} aria-label="Open Arch dotfiles on GitHub">
		<img src="/app-icons/disk/256.png" alt="" draggable="false" />
		<span>Arch</span>
	</button>

	<button class="icon" onclick={openLinkedIn} aria-label="Open LinkedIn profile">
		<img
			src="/app-icons/linkedin/LinkedIn__Alt__VhqcGlOg2Z_icns-d167dae377_256x256x32.png"
			alt=""
			draggable="false"
		/>
		<span>LinkedIn</span>
	</button>
</div>

<style>
	.desktop-icons {
		position: absolute;
		top: 2.5rem;
		left: 1rem;

		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.icon {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;

		width: 5.5rem;
		padding: 0.5rem 0.25rem;

		border-radius: 0.5rem;

		background: none;
		border: none;
		cursor: var(--system-cursor-default), auto;

		transition: background-color 100ms ease;

		&:hover,
		&:focus-visible {
			background-color: hsla(0, 0%, 100%, 0.15);
		}
	}

	img {
		width: 52px;
		height: 52px;
		object-fit: contain;
	}

	span {
		color: white;
		font-size: 0.75rem;
		font-weight: 500;
		text-align: center;

		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);

		word-break: break-word;
	}
</style>
