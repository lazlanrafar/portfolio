<script lang="ts">
	import { onMount } from 'svelte';

	let x = $state(0);
	let y = $state(0);
	let visible = $state(false);
	let finePointer = $state(false);

	onMount(() => {
		const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
		finePointer = mq.matches;
		const onMediaChange = (e: MediaQueryListEvent) => {
			finePointer = e.matches;
			if (!e.matches) visible = false;
		};
		mq.addEventListener('change', onMediaChange);

		const onPointerMove = (e: PointerEvent) => {
			if (!finePointer || e.pointerType === 'touch') return;
			x = e.clientX;
			y = e.clientY;
			visible = true;
		};

		const onHide = () => {
			visible = false;
		};

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		document.addEventListener('mouseleave', onHide);
		window.addEventListener('blur', onHide);

		return () => {
			mq.removeEventListener('change', onMediaChange);
			window.removeEventListener('pointermove', onPointerMove);
			document.removeEventListener('mouseleave', onHide);
			window.removeEventListener('blur', onHide);
		};
	});
</script>

{#if finePointer}
	<div class="cad-crosshair-layer" class:is-visible={visible} aria-hidden="true">
		<div class="cad-cursor-x" style="transform: translate3d(0, {y}px, 0)"></div>
		<div class="cad-cursor-y" style="transform: translate3d({x}px, 0, 0)"></div>
		<div class="cad-cursor-node" style="transform: translate3d({x}px, {y}px, 0)"></div>
	</div>
{/if}

<style>
	.cad-crosshair-layer {
		position: fixed;
		top: var(--gutter);
		bottom: var(--gutter);
		left: var(--gutter);
		right: var(--gutter);
		max-width: var(--shell-max);
		margin-inline: auto;
		clip-path: inset(0);
		pointer-events: none;
		z-index: 45;
		opacity: 0;
		transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.cad-crosshair-layer.is-visible {
		opacity: 1;
	}

	.cad-cursor-x {
		position: fixed;
		top: 0;
		left: var(--gutter);
		right: var(--gutter);
		height: 1px;
		background-color: var(--crosshair-line);
		will-change: transform;
	}

	.cad-cursor-y {
		position: fixed;
		left: 0;
		top: var(--gutter);
		bottom: var(--gutter);
		width: 1px;
		background-color: var(--crosshair-line);
		will-change: transform;
	}

	.cad-cursor-node {
		position: fixed;
		top: -3px;
		left: -3px;
		width: 7px;
		height: 7px;
		border: 1px solid hsl(var(--foreground) / 0.5);
		background-color: transparent;
		will-change: transform;
	}
</style>
