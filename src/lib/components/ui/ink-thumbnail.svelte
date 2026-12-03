<script module lang="ts">
	let nextUid = 0;
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import BlurImage from '#lib/components/ui/blur-image.svelte';

	let {
		id,
		src,
		alt,
		blurDataURL,
		priority = false
	}: {
		id: string;
		src: string;
		alt: string;
		blurDataURL?: string;
		priority?: boolean;
	} = $props();

	const VB_W = 400;
	const VB_H = 225;
	const MAX_R = 470;
	const uid = ++nextUid;

	const safeId = $derived(`${id.replace(/[^a-zA-Z0-9_-]/g, '_')}_${uid}`);
	const filterId = $derived(`ink-f-${safeId}`);
	const maskId = $derived(`ink-m-${safeId}`);

	let wrapEl = $state<HTMLDivElement | null>(null);
	let circleEl = $state<SVGCircleElement | null>(null);
	let active = $state(false);
	let hovered = $state(false);
	let reducedMotion = $state(false);

	onMount(() => {
		const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
		reducedMotion = mqReduced.matches || !mqFine.matches;
		if (reducedMotion || !wrapEl) return;

		const host: HTMLElement = wrapEl.closest('a') ?? wrapEl;

		let rafId = 0;
		let targetR = 0;
		let currentR = 0;
		let cx = VB_W / 2;
		let cy = VB_H / 2;

		const updateCoords = (e: PointerEvent) => {
			if (!wrapEl) return;
			const rect = wrapEl.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
			const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
			cx = nx * VB_W;
			cy = ny * VB_H;
		};

		const step = () => {
			rafId = 0;
			const speed = targetR > currentR ? 0.11 : 0.14;
			currentR += (targetR - currentR) * speed;

			if (Math.abs(targetR - currentR) < 0.8) {
				currentR = targetR;
			}

			if (circleEl) {
				circleEl.setAttribute('cx', cx.toFixed(1));
				circleEl.setAttribute('cy', cy.toFixed(1));
				circleEl.setAttribute('r', Math.max(0, currentR).toFixed(1));
			}

			if (currentR !== targetR) {
				rafId = requestAnimationFrame(step);
			} else if (targetR === 0) {
				active = false;
			}
		};

		const kick = () => {
			if (!rafId) rafId = requestAnimationFrame(step);
		};

		const onEnter = (e: PointerEvent) => {
			if (e.pointerType === 'touch') return;
			updateCoords(e);
			hovered = true;
			active = true;
			targetR = MAX_R;
			kick();
		};

		const onMove = (e: PointerEvent) => {
			if (e.pointerType === 'touch' || !hovered) return;
			updateCoords(e);
			if (circleEl && currentR < MAX_R) {
				circleEl.setAttribute('cx', cx.toFixed(1));
				circleEl.setAttribute('cy', cy.toFixed(1));
			}
		};

		const onLeave = (e: PointerEvent) => {
			if (e.pointerType === 'touch') return;
			updateCoords(e);
			hovered = false;
			targetR = 0;
			kick();
		};

		host.addEventListener('pointerenter', onEnter);
		host.addEventListener('pointermove', onMove, { passive: true });
		host.addEventListener('pointerleave', onLeave);

		return () => {
			if (rafId) cancelAnimationFrame(rafId);
			host.removeEventListener('pointerenter', onEnter);
			host.removeEventListener('pointermove', onMove);
			host.removeEventListener('pointerleave', onLeave);
		};
	});
</script>

<div bind:this={wrapEl} class="ink-thumb" class:is-hovered={hovered}>
	<div class="ink-stage">
		<!-- Base Layer: Monochrome Black & White (keeps native img SEO & blur placeholder) -->
		<BlurImage
			{src}
			{alt}
			{blurDataURL}
			{priority}
			class={reducedMotion ? 'ink-img-fallback' : 'ink-img-bw'}
		/>

		<!-- Hover Reveal Layer: Full Color unveiled through Organic SVG Ink-Bleed Mask -->
		{#if active && !reducedMotion}
			<svg
				class="ink-svg"
				viewBox="0 0 {VB_W} {VB_H}"
				preserveAspectRatio="xMidYMid slice"
				aria-hidden="true"
			>
				<defs>
					<filter
						id={filterId}
						filterUnits="userSpaceOnUse"
						x="-80"
						y="-80"
						width={VB_W + 160}
						height={VB_H + 160}
					>
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.022"
							numOctaves="4"
							seed="9"
							result="noise"
						/>
						<feDisplacementMap
							in="SourceGraphic"
							in2="noise"
							scale="46"
							xChannelSelector="R"
							yChannelSelector="G"
							result="disp"
						/>
						<feComponentTransfer in="disp">
							<feFuncA type="linear" slope="16" intercept="-7" />
						</feComponentTransfer>
					</filter>
					<mask id={maskId}>
						<rect width={VB_W} height={VB_H} fill="black" />
						<circle
							bind:this={circleEl}
							cx={VB_W / 2}
							cy={VB_H / 2}
							r="0"
							fill="white"
							filter={`url(#${filterId})`}
						/>
					</mask>
				</defs>

				<image
					href={src}
					width={VB_W}
					height={VB_H}
					preserveAspectRatio="xMidYMid slice"
					mask={`url(#${maskId})`}
				/>
			</svg>
		{/if}
	</div>
</div>

<style>
	.ink-thumb {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}

	.ink-stage {
		position: relative;
		width: 100%;
		height: 100%;
		transition: transform 0.55s var(--ease-out);
		will-change: transform;
	}

	.ink-thumb.is-hovered .ink-stage {
		transform: scale(1.04);
	}

	.ink-thumb :global(.ink-img-bw) {
		filter: grayscale(100%) contrast(1.04);
	}

	.ink-thumb :global(.ink-img-fallback) {
		transition: filter 0.3s ease;
		filter: grayscale(100%) contrast(1.04);
	}

	@media (hover: hover) {
		:global(.group\/card:hover) .ink-thumb :global(.ink-img-fallback) {
			filter: grayscale(0%);
		}
	}

	@media (hover: none) {
		.ink-thumb :global(.ink-img-bw),
		.ink-thumb :global(.ink-img-fallback) {
			filter: none;
		}
	}

	.ink-svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
		pointer-events: none;
	}
</style>
