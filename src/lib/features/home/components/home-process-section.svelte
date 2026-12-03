<script lang="ts">
	import { onMount } from 'svelte';
	import { splitAround } from '#lib/utils/i18n.js';

	let {
		title,
		intro,
		scrollHint,
		items
	}: {
		title: string;
		intro: string;
		scrollHint: string;
		items: { name: string; description: string }[];
	} = $props();

	const STAGE_TAGS = [
		{ code: 'SPEC.01', label: 'REQUIREMENTS & SCOPE', sub: 'USER FLOWS · CONSTRAINTS' },
		{ code: 'ARCH.02', label: 'SCHEMA & API DESIGN', sub: 'DATA MODEL · UI SYSTEM' },
		{ code: 'BUILD.03', label: 'FULL-STACK DELIVERY', sub: 'WEB · MOBILE · TESTS' },
		{ code: 'SHIP.04', label: 'CLOUD & OBSERVABILITY', sub: 'AWS · CI/CD · MONITORING' }
	] as const;

	let stageEl = $state<HTMLElement | null>(null);
	let activeStep = $state(0);
	let userLocked = false;
	let unlockTimer: ReturnType<typeof setTimeout> | undefined;

	const [before, after] = $derived(splitAround(intro, 'method'));
	const activeTag = $derived(STAGE_TAGS[activeStep % STAGE_TAGS.length]);
	const scanY = $derived(
		items.length > 0 ? ((activeStep + 0.5) / items.length) * 100 : 50
	);

	function selectStep(idx: number) {
		activeStep = idx;
		userLocked = true;
		if (unlockTimer) clearTimeout(unlockTimer);
		unlockTimer = setTimeout(() => {
			userLocked = false;
		}, 1400);
	}

	onMount(() => {
		if (items.length <= 1) return;

		let rafId = 0;
		const update = () => {
			rafId = 0;
			if (userLocked || !stageEl || window.innerWidth <= 960) return;
			const rect = stageEl.getBoundingClientRect();
			const vh = window.innerHeight;
			// Map the stage center passing through viewport middle to step index 0..n-1
			const raw = (vh * 0.55 - rect.top) / Math.max(1, rect.height);
			if (raw >= 0 && raw <= 1) {
				const idx = Math.min(items.length - 1, Math.max(0, Math.floor(raw * items.length)));
				activeStep = idx;
			}
		};

		const onScroll = () => {
			if (!rafId) rafId = requestAnimationFrame(update);
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			if (rafId) cancelAnimationFrame(rafId);
			if (unlockTimer) clearTimeout(unlockTimer);
			window.removeEventListener('scroll', onScroll);
		};
	});
</script>

<section class="section-band process-band" aria-label={title}>
	<!-- Top Split Editorial Header (Heron AI style) -->
	<div class="proc-head">
		<div class="proc-head-left">
			<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				[02 · {title}]
			</span>
			<h2 class="proc-h2">{title}</h2>
		</div>

		<div class="proc-head-right">
			<p class="text-muted-foreground text-xs md:text-sm leading-relaxed">
				{before}<span class="text-foreground font-semibold">4D</span>{after}
			</p>
			<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				[{scrollHint}]
			</span>
		</div>
	</div>

	<!-- Bottom 2-Column Split Blueprint + Scan-Line Stage -->
	<div bind:this={stageEl} class="proc-stage" style="--scan-y: {scanY}%">
		<!-- Horizontal Scan Hairline spanning across both columns on desktop -->
		<div class="scan-line" aria-hidden="true">
			<span class="scan-reticle"></span>
		</div>

		<!-- Left Column: Interactive Software Engineering Architecture Blueprint -->
		<div class="proc-visual">
			<span class="visual-ruler" aria-hidden="true"></span>
			<span class="visual-plus tl" aria-hidden="true">+</span>

			<div class="blueprint-canvas">
				<svg
					viewBox="0 0 420 300"
					class="blueprint-svg"
					role="img"
					aria-label="{activeTag.code} {activeTag.label}"
				>
					<!-- Drafting grid -->
					<defs>
						<pattern id="bp-grid" width="28" height="28" patternUnits="userSpaceOnUse">
							<path
								d="M 28 0 L 0 0 0 28"
								fill="none"
								stroke="currentColor"
								stroke-opacity="0.12"
								stroke-width="1"
							/>
						</pattern>
					</defs>
					<rect x="14" y="14" width="392" height="272" fill="url(#bp-grid)" stroke="currentColor" stroke-opacity="0.18" />

					<!-- Outer coordinate ticks -->
					<path d="M10 14h8M14 10v8M402 14h8M406 10v8M10 286h8M14 282v8M402 286h8M406 282v8" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" />

					<!-- Layer 0: Client & Discovery Scope Nodes -->
					<g class="bp-layer" class:is-active={activeStep === 0}>
						<rect x="48" y="42" width="110" height="44" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
						<text x="60" y="61" class="bp-mono">CLIENT / SPEC</text>
						<text x="60" y="75" class="bp-sub">USER STORIES</text>

						<rect x="262" y="42" width="110" height="44" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
						<text x="274" y="61" class="bp-mono">MILESTONES</text>
						<text x="274" y="75" class="bp-sub">SCOPE · KPI</text>

						<line x1="158" y1="64" x2="262" y2="64" stroke="currentColor" stroke-dasharray="3 3" stroke-width="1.2" />
						<circle cx="210" cy="64" r="3" fill="currentColor" />
					</g>

					<!-- Layer 1: API & Relational Schema Architecture -->
					<g class="bp-layer" class:is-active={activeStep === 1}>
						<rect x="48" y="114" width="96" height="58" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
						<line x1="48" y1="132" x2="144" y2="132" stroke="currentColor" stroke-opacity="0.4" />
						<text x="58" y="126" class="bp-mono">UI SYSTEM</text>
						<text x="58" y="148" class="bp-sub">COMPONENTS</text>
						<text x="58" y="161" class="bp-sub">TOKENS</text>

						<rect x="168" y="114" width="92" height="58" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
						<line x1="168" y1="132" x2="260" y2="132" stroke="currentColor" stroke-opacity="0.4" />
						<text x="178" y="126" class="bp-mono">API LAYER</text>
						<text x="178" y="148" class="bp-sub">REST / RPC</text>
						<text x="178" y="161" class="bp-sub">AUTH · RBAC</text>

						<rect x="284" y="114" width="88" height="58" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
						<line x1="284" y1="132" x2="372" y2="132" stroke="currentColor" stroke-opacity="0.4" />
						<text x="294" y="126" class="bp-mono">DATABASE</text>
						<text x="294" y="148" class="bp-sub">POSTGRES</text>
						<text x="294" y="161" class="bp-sub">REDIS CACHE</text>

						<line x1="144" y1="143" x2="168" y2="143" stroke="currentColor" stroke-width="1.2" />
						<line x1="260" y1="143" x2="284" y2="143" stroke="currentColor" stroke-width="1.2" />
					</g>

					<!-- Layer 2: Full-Stack Engineering Build Pipeline -->
					<g class="bp-layer" class:is-active={activeStep === 2}>
						<rect x="82" y="196" width="256" height="34" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
						<text x="96" y="217" class="bp-mono">WEB · MOBILE · TYPE-SAFE TESTS</text>
						<line x1="103" y1="86" x2="103" y2="114" stroke="currentColor" stroke-opacity="0.45" />
						<line x1="214" y1="172" x2="214" y2="196" stroke="currentColor" stroke-width="1.2" />
					</g>

					<!-- Layer 3: Production Cloud Deployment -->
					<g class="bp-layer" class:is-active={activeStep === 3}>
						<rect x="48" y="246" width="324" height="28" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
						<text x="62" y="264" class="bp-mono">EDGE CDN · AWS · CI/CD · ZERO-DOWNTIME</text>
						<line x1="210" y1="230" x2="210" y2="246" stroke="currentColor" stroke-width="1.2" />
					</g>
				</svg>

				<!-- Architectural Callout Badge (Heron AI callout card aesthetic in La. charcoal) -->
				<div class="bp-callout">
					<div class="flex items-center justify-between gap-4 border-b border-background/20 pb-1.5">
						<span class="font-mono text-[10px] tracking-widest opacity-80">{activeTag.code}</span>
						<span class="font-mono text-[10px] opacity-70">0{activeStep + 1} / 0{items.length}</span>
					</div>
					<p class="mt-2 font-mono text-xs font-bold uppercase tracking-wider">
						{activeTag.label}
					</p>
					<p class="mt-0.5 font-mono text-[10px] uppercase tracking-wider opacity-75">
						{activeTag.sub}
					</p>
				</div>
			</div>
		</div>

		<!-- Right Column: Vertical Phase Rail with Active Dark Scan Bar -->
		<div class="proc-rail" role="tablist" aria-label={title}>
			{#each items as step, idx (step.name)}
				{@const isActive = activeStep === idx}
				<button
					type="button"
					role="tab"
					aria-selected={isActive}
					onclick={() => selectStep(idx)}
					onmouseenter={() => (activeStep = idx)}
					class="phase-row"
					class:is-active={isActive}
				>
					<div class="phase-bar" class:is-active={isActive}>
						<div class="phase-label">
							<span class="phase-index font-mono text-[10px]">0{idx + 1}</span>
							<h3 class="phase-name">{step.name}</h3>
						</div>
						<p class="phase-desc">
							{step.description}
						</p>
					</div>
				</button>
			{/each}
		</div>
	</div>
</section>

<style>
	.proc-head {
		display: grid;
		grid-template-columns: 58% 42%;
		border-bottom: 1px solid hsl(var(--border));
	}

	.proc-head-left {
		padding: 24px 28px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.proc-h2 {
		font-size: clamp(1.65rem, 3.2vw, 2.65rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.proc-head-right {
		padding: 24px 28px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 14px;
	}

	.proc-stage {
		position: relative;
		display: grid;
		grid-template-columns: 50% 50%;
		min-height: 520px;
	}

	/* Horizontal scan hairline linking left blueprint & right active phase bar */
	.scan-line {
		position: absolute;
		left: 0;
		right: 0;
		top: var(--scan-y);
		height: 1px;
		background-color: hsl(var(--foreground) / 0.45);
		z-index: 4;
		pointer-events: none;
		transition: top 0.42s var(--ease-out);
	}

	.scan-reticle {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 8px;
		height: 8px;
		background-color: hsl(var(--foreground));
		transform: translate(-50%, -50%);
	}

	.proc-visual {
		position: relative;
		border-right: 1px solid hsl(var(--border));
		background-color: hsl(var(--muted) / 0.22);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 36px 28px;
		min-width: 0;
	}

	.visual-ruler {
		position: absolute;
		left: 6px;
		top: 20px;
		bottom: 20px;
		width: 7px;
		pointer-events: none;
		background-image: repeating-linear-gradient(
			180deg,
			hsl(var(--border)) 0 1px,
			transparent 1px 10px
		);
	}

	.visual-plus {
		position: absolute;
		top: 10px;
		left: 14px;
		font-family: var(--font-mono);
		font-size: 11px;
		color: hsl(var(--muted-foreground));
		pointer-events: none;
	}

	.blueprint-canvas {
		position: relative;
		width: 100%;
		max-width: 460px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.blueprint-svg {
		width: 100%;
		height: auto;
		color: hsl(var(--foreground));
	}

	.bp-layer {
		opacity: 0.34;
		transition: opacity 0.32s var(--ease-out);
	}

	.bp-layer.is-active {
		opacity: 1;
	}

	.bp-mono {
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.08em;
		fill: currentColor;
	}

	.bp-sub {
		font-family: var(--font-mono);
		font-size: 7.5px;
		letter-spacing: 0.06em;
		fill: currentColor;
		opacity: 0.65;
	}

	.bp-callout {
		align-self: flex-start;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		padding: 12px 16px;
		min-width: 240px;
		position: relative;
		z-index: 5;
	}

	.proc-rail {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.phase-row {
		flex: 1;
		width: 100%;
		border-bottom: 1px solid hsl(var(--border));
		padding: 0;
		display: flex;
		align-items: center;
		text-align: left;
		cursor: pointer;
		background-color: transparent;
		transition: background-color 0.25s var(--ease-out);
	}

	.phase-row:last-child {
		border-bottom: 0;
	}

	.phase-bar {
		width: 100%;
		padding: 20px 26px;
		display: grid;
		grid-template-columns: 160px 1fr;
		align-items: baseline;
		gap: 16px;
		position: relative;
		z-index: 5;
		color: hsl(var(--muted-foreground));
		transition:
			background-color 0.28s var(--ease-out),
			color 0.28s var(--ease-out);
	}

	.phase-bar.is-active {
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	.phase-label {
		display: flex;
		align-items: baseline;
		gap: 10px;
	}

	.phase-index {
		opacity: 0.65;
	}

	.phase-name {
		font-size: 13px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: inherit;
	}

	.phase-row:not(.is-active) .phase-name {
		color: hsl(var(--foreground));
	}

	.phase-desc {
		font-size: 13px;
		line-height: 1.55;
		color: inherit;
		opacity: 0.88;
	}

	@media (max-width: 960px) {
		.proc-head {
			grid-template-columns: 1fr;
		}

		.proc-head-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 20px;
		}

		.proc-head-right {
			padding: 18px 20px;
		}

		.proc-stage {
			grid-template-columns: 1fr;
			min-height: 0;
		}

		.scan-line {
			display: none;
		}

		.proc-visual {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 24px 20px;
		}

		.phase-bar {
			grid-template-columns: 1fr;
			gap: 8px;
			padding: 18px 20px;
		}
	}
</style>
