<script lang="ts">
	import { onDestroy, onMount } from 'svelte';

	let editorEl: HTMLDivElement;
	let view: import('@codemirror/view').EditorView | undefined;

	const starterContent = `-- notes.lua
-- Real vim keybindings: i to insert, Esc to go back to normal mode,
-- dd to delete a line, yy to yank, :w won't save (no backend), etc.

local mohamed = {
	name = "Mohamed Nimer",
	role = "3rd year Computer Science student",
	school = "American University of Sharjah",
	interests = { "markets", "systems", "building things end-to-end" },
}

print(mohamed.name)
`;

	onMount(async () => {
		const [{ EditorView, keymap, lineNumbers }, { EditorState }, { vim }, { javascript }, { rosePineTheme }] =
			await Promise.all([
				import('@codemirror/view'),
				import('@codemirror/state'),
				import('@replit/codemirror-vim'),
				import('@codemirror/lang-javascript'),
				import('🍎/helpers/rose-pine-theme.ts'),
			]);

		const state = EditorState.create({
			doc: starterContent,
			extensions: [
				vim(),
				lineNumbers(),
				javascript(),
				rosePineTheme,
				keymap.of([]),
				EditorView.theme({
					'&': { height: '100%', fontSize: '13px' },
					'.cm-scroller': { fontFamily: 'ui-monospace, monospace' },
				}),
			],
		});

		view = new EditorView({ state, parent: editorEl });
	});

	onDestroy(() => view?.destroy());
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span>neovim — notes.lua</span>
	</header>

	<div class="editor" bind:this={editorEl}></div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 2.5rem 1fr;

		height: 100%;
		border-radius: inherit;
		overflow: hidden;

		background-color: #191724;
	}

	.titlebar {
		display: flex;
		align-items: center;
		justify-content: center;

		user-select: none;

		span {
			color: hsla(0, 0%, 100%, 0.7);
			font-family: ui-monospace, monospace;
			font-size: 0.8rem;
		}
	}

	.editor {
		overflow: hidden;
		height: 100%;
	}

	.editor :global(.cm-editor) {
		height: 100%;
	}
</style>
