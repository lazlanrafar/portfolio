<script lang="ts">
	import TechIcon from '#lib/components/ui/tech-icon.svelte';
	import { splitAround } from '#lib/utils/i18n.js';

	let {
		skillsTitle,
		toolsTitle,
		categories,
		techItems,
		processTitle,
		processIntro,
		processItems
	}: {
		skillsTitle: string;
		toolsTitle: string;
		categories: { name: string; skills: string[] }[];
		techItems: { id: string; name: string }[];
		processTitle: string;
		processIntro: string;
		processItems: { name: string; description: string }[];
	} = $props();

	let activeStep = $state(0);
	const [before, after] = $derived(splitAround(processIntro, 'method'));
</script>

<section class="section-band cap-band" aria-label="{skillsTitle} & {processTitle}">
	<div class="cap-grid">
		<!-- Left Column: [02] Skills & Tools -->
		<div class="cap-col cap-col--left">
			<div class="cap-head">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">[02]</span>
				<h2 class="cap-h2">{skillsTitle}</h2>
			</div>

			<div class="skill-rows">
				{#each categories as category, idx (category.name)}
					<div class="skill-row">
						<div class="flex items-center gap-2">
							<span class="font-mono text-[10px] text-muted-foreground">0{idx + 1}</span>
							<h3 class="text-foreground font-mono text-[11px] font-semibold uppercase tracking-wider">
								{category.name}
							</h3>
						</div>
						<p class="text-muted-foreground text-xs leading-relaxed">
							{category.skills.join(' · ')}
						</p>
					</div>
				{/each}
			</div>

			{#if techItems.length > 0}
				<div class="tools-box">
					<span class="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
						{toolsTitle} · {techItems.length}
					</span>
					<div class="flex flex-wrap gap-1.5">
						{#each techItems as item (item.id)}
							<span class="border-border bg-background text-muted-foreground flex h-6.5 items-center gap-1.5 border px-2 text-[11px] font-medium">
								<TechIcon id={item.id} />
								{item.name}
							</span>
						{/each}
					</div>
				</div>
			{/if}
		</div>

		<!-- Right Column: [03] Interactive 4D Process Accordion -->
		<div class="cap-col cap-col--right">
			<div class="cap-head">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">[03]</span>
				<h2 class="cap-h2">{processTitle}</h2>
			</div>

			<div class="process-intro">
				<p class="text-muted-foreground text-xs md:text-sm leading-relaxed">
					{before}<span class="text-foreground font-semibold">4D</span>{after}
				</p>
			</div>

			<div class="process-list">
				{#each processItems as step, idx (step.name)}
					{@const open = activeStep === idx}
					<div class="process-row" class:is-open={open}>
						<button
							type="button"
							aria-expanded={open}
							onclick={() => (activeStep = idx)}
							class="process-trigger"
						>
							<div class="flex items-center gap-3">
								<span class="process-num font-mono text-[11px]" class:is-active={open}>
									0{idx + 1}
								</span>
								<span class="text-foreground text-sm font-semibold uppercase tracking-wide">
									{step.name}
								</span>
							</div>
							<span class="font-mono text-xs text-muted-foreground">
								{open ? '−' : '+'}
							</span>
						</button>

						{#if open}
							<div class="process-body">
								<p class="text-muted-foreground text-sm leading-relaxed">
									{step.description}
								</p>
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.cap-grid {
		display: grid;
		grid-template-columns: 52% 48%;
	}

	.cap-col {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.cap-col--left {
		border-right: 1px solid hsl(var(--border));
	}

	.cap-head {
		padding: 16px 24px;
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		align-items: baseline;
		gap: 12px;
	}

	.cap-h2 {
		font-size: clamp(1.1rem, 1.8vw, 1.45rem);
		font-weight: 700;
		letter-spacing: -0.02em;
		text-transform: uppercase;
		line-height: 1;
		color: hsl(var(--foreground));
	}

	.skill-row {
		padding: 14px 24px;
		border-bottom: 1px solid hsl(var(--border));
		display: grid;
		grid-template-columns: 150px 1fr;
		gap: 12px;
		align-items: baseline;
	}

	.tools-box {
		padding: 18px 24px 22px;
		background-color: hsl(var(--muted) / 0.35);
		flex: 1;
	}

	.process-intro {
		padding: 16px 24px;
		border-bottom: 1px solid hsl(var(--border));
	}

	.process-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.process-row {
		border-bottom: 1px solid hsl(var(--border));
		transition: background-color 0.2s var(--ease-out);
	}

	.process-row:last-child {
		border-bottom: 0;
	}

	.process-row.is-open {
		background-color: hsl(var(--muted) / 0.45);
	}

	.process-trigger {
		width: 100%;
		padding: 16px 24px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		cursor: pointer;
		text-align: left;
	}

	.process-num {
		width: 24px;
		height: 24px;
		border: 1px solid hsl(var(--border));
		display: inline-grid;
		place-items: center;
		color: hsl(var(--muted-foreground));
	}

	.process-num.is-active {
		background-color: hsl(var(--foreground));
		border-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	.process-body {
		padding: 0 24px 18px 60px;
	}

	@media (max-width: 960px) {
		.cap-grid {
			grid-template-columns: 1fr;
		}

		.cap-col--left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.skill-row {
			grid-template-columns: 1fr;
			gap: 6px;
		}
	}
</style>
