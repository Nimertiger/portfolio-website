<script lang="ts">
	import { onMount } from 'svelte';
	import DocIcon from '~icons/mdi/file-document-outline';
	import ChevronRightIcon from '~icons/mdi/chevron-right';

	type FileNode = { type: 'file'; name: string; path: string; ext: string; size: string };
	type FolderNode = { type: 'folder'; name: string; path: string; children: TreeNode[] };
	type TreeNode = FileNode | FolderNode;

	const SEMESTER_LABELS: Record<string, string> = {
		F2024: 'Fall 2024',
		F2025: 'Fall 2025',
		S2025: 'Spring 2025',
		S2026: 'Spring 2026',
	};

	const CODE_EXTS = new Set([
		'py', 'java', 'class', 'jar', 'js', 'ts', 'c', 'cpp', 'asm', 'html', 'css', 'json', 'xml',
		'sql', 'lua', 'hs', 'ml', 'yaml', 'jsp', 'pbxproj', 'xcscheme', 'xcworkspacedata',
		'code-workspace', 'component', 'container', 'mf', 'prefs', 'plist', 'name',
	]);

	const EXT_ICON_SRC: Record<string, string> = {
		pdf: '/app-icons/pdf/256.png',
		docx: '/app-icons/docx/256.png',
		zip: '/app-icons/zip/256.png',
		jpg: '/app-icons/jpg/256.png',
		jpeg: '/app-icons/jpg/256.png',
		png: '/app-icons/png/256.png',
		webp: '/app-icons/png/256.png',
	};

	const CODE_FILE_ICON_SRC = '/app-icons/code-file/256.png';
	const FOLDER_ICON_SRC = '/app-icons/normal-folder/256.png';

	function iconSrcFor(node: TreeNode) {
		if (node.type === 'folder') return FOLDER_ICON_SRC;
		if (CODE_EXTS.has(node.ext)) return CODE_FILE_ICON_SRC;
		return EXT_ICON_SRC[node.ext] ?? null;
	}

	let tree = $state<TreeNode[]>([]);
	let loading = $state(true);
	let loadError = $state(false);
	let currentPath = $state<string[]>([]);

	onMount(async () => {
		try {
			const res = await fetch('/university/manifest.json');
			if (!res.ok) throw new Error('failed to load manifest');
			tree = await res.json();
		} catch {
			loadError = true;
		} finally {
			loading = false;
		}
	});

	function childrenAt(path: string[]): TreeNode[] {
		let nodes = tree;

		for (const segment of path) {
			const match = nodes.find(
				(node): node is FolderNode => node.type === 'folder' && node.name === segment,
			);
			if (!match) return [];
			nodes = match.children;
		}

		return nodes;
	}

	const currentChildren = $derived.by(() => {
		const children = childrenAt(currentPath);
		const folders = children.filter((node) => node.type === 'folder');
		const files = children.filter((node) => node.type === 'file');
		return [...folders, ...files];
	});

	function crumbLabel(segment: string, index: number) {
		if (index === 0) return SEMESTER_LABELS[segment] ?? segment;
		return segment;
	}

	function openNode(node: TreeNode) {
		if (node.type === 'folder') {
			currentPath = [...currentPath, node.name];
		} else {
			window.open(`/university/${encodeURI(node.path)}`, '_blank', 'noopener,noreferrer');
		}
	}

	function goTo(index: number) {
		currentPath = currentPath.slice(0, index + 1);
	}

	function goHome() {
		currentPath = [];
	}
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span>University</span>
	</header>

	<nav class="breadcrumbs">
		<button class:active={currentPath.length === 0} onclick={goHome}>School</button>
		{#each currentPath as segment, i}
			<ChevronRightIcon class="crumb-sep" />
			<button class:active={i === currentPath.length - 1} onclick={() => goTo(i)}>
				{crumbLabel(segment, i)}
			</button>
		{/each}
	</nav>

	<div class="content">
		{#if loading}
			<p class="status">Loading…</p>
		{:else if loadError}
			<p class="status">Couldn't load coursework listing.</p>
		{:else if currentChildren.length === 0}
			<p class="status">Empty folder.</p>
		{:else}
			<div class="grid">
				{#each currentChildren as node (node.path)}
					{@const iconSrc = iconSrcFor(node)}
					<button class="tile" onclick={() => openNode(node)} title={node.name}>
						{#if iconSrc}
							<img class="tile-icon" src={iconSrc} alt="" />
						{:else}
							<DocIcon class="tile-icon tile-icon--glyph" />
						{/if}
						<span class="tile-label">{node.name}</span>
						{#if node.type === 'file'}
							<span class="tile-meta">{node.size}</span>
						{/if}
					</button>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 3rem 2.25rem minmax(0, 1fr);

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

	.breadcrumbs {
		display: flex;
		align-items: center;
		gap: 0.3rem;

		padding: 0 1rem;

		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.1);

		font-size: 0.8rem;

		overflow-x: auto;
		white-space: nowrap;

		:global(.crumb-sep) {
			width: 0.9rem;
			height: 0.9rem;
			opacity: 0.4;
			flex-shrink: 0;
		}

		button {
			background: none;
			border: none;

			padding: 0.2rem 0.4rem;
			border-radius: 0.3rem;

			color: hsla(var(--system-color-dark-hsl), 0.6);
			font-size: 0.8rem;
			font-weight: 500;

			cursor: var(--system-cursor-default), auto;

			&:hover {
				background-color: hsla(var(--system-color-dark-hsl), 0.08);
			}

			&.active {
				color: hsla(var(--system-color-dark-hsl), 1);
			}
		}
	}

	.content {
		overflow-y: auto;
		padding: 1.25rem;
	}

	.status {
		opacity: 0.6;
		font-size: 0.85rem;
		text-align: center;
		margin-top: 2rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
		gap: 1rem;
	}

	.tile {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;

		background: none;
		border: none;

		padding: 0.6rem 0.4rem;
		border-radius: 0.5rem;

		cursor: var(--system-cursor-default), auto;

		text-align: center;

		transition: background-color 100ms ease;

		&:hover {
			background-color: hsla(var(--system-color-dark-hsl), 0.08);
		}

		:global(.tile-icon) {
			width: 42px;
			height: 42px;
			object-fit: contain;
		}

		:global(.tile-icon--glyph) {
			color: var(--system-color-primary);
			opacity: 0.85;
		}
	}

	.tile-label {
		font-weight: 600;
		font-size: 0.78rem;
		line-height: 1.25;
		word-break: break-word;

		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.tile-meta {
		font-size: 0.68rem;
		opacity: 0.55;
	}
</style>
