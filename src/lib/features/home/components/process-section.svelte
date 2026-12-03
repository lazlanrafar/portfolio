<script lang="ts">
	import { splitAround } from '#lib/utils/i18n.js';

	let {
		items,
		title,
		intro
	}: {
		items: { name: string; description: string }[];
		title: string;
		intro: string;
	} = $props();

	let activeStep = $state(0);
	const [before, after] = $derived(splitAround(intro, 'method'));
	const current = $derived(items[activeStep] ?? items[0]);
</script>

<section class="section-band why-section" aria-label={title}>
	<!-- ASTHA Split Header Row -->
	<div class="why-head">
		<div class="why-head-left">
			<span class="font-mono text-[11px] uppercase tracking-widest text-primary">[03]</span>
			<h2 class="why-h2">{title}</h2>
		</div>
		<div class="why-head-right">
			<p class="text-muted-foreground text-sm leading-relaxed">
				{before}<span class="text-foreground font-semibold">4D</span>{after}
			</p>
			<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				[SELECT PHASE TO INSPECT]
			</span>
		</div>
	</div>

	{#if items.length > 0 && current}
		<!-- Interactive ASTHA Horizontal Phase Tabs -->
		<div
			class="why-tabs"
			role="tablist"
			aria-label={title}
			style="grid-template-columns: repeat({items.length}, 1fr);"
		>
			{#each items as step, idx (step.name)}
				<button
					type="button"
					role="tab"
					aria-selected={activeStep === idx}
					class="why-tab font-mono text-xs uppercase tracking-wider"
					class:is-active={activeStep === idx}
					onclick={() => (activeStep = idx)}
				>
					<span class="text-primary">0{idx + 1}</span>
					<span>{step.name}</span>
					{#if activeStep === idx}
						<span class="why-tab-sq" aria-hidden="true"></span>
					{/if}
				</button>
			{/each}
		</div>

		<!-- ASTHA 2-Column Drafting Inspection Canvas -->
		<div class="why-canvas">
			<div class="why-col why-col--left">
				<div class="cad-card">
					<div class="cad-card-head font-mono text-[10px] uppercase tracking-widest">
						<span>PHASE 0{activeStep + 1} · {current.name}</span>
						<span class="text-primary font-semibold">4D SPEC</span>
					</div>
					<svg class="cad-svg" viewBox="0 0 380 180" fill="none" aria-hidden="true">
						<rect x="18" y="18" width="344" height="144" stroke="hsl(var(--border))" stroke-width="1" stroke-dasharray="3 3" />
						{#each items as step, i (step.name)}
							{@const x = 34 + i * 80}
							<rect
								{x}
								y="52"
								width="68"
								height="76"
								fill={i === activeStep ? 'hsl(var(--primary) / 0.16)' : 'none'}
								stroke={i === activeStep ? 'hsl(var(--primary))' : 'hsl(var(--foreground) / 0.45)'}
								stroke-width={i === activeStep ? '2' : '1.1'}
							/>
							<text
								x={x + 34}
								y="94"
								text-anchor="middle"
								fill={i === activeStep ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'}
								font-size="11"
								font-family="ui-monospace, monospace"
							>
								0{i + 1}
							</text>
							{#if i < items.length - 1}
								<line
									x1={x + 68}
									y1="90"
									x2={x + 80}
									y2="90"
									stroke="hsl(var(--primary))"
									stroke-width="1.2"
									stroke-dasharray="2 2"
								/>
							{/if}
						{/each}
					</svg>
				</div>

				<div class="scanner-bar">
					<div class="scanner-dark">
						<strong class="font-mono text-xs uppercase tracking-wider">
							0{activeStep + 1} / 0{items.length} · {current.name}
						</strong>
						<span class="scanner-sq" aria-hidden="true"></span>
					</div>
				</div>
			</div>

			<div class="why-col why-col--right">
				<div class="advise-card">
					<div class="advise-head font-mono text-[10px] uppercase tracking-widest">
						<span>DELIVERY WORKFLOW</span>
						<span class="text-primary font-semibold">ACTIVE</span>
					</div>
					<div class="p-6 space-y-4">
						<h3 class="text-foreground text-xl font-bold uppercase tracking-tight">
							{current.name}
						</h3>
						<p class="text-muted-foreground text-sm md:text-base leading-relaxed">
							{current.description}
						</p>
						<div class="grid grid-cols-2 gap-2 pt-3 border-t border-border sm:grid-cols-4">
							{#each items as step, i (step.name)}
								<button
									type="button"
									onclick={() => (activeStep = i)}
									class="cursor-pointer border px-2 py-1.5 text-left font-mono text-[10px] uppercase transition-colors {i === activeStep
										? 'border-primary bg-primary text-primary-foreground'
										: 'border-border bg-muted text-muted-foreground hover:text-foreground'}"
								>
									0{i + 1} {step.name}
								</button>
							{/each}
						</div>
					</div>
				</div>
			</div>
		</div>
	{/if}
</section>

<style>
	.why-head {
		display: grid;
		grid-template-columns: 45% 55%;
		border-bottom: 1px solid hsl(var(--border));
	}

	.why-head-left {
		padding: 20px 24px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.why-h2 {
		font-size: clamp(1.5rem, 2.7vw, 2.25rem);
		font-weight: 600;
		letter-spacing: -0.028em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.why-head-right {
		padding: 20px 24px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 10px;
	}

	.why-tabs {
		display: grid;
		border-bottom: 1px solid hsl(var(--border));
	}

	.why-tab {
		position: relative;
		padding: 12px 16px;
		font-size: 11px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		align-items: center;
		gap: 8px;
		color: hsl(var(--muted-foreground));
		cursor: pointer;
		text-align: left;
		transition:
			background-color 0.2s var(--ease-out),
			color 0.2s var(--ease-out);
	}

	.why-tab:last-child {
		border-right: 0;
	}

	.why-tab:hover {
		color: hsl(var(--foreground));
		background-color: hsl(var(--muted) / 0.5);
	}

	.why-tab.is-active {
		color: hsl(var(--foreground));
		background-color: hsl(var(--primary) / 0.08);
		font-weight: 600;
	}

	.why-tab-sq {
		position: absolute;
		right: 14px;
		width: 8px;
		height: 8px;
		background-color: hsl(var(--primary));
	}

	.why-canvas {
		display: grid;
		grid-template-columns: 45% 55%;
	}

	.why-col {
		padding: 28px 32px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 16px;
	}

	.why-col--left {
		border-right: 1px solid hsl(var(--border));
		background-color: hsl(var(--muted) / 0.35);
	}

	.cad-card,
	.advise-card {
		border: 1px solid hsl(var(--border));
		background-color: hsl(var(--background));
	}

	.cad-card-head,
	.advise-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 16px;
		border-bottom: 1px solid hsl(var(--border));
		color: hsl(var(--muted-foreground));
	}

	.cad-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.scanner-dark {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 16px;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	.scanner-sq {
		width: 8px;
		height: 8px;
		background-color: hsl(var(--primary));
	}

	@media (max-width: 900px) {
		.why-head,
		.why-canvas {
			grid-template-columns: 1fr;
		}

		.why-head-left,
		.why-col--left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.why-head-left,
		.why-head-right,
		.why-col {
			padding: 20px;
		}

		.why-tabs {
			grid-template-columns: repeat(2, 1fr) !important;
		}

		.why-tab:nth-child(2n) {
			border-right: 0;
		}

		.why-tab {
			border-bottom: 1px solid hsl(var(--border));
		}
	}
</style>
