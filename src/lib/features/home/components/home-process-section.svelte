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

	let canvasEl = $state<HTMLDivElement | null>(null);
	let scanLineEl = $state<HTMLDivElement | null>(null);
	let activeRow = $state(-1);

	const [before, after] = $derived(splitAround(intro, 'method'));

	onMount(() => {
		if (!canvasEl) return;

		const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
		let clientY = window.innerHeight * 0.52;
		let rafId = 0;

		const sync = () => {
			rafId = 0;
			if (!canvasEl || !scanLineEl) return;
			if (window.innerWidth <= 960 || !mqFine.matches) {
				activeRow = -1;
				return;
			}

			const canvasRect = canvasEl.getBoundingClientRect();
			const localY = clientY - canvasRect.top;

			// Keep horizontal scan line pinned to cursor viewport Y (clipped by overflow: hidden)
			scanLineEl.style.transform = `translate3d(0, ${localY}px, 0)`;

			// Find which row contains cursor viewport Y and center its floating dark status bar on the scan line
			const rows = canvasEl.querySelectorAll<HTMLElement>('[data-proc-row]');
			let matched = -1;

			rows.forEach((row, idx) => {
				const rect = row.getBoundingClientRect();
				if (clientY >= rect.top && clientY <= rect.bottom) {
					matched = idx;
					const bar = row.querySelector<HTMLElement>('[data-proc-bar]');
					if (bar) {
						const barH = bar.offsetHeight || 52;
						const maxY = Math.max(0, rect.height - barH);
						const rawY = clientY - rect.top - barH / 2;
						const clampedY = Math.min(maxY, Math.max(0, rawY));
						bar.style.transform = `translate3d(0, ${clampedY}px, 0)`;
					}
				}
			});

			activeRow = matched;
		};

		const schedule = () => {
			if (!rafId) rafId = requestAnimationFrame(sync);
		};

		const onPointerMove = (e: PointerEvent) => {
			if (e.pointerType === 'touch') return;
			clientY = e.clientY;
			schedule();
		};

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule, { passive: true });
		schedule();

		return () => {
			if (rafId) cancelAnimationFrame(rafId);
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		};
	});
</script>

{#snippet blueprint(idx: number)}
	<div class="bp-wrap">
		<div class="bp-frame">
			<span class="bp-plus tl" aria-hidden="true">+</span>
			<span class="bp-plus tr" aria-hidden="true">+</span>
			<span class="bp-plus bl" aria-hidden="true">+</span>
			<span class="bp-plus br" aria-hidden="true">+</span>

			{#if idx % 4 === 0}
				<!-- 01 Discover: Scope, User Flows & System Requirements -->
				<svg viewBox="0 0 360 270" class="bp-svg" aria-hidden="true">
					<defs>
						<pattern id="grid-0" width="36" height="36" patternUnits="userSpaceOnUse">
							<path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" stroke-opacity="0.11" />
						</pattern>
					</defs>
					<rect width="360" height="270" fill="url(#grid-0)" />

					<!-- Shifted slightly lower/right so top-left auto-looping SPEC.01 badge never blocks text -->
					<rect x="64" y="88" width="248" height="34" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
					<text x="78" y="109" class="svg-mono">STAKEHOLDER GOALS · CONSTRAINTS</text>

					<rect x="40" y="136" width="132" height="44" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
					<text x="52" y="155" class="svg-mono">USER FLOWS</text>
					<text x="52" y="170" class="svg-sub">JOURNEY MAP</text>

					<rect x="188" y="136" width="132" height="44" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.2" />
					<text x="200" y="155" class="svg-mono">TECH AUDIT</text>
					<text x="200" y="170" class="svg-sub">RISKS · TIMELINE</text>

					<path d="M180 122v14M106 180v22h148v-22M180 202v16" fill="none" stroke="currentColor" stroke-width="1.1" />
					<rect x="92" y="218" width="176" height="28" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2" />
					<text x="114" y="236" class="svg-mono">SIGNED-OFF SPEC</text>
				</svg>

				<div class="bp-callout bp-callout--top bp-loop-a">
					<div class="bp-callout-head">
						<span>SPEC.01</span>
						<span class="bp-callout-dot"></span>
					</div>
					<p class="bp-callout-title">REQUIREMENTS LOCKED</p>
					<p class="bp-callout-sub">SCOPE · MILESTONES · RISKS</p>
				</div>
			{:else if idx % 4 === 1}
				<!-- 02 Design: Database ER Schema & UI Architecture -->
				<svg viewBox="0 0 360 270" class="bp-svg" aria-hidden="true">
					<defs>
						<pattern id="grid-1" width="36" height="36" patternUnits="userSpaceOnUse">
							<path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" stroke-opacity="0.11" />
						</pattern>
					</defs>
					<rect width="360" height="270" fill="url(#grid-1)" />

					<rect x="28" y="24" width="140" height="88" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.4" />
					<line x1="28" y1="45" x2="168" y2="45" stroke="currentColor" stroke-opacity="0.45" />
					<text x="38" y="38" class="svg-mono">DATA SCHEMA</text>
					<text x="38" y="63" class="svg-sub">PK  id : uuid</text>
					<text x="38" y="79" class="svg-sub">FK  tenant_id</text>
					<text x="38" y="95" class="svg-sub">IDX created_at</text>

					<rect x="194" y="24" width="138" height="88" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.4" />
					<line x1="194" y1="45" x2="332" y2="45" stroke="currentColor" stroke-opacity="0.45" />
					<text x="204" y="38" class="svg-mono">UI SYSTEM</text>
					<rect x="206" y="56" width="48" height="20" fill="currentColor" fill-opacity="0.12" stroke="currentColor" />
					<rect x="262" y="56" width="56" height="20" fill="none" stroke="currentColor" />
					<line x1="206" y1="90" x2="318" y2="90" stroke="currentColor" stroke-opacity="0.5" />
					<line x1="206" y1="100" x2="282" y2="100" stroke="currentColor" stroke-opacity="0.3" />

					<path d="M168 68h26M98 112v28M263 112v28M98 140h165" fill="none" stroke="currentColor" stroke-width="1.2" />

					<!-- Placed cleanly on left so bottom-right ARCH.02 card sits in open space -->
					<rect x="28" y="140" width="166" height="72" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.4" />
					<line x1="28" y1="162" x2="194" y2="162" stroke="currentColor" stroke-opacity="0.45" />
					<text x="38" y="155" class="svg-mono">API CONTRACT</text>
					<text x="38" y="180" class="svg-sub">REST / TYPED RPC</text>
					<text x="38" y="196" class="svg-sub">AUTH · RATE LIMIT</text>
				</svg>

				<div class="bp-detail-card">
					<div class="bp-detail-head">
						<span>ARCH.02</span>
						<span>VERIFIED</span>
					</div>
					<div class="bp-detail-body">
						<p class="bp-detail-title">SCHEMA & UI CONTRACT</p>
						<p class="bp-detail-copy">
							Relational model, API boundaries, and reusable tokens aligned before code.
						</p>
					</div>
				</div>
			{:else if idx % 4 === 2}
				<!-- 03 Develop: Full-Stack Code, Modules & Automated Tests -->
				<svg viewBox="0 0 360 270" class="bp-svg" aria-hidden="true">
					<defs>
						<pattern id="grid-2" width="36" height="36" patternUnits="userSpaceOnUse">
							<path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" stroke-opacity="0.11" />
						</pattern>
					</defs>
					<rect width="360" height="270" fill="url(#grid-2)" />

					<rect x="34" y="26" width="134" height="50" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.3" />
					<text x="46" y="47" class="svg-mono">WEB CLIENT</text>
					<text x="46" y="63" class="svg-sub">REACT · VUE · SVELTE</text>

					<rect x="192" y="26" width="134" height="50" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.3" />
					<text x="204" y="47" class="svg-mono">MOBILE APP</text>
					<text x="204" y="63" class="svg-sub">FLUTTER · RN</text>

					<path d="M101 76v24M259 76v24M101 100h158M180 100v16" fill="none" stroke="currentColor" stroke-width="1.2" />

					<rect x="44" y="116" width="272" height="44" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3" />
					<text x="58" y="136" class="svg-mono">BACKEND SERVICES · NODE / LARAVEL</text>
					<text x="58" y="150" class="svg-sub">VALIDATION · QUEUES · TRANSACTIONS</text>

					<line x1="112" y1="160" x2="112" y2="184" stroke="currentColor" stroke-width="1.2" />

					<!-- Kept left so bottom-right auto-looping BUILD.03 badge stays overlap-free -->
					<rect x="34" y="184" width="156" height="44" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.3" />
					<text x="46" y="203" class="svg-mono">QUALITY GATES</text>
					<text x="46" y="218" class="svg-sub">TYPES · TESTS · CI</text>
				</svg>

				<div class="bp-callout bp-callout--bot bp-loop-b">
					<div class="bp-callout-head">
						<span>BUILD.03</span>
						<span class="bp-callout-dot"></span>
					</div>
					<p class="bp-callout-title">CLEAN PRODUCTION CODE</p>
					<p class="bp-callout-sub">TYPE-SAFE · TESTED · FAST</p>
				</div>
			{:else}
				<!-- 04 Deploy: Cloud Infrastructure, Edge CDN & Observability -->
				<svg viewBox="0 0 360 270" class="bp-svg" aria-hidden="true">
					<defs>
						<pattern id="grid-3" width="36" height="36" patternUnits="userSpaceOnUse">
							<path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" stroke-opacity="0.11" />
						</pattern>
					</defs>
					<rect width="360" height="270" fill="url(#grid-3)" />

					<rect x="34" y="26" width="292" height="38" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.3" />
					<text x="48" y="49" class="svg-mono">CI/CD PIPELINE · ZERO-DOWNTIME RELEASE</text>

					<path d="M104 64v26M256 64v26" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" />

					<rect x="34" y="90" width="140" height="58" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.3" />
					<text x="46" y="110" class="svg-mono">EDGE / CDN</text>
					<text x="46" y="125" class="svg-sub">SSR · CACHING</text>
					<text x="46" y="139" class="svg-sub">HTTPS · SEO</text>

					<rect x="190" y="90" width="136" height="58" fill="hsl(var(--background))" stroke="currentColor" stroke-width="1.3" />
					<text x="202" y="110" class="svg-mono">AWS CLOUD</text>
					<text x="202" y="125" class="svg-sub">DOCKER · RDS</text>
					<text x="202" y="139" class="svg-sub">BACKUPS · IAM</text>

					<path d="M174 119h16M104 148v28" fill="none" stroke="currentColor" stroke-width="1.2" />

					<!-- Kept left so bottom-right SHIP.04 card sits in open space -->
					<rect x="34" y="176" width="144" height="44" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3" />
					<text x="46" y="196" class="svg-mono">OBSERVABILITY</text>
					<text x="46" y="211" class="svg-sub">LOGS · ALERTS</text>
				</svg>

				<div class="bp-detail-card">
					<div class="bp-detail-head">
						<span>SHIP.04</span>
						<span>LIVE</span>
					</div>
					<div class="bp-detail-body">
						<p class="bp-detail-title">CLOUD & MONITORING</p>
						<p class="bp-detail-copy">
							Automated CI/CD, AWS cloud setup, performance budgets, and post-launch alerts.
						</p>
					</div>
				</div>
			{/if}
		</div>
	</div>
{/snippet}

<section class="section-band process-band" aria-label={title}>
	<!-- Top Split Editorial Header (exact Heron AI "BUILT TO WORK THE WAY YOU DO" header) -->
	<div class="proc-head">
		<div class="proc-head-left">
			<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				[05 · {title}]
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

	<!-- Continuous 2-Column Stage with Mouse-Y Tracking Scan Line & Floating Dark Status Bar -->
	<div bind:this={canvasEl} class="proc-canvas">
		<span class="canvas-ruler" aria-hidden="true"></span>
		<span class="canvas-plus" aria-hidden="true">+</span>

		<!-- Single full-width horizontal scan line following mouseY (and staying pinned on wheel scroll) -->
		<div bind:this={scanLineEl} class="proc-scan-line" aria-hidden="true">
			<span class="scan-node scan-node--mid"></span>
		</div>

		<div class="proc-rows">
			{#each items as step, idx (step.name)}
				{@const isReversed = idx % 2 === 1}
				{@const isActive = activeRow === idx}

				<article data-proc-row={idx} class="proc-row" class:is-reversed={isReversed}>
					<!-- Diagram Half -->
					<div class="proc-cell proc-cell--visual">
						{@render blueprint(idx)}
					</div>

					<!-- Floating Mouse-Y Tracking Dark Charcoal Status Bar Half -->
					<div class="proc-cell proc-cell--bar">
						<div data-proc-bar class="status-bar" class:is-active={isActive}>
							<div class="status-title">
								<span class="status-name">{step.name}</span>
								<span class="status-sq" aria-hidden="true"></span>
							</div>
							<p class="status-desc">{step.description}</p>
							<span class="status-end-sq" aria-hidden="true"></span>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.proc-head {
		display: grid;
		grid-template-columns: 62% 38%;
		border-bottom: 1px solid hsl(var(--border));
	}

	.proc-head-left {
		padding: 26px 28px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.proc-h2 {
		font-size: clamp(1.75rem, 3.4vw, 2.85rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 0.96;
		color: hsl(var(--foreground));
	}

	.proc-head-right {
		padding: 26px 28px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 16px;
	}

	/* Continuous 2-column stage with overflow: hidden so scan line clips smoothly at top/bottom */
	.proc-canvas {
		position: relative;
		width: 100%;
		overflow: hidden;
		padding: 56px 0;
	}

	/* Continuous vertical 50% center spine */
	.proc-canvas::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: 50%;
		width: 1px;
		background-color: hsl(var(--border));
		pointer-events: none;
		z-index: 1;
	}

	/* Continuous vertical ruler ticks along left edge */
	.canvas-ruler {
		position: absolute;
		left: 6px;
		top: 24px;
		bottom: 24px;
		width: 7px;
		pointer-events: none;
		z-index: 3;
		background-image: repeating-linear-gradient(
			180deg,
			hsl(var(--border)) 0 1px,
			transparent 1px 10px
		);
	}

	.canvas-plus {
		position: absolute;
		top: 8px;
		left: 12px;
		font-family: var(--font-mono);
		font-size: 12px;
		color: hsl(var(--muted-foreground));
		pointer-events: none;
		z-index: 3;
	}

	/* Heron AI mouseY-tracking horizontal scan line spanning full section width */
	.proc-scan-line {
		position: absolute;
		top: 0;
		left: 20px;
		right: 20px;
		height: 1px;
		background-color: hsl(var(--foreground) / 0.55);
		z-index: 6;
		pointer-events: none;
		will-change: transform;
		transform: translate3d(0, -10px, 0);
	}

	.scan-node--mid {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 7px;
		height: 7px;
		background-color: hsl(var(--foreground));
		transform: translate(-50%, -50%);
	}

	.proc-rows {
		display: flex;
		flex-direction: column;
		gap: 56px;
		position: relative;
		z-index: 2;
	}

	.proc-row {
		position: relative;
		display: grid;
		grid-template-columns: 50% 50%;
		min-height: 410px;
	}

	.proc-cell {
		position: relative;
		min-width: 0;
	}

	.proc-row.is-reversed .proc-cell--bar {
		order: -1;
	}

	.proc-cell--visual {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px 36px;
	}

	.proc-cell--bar {
		padding: 0;
	}

	/* Floating mouseY-tracking dark charcoal bar (exact Heron AI .home-why-item-sticky mechanic) */
	.status-bar {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		min-height: 52px;
		padding: 14px 24px;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 20px;
		z-index: 7;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.14s ease;
		will-change: transform, opacity;
	}

	.status-bar.is-active {
		opacity: 1;
	}

	.status-title {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		white-space: nowrap;
	}

	.status-name {
		font-size: 15px;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		line-height: 1;
	}

	.status-sq {
		width: 6px;
		height: 6px;
		background-color: hsl(var(--background));
		flex-shrink: 0;
	}

	.status-desc {
		font-size: 12px;
		line-height: 1.45;
		color: hsl(var(--background) / 0.84);
		margin: 0;
	}

	.status-end-sq {
		width: 5px;
		height: 5px;
		background-color: hsl(var(--background) / 0.65);
		flex-shrink: 0;
	}

	/* Blueprint drafting frame with + corner reticles */
	.bp-wrap {
		width: 100%;
		max-width: 420px;
		pointer-events: none;
	}

	.bp-frame {
		position: relative;
		width: 100%;
		border: 1px solid hsl(var(--border) / 0.75);
		background-color: hsl(var(--background));
		padding: 8px;
	}

	.bp-plus {
		position: absolute;
		font-family: var(--font-mono);
		font-size: 10px;
		line-height: 1;
		color: hsl(var(--muted-foreground));
		pointer-events: none;
	}

	.bp-plus.tl {
		top: -6px;
		left: -4px;
	}
	.bp-plus.tr {
		top: -6px;
		right: -4px;
	}
	.bp-plus.bl {
		bottom: -6px;
		left: -4px;
	}
	.bp-plus.br {
		bottom: -6px;
		right: -4px;
	}

	.bp-svg {
		display: block;
		width: 100%;
		height: auto;
		color: hsl(var(--foreground));
	}

	.svg-mono {
		font-family: var(--font-mono);
		font-size: 8.5px;
		font-weight: 700;
		letter-spacing: 0.08em;
		fill: currentColor;
	}

	.svg-sub {
		font-family: var(--font-mono);
		font-size: 7.5px;
		letter-spacing: 0.06em;
		fill: currentColor;
		opacity: 0.65;
	}

	/* Auto-looping Heron-style callout badges anchored cleanly in negative space */
	.bp-callout {
		position: absolute;
		z-index: 5;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		padding: 8px 11px;
		min-width: 162px;
		transform-origin: 100% 0%;
		box-shadow: 0 10px 24px hsl(var(--foreground) / 0.14);
	}

	.bp-callout--top {
		top: 14px;
		left: 14px;
	}

	.bp-callout--bot {
		bottom: 14px;
		right: 14px;
	}

	.bp-loop-a {
		animation: callout-loop 5.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
	}

	.bp-loop-b {
		animation: callout-loop 5.4s cubic-bezier(0.22, 1, 0.36, 1) 1.8s infinite;
	}

	@keyframes callout-loop {
		0%,
		12% {
			opacity: 0;
			transform: scale(0.92);
		}
		24%,
		78% {
			opacity: 1;
			transform: scale(1);
		}
		90%,
		100% {
			opacity: 0;
			transform: scale(0.92);
		}
	}

	.bp-callout-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.08em;
		opacity: 0.78;
		border-bottom: 1px solid hsl(var(--background) / 0.22);
		padding-bottom: 4px;
	}

	.bp-callout-dot {
		width: 6px;
		height: 6px;
		background-color: hsl(var(--background));
	}

	.bp-callout-title {
		margin-top: 5px;
		font-family: var(--font-mono);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.05em;
	}

	.bp-callout-sub {
		margin-top: 2px;
		font-family: var(--font-mono);
		font-size: 8.5px;
		opacity: 0.72;
		letter-spacing: 0.05em;
	}

	/* Static technical annotation cards positioned cleanly in open bottom-right quadrant */
	.bp-detail-card {
		position: absolute;
		bottom: 14px;
		right: 14px;
		z-index: 5;
		width: 174px;
		border: 1px solid hsl(var(--foreground));
		background-color: hsl(var(--background));
		box-shadow: 0 10px 24px hsl(var(--foreground) / 0.12);
	}

	.bp-detail-head {
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		padding: 4px 8px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 8.5px;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.bp-detail-body {
		padding: 7px 8px;
	}

	.bp-detail-title {
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.04em;
		color: hsl(var(--foreground));
	}

	.bp-detail-copy {
		margin-top: 3px;
		font-size: 10px;
		line-height: 1.38;
		color: hsl(var(--muted-foreground));
	}

	@media (prefers-reduced-motion: reduce) {
		.bp-loop-a,
		.bp-loop-b {
			animation: none;
			opacity: 1;
			transform: none;
		}
	}

	@media (max-width: 960px), (hover: none) {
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

		.proc-canvas {
			padding: 0;
		}

		.proc-canvas::after,
		.canvas-ruler,
		.canvas-plus,
		.proc-scan-line {
			display: none;
		}

		.proc-rows {
			gap: 0;
		}

		.proc-row {
			grid-template-columns: 1fr;
			min-height: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.proc-row:last-child {
			border-bottom: 0;
		}

		.proc-cell--bar {
			order: -1;
		}

		.proc-cell--visual {
			padding: 24px 20px 30px;
		}

		.status-bar {
			position: relative;
			opacity: 1;
			transform: none !important;
			grid-template-columns: 1fr;
			gap: 8px;
			padding: 16px 20px;
		}

		.status-end-sq {
			display: none;
		}

		.bp-callout,
		.bp-detail-card {
			position: static;
			width: 100%;
			margin-top: 10px;
			animation: none;
			opacity: 1;
			transform: none;
		}
	}
</style>
