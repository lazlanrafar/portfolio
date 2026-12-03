<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { smoothScrollTo } from '#lib/utils/scroll-engine.js';

	const STRIPS = [0, 1, 2, 3, 4, 5, 6, 7] as const;
	const STAGGER_MS = 22;
	const STRIP_MS = 260;
	const CLOSE_WAIT_MS = STRIP_MS + (STRIPS.length - 1) * STAGGER_MS;
	const OPEN_WAIT_MS = STRIP_MS + (STRIPS.length - 1) * STAGGER_MS + 40;

	type Phase = 'idle' | 'closing' | 'opening';

	let phase = $state<Phase>('idle');
	let token = 0;

	function wait(ms: number): Promise<void> {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	onNavigate((navigation) => {
		// Skip same-path query updates (e.g. search/tag filter) and external navigations
		if (!navigation.to || navigation.from?.url.pathname === navigation.to.url.pathname) {
			return;
		}
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		const currentToken = ++token;

		return new Promise<void>((resolve) => {
			phase = 'closing';

			void (async () => {
				await wait(CLOSE_WAIT_MS);
				if (currentToken !== token) {
					resolve();
					return;
				}

				resolve();
				await navigation.complete;
				if (currentToken !== token) return;

				smoothScrollTo(0, { immediate: true });

				// Wait two frames so the incoming route paints cleanly before lifting the curtain
				await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
				if (currentToken !== token) return;

				phase = 'opening';
				await wait(OPEN_WAIT_MS);
				if (currentToken !== token) return;
				phase = 'idle';
			})();
		});
	});
</script>

{#if phase !== 'idle'}
	<div
		class="page-curtain"
		class:is-closing={phase === 'closing'}
		class:is-opening={phase === 'opening'}
		aria-hidden="true"
	>
		{#each STRIPS as idx (idx)}
			<span class="curtain-strip" style="--i: {idx}"></span>
		{/each}
		<span class="curtain-mark">La.</span>
	</div>
{/if}

<style>
	.page-curtain {
		position: fixed;
		top: var(--gutter);
		bottom: var(--gutter);
		left: var(--gutter);
		right: var(--gutter);
		max-width: var(--shell-max);
		margin-inline: auto;
		z-index: 58;
		pointer-events: none;
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		overflow: hidden;
	}

	.curtain-strip {
		position: relative;
		height: 100%;
		background-color: hsl(var(--foreground));
		box-shadow: inset 1px 0 0 hsl(var(--background) / 0.14);
		will-change: transform;
	}

	.page-curtain.is-closing .curtain-strip {
		transform-origin: left center;
		transform: scaleX(0);
		animation: curtain-close 260ms var(--ease-out) forwards;
		animation-delay: calc(var(--i) * 22ms);
	}

	.page-curtain.is-opening .curtain-strip {
		transform-origin: right center;
		transform: scaleX(1);
		animation: curtain-open 260ms var(--ease-out) forwards;
		animation-delay: calc(var(--i) * 22ms);
	}

	.curtain-mark {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 44px;
		height: 44px;
		display: inline-grid;
		place-items: center;
		background-color: hsl(var(--background));
		color: hsl(var(--foreground));
		font-size: 18px;
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
		opacity: 0;
		pointer-events: none;
	}

	.page-curtain.is-closing .curtain-mark {
		animation: mark-in 180ms var(--ease-out) 160ms forwards;
	}

	.page-curtain.is-opening .curtain-mark {
		animation: mark-out 140ms var(--ease-out) forwards;
	}

	@keyframes curtain-close {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1.015);
		}
	}

	@keyframes curtain-open {
		from {
			transform: scaleX(1.015);
		}
		to {
			transform: scaleX(0);
		}
	}

	@keyframes mark-in {
		from {
			opacity: 0;
			transform: translate(-50%, -44%);
		}
		to {
			opacity: 1;
			transform: translate(-50%, -50%);
		}
	}

	@keyframes mark-out {
		from {
			opacity: 1;
			transform: translate(-50%, -50%);
		}
		to {
			opacity: 0;
			transform: translate(-50%, -56%);
		}
	}

	@media (max-width: 640px) {
		.page-curtain {
			grid-template-columns: repeat(4, 1fr);
		}

		.curtain-strip:nth-child(n + 5) {
			display: none;
		}
	}
</style>
