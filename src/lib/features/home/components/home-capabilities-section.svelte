<script lang="ts">
	import TechIcon from '#lib/components/ui/tech-icon.svelte';

	let {
		skillsTitle,
		toolsTitle,
		categories,
		techItems
	}: {
		skillsTitle: string;
		toolsTitle: string;
		categories: { name: string; skills: string[] }[];
		techItems: { id: string; name: string }[];
	} = $props();
</script>

<section class="section-band cap-band" aria-label="{skillsTitle} & {toolsTitle}">
	<div class="cap-grid">
		<!-- Left Column: [02] Categorized Engineering Skills -->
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
		</div>

		<!-- Right Column: Production Tech Stack Inventory -->
		<div class="cap-col cap-col--right">
			<div class="cap-head">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					STACK · {techItems.length}
				</span>
				<h2 class="cap-h2">{toolsTitle}</h2>
			</div>

			<div class="tools-box">
				<div class="flex flex-wrap gap-2">
					{#each techItems as item (item.id)}
						<span class="border-border bg-background text-muted-foreground flex h-8 items-center gap-2 border px-3 text-xs font-medium transition-colors hover:border-foreground hover:text-foreground">
							<TechIcon id={item.id} />
							{item.name}
						</span>
					{/each}
				</div>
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

	.skill-row:last-child {
		border-bottom: 0;
	}

	.tools-box {
		padding: 22px 24px;
		background-color: hsl(var(--muted) / 0.28);
		flex: 1;
		display: flex;
		align-items: flex-start;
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
