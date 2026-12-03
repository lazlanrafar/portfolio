<script lang="ts">
	import TechIcon from '#lib/components/ui/tech-icon.svelte';

	let {
		title,
		toolsTitle,
		categories,
		techItems
	}: {
		title: string;
		toolsTitle: string;
		categories: { name: string; skills: string[] }[];
		techItems: { id: string; name: string }[];
	} = $props();
</script>

<section class="section-band skills-band" aria-label={title}>
	<div class="skills-grid">
		<!-- Left Sticky Specification Column -->
		<div class="skills-left">
			<div class="space-y-2">
				<span class="font-mono text-[11px] uppercase tracking-widest text-primary">[02]</span>
				<h2 class="skills-h2">{title}</h2>
			</div>

			{#if techItems.length > 0}
				<div class="space-y-3 pt-4 border-t border-border">
					<span class="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						{toolsTitle} · {techItems.length}
					</span>
					<div class="flex flex-wrap gap-1.5">
						{#each techItems as item (item.id)}
							<span class="border-border bg-background text-muted-foreground flex h-7 items-center gap-2 border px-2 text-xs font-medium">
								<TechIcon id={item.id} />
								{item.name}
							</span>
						{/each}
					</div>
				</div>
			{/if}
		</div>

		<!-- Right Stacked Bordered Skill Matrix -->
		<div class="skills-right">
			{#each categories as category, idx (category.name)}
				<div class="skill-row">
					<div class="skill-row-head">
						<span class="font-mono text-[10px] text-primary">0{idx + 1}</span>
						<h3 class="text-foreground font-mono text-xs font-semibold uppercase tracking-wider">
							{category.name}
						</h3>
					</div>
					<div class="flex flex-wrap gap-1.5">
						{#each category.skills as skill (skill)}
							<span class="border-border bg-muted text-foreground border px-2.5 py-1 text-xs font-medium">
								{skill}
							</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.skills-grid {
		display: grid;
		grid-template-columns: 38% 62%;
	}

	.skills-left {
		padding: 22px 24px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 18px;
	}

	.skills-h2 {
		font-size: clamp(1.5rem, 2.7vw, 2.25rem);
		font-weight: 600;
		letter-spacing: -0.028em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.skills-right {
		display: flex;
		flex-direction: column;
	}

	.skill-row {
		padding: 16px 24px;
		border-bottom: 1px solid hsl(var(--border));
		display: grid;
		grid-template-columns: 160px 1fr;
		gap: 14px;
		align-items: start;
	}

	.skill-row:last-child {
		border-bottom: 0;
	}

	.skill-row-head {
		display: flex;
		align-items: center;
		gap: 10px;
		padding-top: 4px;
	}

	@media (max-width: 960px) {
		.skills-grid {
			grid-template-columns: 1fr;
		}

		.skills-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 24px 20px;
		}

		.skill-row {
			grid-template-columns: 1fr;
			padding: 20px;
			gap: 10px;
		}
	}
</style>
