<script module lang="ts">
	// Module-scoped (shared across every open window's ResizeHandles instance)
	// because the resource being guarded — document.body's class — is a
	// single global value, not per-window. Two different windows resized at
	// once (multi-touch) can contribute to the same class (e.g. both using
	// nw/se → resizing-nwse); an instance-scoped counter would let one
	// window's cleanup strip a class a different window's gesture still needs.
	const activeResizeClassCounts = new Map<string, number>();

	function addResizeClass(cls: string) {
		activeResizeClassCounts.set(cls, (activeResizeClassCounts.get(cls) ?? 0) + 1);
		document.body.classList.add(cls);
	}

	function removeResizeClass(cls: string) {
		const remaining = (activeResizeClassCounts.get(cls) ?? 1) - 1;
		if (remaining <= 0) {
			activeResizeClassCounts.delete(cls);
			document.body.classList.remove(cls);
		} else {
			activeResizeClassCounts.set(cls, remaining);
		}
	}
</script>

<script lang="ts">
	import { onDestroy } from 'svelte';
	import { instances } from '@neodrag/svelte';

	const {
		windowEl,
		min_width,
		min_height,
		disabled,
	}: {
		windowEl: HTMLElement;
		min_width: number;
		min_height: number;
		disabled: boolean;
	} = $props();

	type HandleId = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

	// Mirrors each handle's own cursor (see the .handle.* rules below) as a
	// body-wide class, so the cursor stays correct even when a fast drag
	// outruns the handle's thin hit-strip — matching the design spec's
	// requirement that resize cursors don't flicker mid-drag.
	const RESIZE_CURSOR_CLASS: Record<HandleId, string> = {
		n: 'resizing-ns',
		s: 'resizing-ns',
		e: 'resizing-ew',
		w: 'resizing-ew',
		nw: 'resizing-nwse',
		se: 'resizing-nwse',
		ne: 'resizing-nesw',
		sw: 'resizing-nesw',
	};

	function parseTranslate(el: HTMLElement): { x: number; y: number } {
		const raw = getComputedStyle(el).translate;
		if (raw === 'none') return { x: 0, y: 0 };
		const [x, y] = raw.split(' ').map((v) => parseFloat(v));
		return { x, y };
	}

	// Tracks how many of THIS instance's own gestures currently hold each
	// class, so onDestroy — belt-and-suspenders for the window closing while
	// a resize is in progress, rather than ending via pointerup/pointercancel
	// on the handle itself — releases exactly this instance's contributions
	// to the shared module-level count above, without touching a still-active
	// gesture on a different open window.
	const ownActiveClassCounts = new Map<string, number>();

	onDestroy(() => {
		for (const [cls, count] of ownActiveClassCounts) {
			for (let i = 0; i < count; i++) removeResizeClass(cls);
		}
		ownActiveClassCounts.clear();
	});

	function onPointerDown(handle: HandleId, e: PointerEvent) {
		if (disabled) return;
		e.preventDefault();
		e.stopPropagation();

		const target = e.currentTarget as HTMLElement;
		target.setPointerCapture(e.pointerId);

		const startX = e.clientX;
		const startY = e.clientY;
		const rect = windowEl.getBoundingClientRect();
		const startWidth = rect.width;
		const startHeight = rect.height;
		const startTranslate = parseTranslate(windowEl);

		const affectsEast = handle.includes('e');
		const affectsWest = handle.includes('w');
		const affectsNorth = handle.includes('n');
		const affectsSouth = handle.includes('s');

		const cursorClass = RESIZE_CURSOR_CLASS[handle];
		ownActiveClassCounts.set(cursorClass, (ownActiveClassCounts.get(cursorClass) ?? 0) + 1);
		addResizeClass(cursorClass);

		function onPointerMove(e: PointerEvent) {
			const dx = e.clientX - startX;
			const dy = e.clientY - startY;

			let newWidth = startWidth;
			let newTx = startTranslate.x;
			if (affectsEast) newWidth = startWidth + dx;
			if (affectsWest) {
				newWidth = startWidth - dx;
				newTx = startTranslate.x + dx;
			}
			if (newWidth < min_width) {
				if (affectsWest) newTx -= min_width - newWidth;
				newWidth = min_width;
			}

			let newHeight = startHeight;
			let newTy = startTranslate.y;
			if (affectsSouth) newHeight = startHeight + dy;
			if (affectsNorth) {
				newHeight = startHeight - dy;
				newTy = startTranslate.y + dy;
			}
			if (newHeight < min_height) {
				if (affectsNorth) newTy -= min_height - newHeight;
				newHeight = min_height;
			}

			windowEl.style.width = `${newWidth}px`;
			windowEl.style.height = `${newHeight}px`;
			if (affectsWest || affectsNorth) {
				windowEl.style.translate = `${newTx}px ${newTy}px 1e-9px`;
			}
		}

		function endResize(e: PointerEvent) {
			if (target.hasPointerCapture(e.pointerId)) {
				target.releasePointerCapture(e.pointerId);
			}
			target.removeEventListener('pointermove', onPointerMove);
			target.removeEventListener('pointerup', endResize);
			target.removeEventListener('pointercancel', endResize);

			const ownRemaining = (ownActiveClassCounts.get(cursorClass) ?? 1) - 1;
			if (ownRemaining <= 0) ownActiveClassCounts.delete(cursorClass);
			else ownActiveClassCounts.set(cursorClass, ownRemaining);
			removeResizeClass(cursorClass);

			// @neodrag/svelte tracks the window's position in its own internal
			// ctx.offset, separate from the DOM — its own setForcedPosition API
			// (see @neodrag/core's position plugin) does exactly this same field
			// write. It only reads that value at the very start of the next drag
			// gesture (before any of its own hooks fire), so a plain, one-time
			// correction here — after the resize has settled and no drag is in
			// progress — is enough to keep it in sync. This is unrelated to the
			// reactive Compartment/`position({ current })` approach that broke
			// repainting during design: that path re-enters the plugin lifecycle
			// on every reactive update, including mid-drag; this is a single
			// direct write between gestures, outside any render cycle.
			if (affectsWest || affectsNorth) {
				const instance = instances.get(windowEl);
				if (instance) {
					const t = parseTranslate(windowEl);
					instance.ctx.offset.x = t.x;
					instance.ctx.offset.y = t.y;
				}
			}
		}

		target.addEventListener('pointermove', onPointerMove);
		target.addEventListener('pointerup', endResize);
		target.addEventListener('pointercancel', endResize);
	}
</script>

{#if !disabled}
	<div class="handle n" onpointerdown={(e) => onPointerDown('n', e)}></div>
	<div class="handle s" onpointerdown={(e) => onPointerDown('s', e)}></div>
	<div class="handle e" onpointerdown={(e) => onPointerDown('e', e)}></div>
	<div class="handle w" onpointerdown={(e) => onPointerDown('w', e)}></div>
	<div class="handle ne" onpointerdown={(e) => onPointerDown('ne', e)}></div>
	<div class="handle nw" onpointerdown={(e) => onPointerDown('nw', e)}></div>
	<div class="handle se" onpointerdown={(e) => onPointerDown('se', e)}></div>
	<div class="handle sw" onpointerdown={(e) => onPointerDown('sw', e)}></div>
{/if}

<style>
	.handle {
		position: absolute;
		z-index: 2;
	}

	.handle.n,
	.handle.s {
		left: 8px;
		right: 8px;
		height: 6px;
		cursor: var(--system-cursor-vertical-resize), ns-resize;
	}
	.handle.n {
		top: 0;
	}
	.handle.s {
		bottom: 0;
	}

	.handle.e,
	.handle.w {
		top: 8px;
		bottom: 8px;
		width: 6px;
		cursor: var(--system-cursor-horizontal-resize), ew-resize;
	}
	.handle.e {
		/* 20px, not 0 — clears the widest ::-webkit-scrollbar in the app set
		   (global.css's default is 5px, but About overrides to 10px and
		   Wallpapers to 18px) so scrollbars stay grabbable instead of being
		   shadowed by this resize strip, in every app, not just the common case. */
		right: 20px;
	}
	.handle.w {
		left: 0;
	}

	.handle.ne,
	.handle.nw,
	.handle.se,
	.handle.sw {
		width: 16px;
		height: 16px;
	}
	.handle.nw {
		top: 0;
		left: 0;
		cursor: var(--system-cursor-diagonal-resize-1), nwse-resize;
	}
	.handle.se {
		bottom: 0;
		right: 20px;
		cursor: var(--system-cursor-diagonal-resize-1), nwse-resize;
	}
	.handle.ne {
		top: 0;
		right: 20px;
		cursor: var(--system-cursor-diagonal-resize-2), nesw-resize;
	}
	.handle.sw {
		bottom: 0;
		left: 0;
		cursor: var(--system-cursor-diagonal-resize-2), nesw-resize;
	}
</style>
