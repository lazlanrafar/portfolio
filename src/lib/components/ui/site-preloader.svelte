<script lang="ts">
	import { onMount } from 'svelte';

	const SESSION_KEY = 'la-onboarding-seen';
	const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
	const easePower2Out = (t: number) => 1 - (1 - t) * (1 - t);

	type Phase = 'loading' | 'revealing' | 'done';

	let phase = $state<Phase>('loading');
	let pct = $state(0);
	let rootEl = $state<HTMLDivElement | null>(null);

	function animate(duration: number, easing: (t: number) => number, onFrame: (v: number) => void) {
		return new Promise<boolean>((resolve) => {
			const start = performance.now();
			const step = (now: number) => {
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

	onMount(() => {
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) {
			phase = 'done';
			return;
		}

		let seen = false;
		try {
			seen = sessionStorage.getItem(SESSION_KEY) === '1';
			sessionStorage.setItem(SESSION_KEY, '1');
		} catch {
			// Ignore storage restrictions
		}

		const prevOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = 'hidden';

		let cancelled = false;

		const countDuration = seen ? 280 : 520;
		const revealDuration = seen ? 380 : 460;

		void (async () => {
			await animate(countDuration, easeInOut, (e) => {
				if (cancelled) return;
				pct = Math.round(e * 100);
			});
			if (cancelled) return;

			phase = 'revealing';

			await animate(revealDuration, easePower2Out, (e) => {
				if (cancelled || !rootEl) return;
				const mask = 50 * (1 - e);
				const line = 50 + e * 50;
				rootEl.style.setProperty('--mask', `${mask}%`);
				rootEl.style.setProperty('--line', `${line}%`);
				rootEl.style.setProperty('--comp', `${line / 100}px`);
			});
			if (cancelled) return;

			document.documentElement.style.overflow = prevOverflow;
			phase = 'done';
		})();

		return () => {
			cancelled = true;
			document.documentElement.style.overflow = prevOverflow;
		};
	});
</script>

{#if phase !== 'done'}
	<div
		bind:this={rootEl}
		class="site-preloader"
		class:is-revealing={phase === 'revealing'}
		aria-hidden="true"
	>
		<!-- 4 mask panels matching the Heron 4-line aperture reveal -->
		<div class="pl-mask pl-mask-top"></div>
		<div class="pl-mask pl-mask-bot"></div>
		<div class="pl-mask pl-mask-left"></div>
		<div class="pl-mask pl-mask-right"></div>

		<!-- 4 crossing architectural hairlines -->
		<div class="pl-line pl-line-top"></div>
		<div class="pl-line pl-line-bot"></div>
		<div class="pl-line pl-line-left"></div>
		<div class="pl-line pl-line-right"></div>

		<!-- Foreground onboarding sheet (fades out right as aperture opens) -->
		<div class="pl-sheet">
			<div class="pl-top font-mono text-[10px] uppercase tracking-widest">
				<span class="text-muted-foreground">L AZLAN RAFAR · PORTFOLIO</span>
				<span class="pl-pct text-foreground">{String(pct).padStart(3, '0')}%</span>
			</div>

			<div class="pl-center">
				<div class="pl-mark-frame">
					<span class="pl-mark">La.</span>
				</div>
				<div class="pl-progress-wrap">
					<div class="pl-bar">
						<div class="pl-bar-fill" style="transform: scaleX({pct / 100})"></div>
					</div>
					<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						INITIALIZING WORKSPACE
					</span>
				</div>
			</div>

			<div class="pl-meta font-mono text-[10px] uppercase tracking-wider">
				<div class="pl-meta-cell">
					<span class="text-muted-foreground">ROLE</span>
					<span class="text-foreground">FULL-STACK ENGINEER</span>
				</div>
				<div class="pl-meta-cell">
					<span class="text-muted-foreground">BASE</span>
					<span class="text-foreground">BALI, INDONESIA</span>
				</div>
				<div class="pl-meta-cell">
					<span class="text-muted-foreground">STACK</span>
					<span class="text-foreground">WEB · MOBILE · CLOUD</span>
				</div>
				<div class="pl-meta-cell">
					<span class="text-muted-foreground">LOCALES</span>
					<span class="text-foreground">EN · ID · JA</span>
				</div>
			</div>
		</div>
	</div>
{/if}

<style>
	.site-preloader {
		--mask: 50%;
		--line: 50%;
		--comp: 0.5px;
		position: fixed;
		top: var(--gutter);
		bottom: var(--gutter);
		left: var(--gutter);
		right: var(--gutter);
		max-width: var(--shell-max);
		margin-inline: auto;
		z-index: 59;
		overflow: hidden;
		pointer-events: auto;
	}

	.site-preloader.is-revealing {
		pointer-events: none;
	}

	.pl-mask {
		position: absolute;
		background-color: hsl(var(--background));
		will-change: width, height;
	}

	.pl-mask-top {
		top: 0;
		left: 0;
		right: 0;
		height: calc(var(--mask) + 0.5px);
	}

	.pl-mask-bot {
		bottom: 0;
		left: 0;
		right: 0;
		height: calc(var(--mask) + 0.5px);
	}

	.pl-mask-left {
		top: 0;
		bottom: 0;
		left: 0;
		width: calc(var(--mask) + 0.5px);
	}

	.pl-mask-right {
		top: 0;
		bottom: 0;
		right: 0;
		width: calc(var(--mask) + 0.5px);
	}

	.pl-line {
		position: absolute;
		z-index: 3;
		background-color: hsl(var(--border));
		opacity: 0;
		transition: opacity 0.16s var(--ease-out);
	}

	.site-preloader.is-revealing .pl-line {
		opacity: 1;
	}

	.pl-line-top {
		left: 0;
		right: 0;
		height: 1px;
		top: calc(var(--line) - var(--comp));
	}

	.pl-line-bot {
		left: 0;
		right: 0;
		height: 1px;
		bottom: calc(var(--line) - var(--comp));
	}

	.pl-line-left {
		top: 0;
		bottom: 0;
		width: 1px;
		left: calc(var(--line) - var(--comp));
	}

	.pl-line-right {
		top: 0;
		bottom: 0;
		width: 1px;
		right: calc(var(--line) - var(--comp));
	}

	.pl-sheet {
		position: relative;
		z-index: 2;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		transition: opacity 0.2s var(--ease-out);
	}

	.site-preloader.is-revealing .pl-sheet {
		opacity: 0;
	}

	.pl-top {
		min-height: var(--nav-h);
		padding: 0 20px;
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.pl-pct {
		font-variant-numeric: tabular-nums;
		font-weight: 600;
	}

	.pl-center {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 24px;
		padding: 20px;
	}

	.pl-mark-frame {
		width: 88px;
		height: 88px;
		border: 1px solid hsl(var(--border));
		background-color: hsl(var(--muted) / 0.35);
		display: grid;
		place-items: center;
	}

	.pl-mark {
		width: 44px;
		height: 44px;
		display: inline-grid;
		place-items: center;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		font-size: 19px;
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.pl-progress-wrap {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}

	.pl-bar {
		width: min(260px, 68vw);
		height: 2px;
		background-color: hsl(var(--border));
		overflow: hidden;
	}

	.pl-bar-fill {
		width: 100%;
		height: 100%;
		background-color: hsl(var(--foreground));
		transform-origin: left center;
		will-change: transform;
	}

	.pl-meta {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border-top: 1px solid hsl(var(--border));
		background-color: hsl(var(--muted) / 0.25);
	}

	.pl-meta-cell {
		padding: 14px 20px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}

	.pl-meta-cell:last-child {
		border-right: 0;
	}

	@media (max-width: 768px) {
		.pl-meta {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.pl-meta-cell {
			padding: 12px 14px;
		}

		.pl-meta-cell:nth-child(2n) {
			border-right: 0;
		}

		.pl-meta-cell:nth-child(-n + 2) {
			border-bottom: 1px solid hsl(var(--border));
		}
	}
</style>
