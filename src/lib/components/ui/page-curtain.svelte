<script lang="ts">
	import { tick } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { smoothScrollTo } from '#lib/utils/scroll-engine.js';

	const LEAVE_MS = 650;
	const ENTER_MS = 650;

	const easePower2In = (t: number) => t * t;
	const easePower2Out = (t: number) => 1 - (1 - t) * (1 - t);

	let active = $state(false);
	let overlayEl = $state<HTMLDivElement | null>(null);
	let token = 0;

	function setVars(mask: number, line: number) {
		if (!overlayEl) return;
		overlayEl.style.setProperty('--mask', `${mask}%`);
		overlayEl.style.setProperty('--line', `${line}%`);
		overlayEl.style.setProperty('--comp', `${line / 100}px`);
	}

	function animate(
		duration: number,
		easing: (t: number) => number,
		onFrame: (eased: number) => void,
		runToken: number
	): Promise<boolean> {
		return new Promise((resolve) => {
			const start = performance.now();
			const step = (now: number) => {
				if (runToken !== token) {
					resolve(false);
					return;
				}
				const raw = Math.min(1, (now - start) / duration);
				onFrame(easing(raw));
				if (raw < 1) {
					requestAnimationFrame(step);
				} else {
					resolve(true);
				}
			};
			requestAnimationFrame(step);
		});
	}

	onNavigate((navigation) => {
		// Skip same-path query updates (e.g. search/tag filters) and external navigations
		if (!navigation.to || navigation.from?.url.pathname === navigation.to.url.pathname) {
			return;
		}
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		const currentToken = ++token;

		return new Promise<void>((resolve) => {
			void (async () => {
				active = true;
				await tick();
				if (currentToken !== token) {
					resolve();
					return;
				}
				setVars(0, 0);

				// Phase 1 (Leave): 4 hairline borders & mask collapse inward 0% -> 50% (power2.in)
				const closed = await animate(
					LEAVE_MS,
					easePower2In,
					(e) => setVars(e * 50, e * 50),
					currentToken
				);

				resolve();
				if (!closed) return;

				await navigation.complete;
				if (currentToken !== token) return;

				smoothScrollTo(0, { immediate: true });

				// Let the incoming route paint behind the closed mask before opening
				await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
				if (currentToken !== token) return;

				// Phase 2 (Enter): mask opens 50% -> 0% while 4 lines cross past center 50% -> 100% (power2.out)
				const opened = await animate(
					ENTER_MS,
					easePower2Out,
					(e) => setVars(50 * (1 - e), 50 + e * 50),
					currentToken
				);
				if (!opened || currentToken !== token) return;

				active = false;
			})();
		});
	});
</script>

{#if active}
	<div bind:this={overlayEl} class="heron-transition" aria-hidden="true">
		<!-- 4 viewport-fixed mask panels that clip both content and navbar toward center -->
		<div class="mask-panel mask-top"></div>
		<div class="mask-panel mask-bot"></div>
		<div class="mask-panel mask-left"></div>
		<div class="mask-panel mask-right"></div>

		<!-- 4 full-span 1px architectural hairline lines that sweep inward, cross at 50%, and reach opposite edges -->
		<div class="trans-line line-top"></div>
		<div class="trans-line line-bot"></div>
		<div class="trans-line line-left"></div>
		<div class="trans-line line-right"></div>
	</div>
{/if}

<style>
	.heron-transition {
		--mask: 0%;
		--line: 0%;
		--comp: 0px;
		position: fixed;
		top: var(--gutter);
		bottom: var(--gutter);
		left: var(--gutter);
		right: var(--gutter);
		max-width: var(--shell-max);
		margin-inline: auto;
		z-index: 58;
		pointer-events: none;
		overflow: hidden;
	}

	.mask-panel {
		position: absolute;
		background-color: hsl(var(--background));
		will-change: width, height;
	}

	.mask-top {
		top: 0;
		left: 0;
		right: 0;
		height: calc(var(--mask) + 0.5px);
	}

	.mask-bot {
		bottom: 0;
		left: 0;
		right: 0;
		height: calc(var(--mask) + 0.5px);
	}

	.mask-left {
		top: 0;
		bottom: 0;
		left: 0;
		width: calc(var(--mask) + 0.5px);
	}

	.mask-right {
		top: 0;
		bottom: 0;
		right: 0;
		width: calc(var(--mask) + 0.5px);
	}

	.trans-line {
		position: absolute;
		z-index: 2;
		background-color: hsl(var(--border));
	}

	.line-top {
		left: 0;
		right: 0;
		height: 1px;
		top: calc(var(--line) - var(--comp));
	}

	.line-bot {
		left: 0;
		right: 0;
		height: 1px;
		bottom: calc(var(--line) - var(--comp));
	}

	.line-left {
		top: 0;
		bottom: 0;
		width: 1px;
		left: calc(var(--line) - var(--comp));
	}

	.line-right {
		top: 0;
		bottom: 0;
		width: 1px;
		right: calc(var(--line) - var(--comp));
	}
</style>
