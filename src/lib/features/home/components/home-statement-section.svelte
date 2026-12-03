<script lang="ts">
	import { onMount } from 'svelte';

	let {
		phrase1,
		phrase2
	}: {
		phrase1: string;
		phrase2: string;
	} = $props();

	let trackEl = $state<HTMLElement | null>(null);
	let progress = $state(0);

	const phase = $derived(progress >= 0.48 ? 2 : 1);

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let rafId = 0;
		const update = () => {
			rafId = 0;
			if (!trackEl) return;
			const rect = trackEl.getBoundingClientRect();
			const scrollable = Math.max(1, rect.height - window.innerHeight);
			const next = Math.min(1, Math.max(0, -rect.top / scrollable));
			if (Math.abs(next - progress) > 0.002) {
				progress = next;
			}
		};

		const onScroll = () => {
			if (!rafId) rafId = requestAnimationFrame(update);
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		update();

		return () => {
			if (rafId) cancelAnimationFrame(rafId);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});
</script>

<section
	bind:this={trackEl}
	class="section-band statement-track"
	aria-label="{phrase1} {phrase2}"
>
	<div class="statement-sticky">
		<span class="ruler-rail ruler-left" aria-hidden="true"></span>
		<span class="ruler-rail ruler-right" aria-hidden="true"></span>

		<div class="statement-inner">
			<div class="phrase-stage">
				<p
					class="statement-text"
					class:is-active={phase === 1}
					class:is-passed={phase === 2}
				>
					{phrase1}
				</p>
				<p
					class="statement-text"
					class:is-active={phase === 2}
					class:is-upcoming={phase === 1}
				>
					{phrase2}
				</p>
			</div>

			<div class="statement-hud font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				<span>0{phase} / 02</span>
				<span class="hud-bar" aria-hidden="true">
					<span class="hud-bar-fill" style="transform: scaleX({Math.max(0.08, progress)})"></span>
				</span>
			</div>
		</div>
	</div>
</section>

<style>
	.statement-track {
		position: relative;
		height: 185svh;
		background-color: hsl(var(--background));
	}

	.statement-sticky {
		position: sticky;
		top: var(--gutter);
		height: calc(100svh - var(--gutter) * 2);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.ruler-rail {
		position: absolute;
		top: 18px;
		bottom: 18px;
		width: 8px;
		pointer-events: none;
		background-image: repeating-linear-gradient(
			180deg,
			hsl(var(--border)) 0 1px,
			transparent 1px 11px
		);
	}

	.ruler-left {
		left: 8px;
	}

	.ruler-right {
		right: 8px;
	}

	.statement-inner {
		width: 100%;
		padding: 0 40px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 28px;
	}

	.phrase-stage {
		position: relative;
		width: 100%;
		min-height: clamp(3rem, 7vw, 5.4rem);
		display: grid;
		place-items: center;
	}

	.statement-text {
		grid-area: 1 / 1;
		text-align: center;
		font-size: clamp(1.75rem, 4.4vw, 3.85rem);
		font-weight: 600;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 1.04;
		color: hsl(var(--foreground));
		transition:
			opacity 0.5s var(--ease-out),
			transform 0.55s var(--ease-out);
		will-change: opacity, transform;
	}

	.statement-text.is-active {
		opacity: 1;
		transform: translateY(0);
	}

	.statement-text.is-passed {
		opacity: 0;
		transform: translateY(-28px);
		pointer-events: none;
	}

	.statement-text.is-upcoming {
		opacity: 0;
		transform: translateY(28px);
		pointer-events: none;
	}

	.statement-hud {
		position: absolute;
		bottom: 22px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.hud-bar {
		width: 64px;
		height: 1px;
		background-color: hsl(var(--border));
		overflow: hidden;
	}

	.hud-bar-fill {
		display: block;
		width: 100%;
		height: 100%;
		background-color: hsl(var(--foreground));
		transform-origin: left center;
		will-change: transform;
	}

	@media (max-width: 768px) {
		.statement-track {
			height: auto;
		}

		.statement-sticky {
			position: static;
			height: auto;
			padding: 64px 0;
		}

		.statement-inner {
			padding: 0 28px;
		}

		.phrase-stage {
			display: flex;
			flex-direction: column;
			gap: 8px;
			min-height: 0;
		}

		.statement-text,
		.statement-text.is-passed,
		.statement-text.is-upcoming {
			opacity: 1;
			transform: none;
			pointer-events: auto;
		}

		.statement-text:last-child {
			color: hsl(var(--muted-foreground));
		}

		.statement-hud {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.statement-track {
			height: auto;
		}

		.statement-sticky {
			position: static;
			height: auto;
			padding: 72px 0;
		}

		.phrase-stage {
			display: flex;
			flex-direction: column;
			gap: 10px;
		}

		.statement-text,
		.statement-text.is-passed,
		.statement-text.is-upcoming {
			opacity: 1;
			transform: none;
		}

		.statement-hud {
			display: none;
		}
	}
</style>
