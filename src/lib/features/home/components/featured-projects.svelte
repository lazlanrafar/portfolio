<script lang="ts">
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import { format, localePath, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, Project } from '#lib/types/index.js';

	let {
		lang,
		projects,
		totalProjects,
		dict
	}: {
		lang: Locale;
		projects: Project[];
		totalProjects: number;
		dict: Dictionary;
	} = $props();
</script>

<section class="section-band" aria-label={dict.home.selectedWork}>
	<!-- ASTHA Split Header Bar -->
	<div class="band-head">
		<div class="band-head-left">
			<span class="font-mono text-[11px] uppercase tracking-widest text-primary">[01]</span>
			<h2 class="band-h2">{dict.home.selectedWork}</h2>
		</div>
		<a
			href={localePath(lang, '/projects')}
			aria-label={dict.home.allProjects}
			class="band-head-cta font-mono text-xs uppercase tracking-wider"
		>
			<div class="flex flex-col gap-1">
				<span class="text-muted-foreground text-[10px]">
					{format(dict.projects.count, { count: totalProjects })}
				</span>
				<span class="roll-label text-foreground font-semibold">
					<span>{dict.home.allProjects}</span>
					<span aria-hidden="true">{dict.home.allProjects}</span>
				</span>
			</div>
			<span class="band-cta-arrow" aria-hidden="true">→</span>
		</a>
	</div>

	<!-- ASTHA 2x2 Architectural Bordered Work Grid -->
	<div class="work-grid">
		{#each projects as project, i (project.id)}
			<a
				href={localePath(lang, `/projects/${project.id}`)}
				aria-label={format(dict.projects.readMore, { title: project.title })}
				class="group/card work-cell"
			>
				<div class="work-cell-head font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					<span>[0{i + 1}]</span>
					<span class="transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:text-primary">
						VIEW CASE →
					</span>
				</div>

				<div class="work-thumb border border-border bg-muted aspect-video w-full overflow-hidden">
					{#if project.thumbnail}
						<BlurImage
							src={project.thumbnail.url}
							alt={`Thumbnail for ${project.title}`}
							blurDataURL={project.thumbnail.blurDataURL}
							priority={i < 2}
							class="anim grayscale group-hover/card:scale-105 group-hover/card:grayscale-0"
						/>
					{:else}
						<div class="text-muted-foreground flex h-full w-full items-center justify-center p-4 text-sm font-semibold">
							{project.title}
						</div>
					{/if}
				</div>

				<div class="space-y-2">
					<h3 class="text-foreground text-base font-semibold leading-snug group-hover/card:text-primary transition-colors">
						{project.title}
					</h3>
					{#if project.skills.length > 0}
						<div class="flex flex-wrap gap-1.5">
							{#each project.skills.slice(0, 5) as skill (skill)}
								<span class="border-border bg-muted text-muted-foreground border px-2 py-0.5 font-mono text-[10px] uppercase">
									{skill}
								</span>
							{/each}
						</div>
					{/if}
				</div>
			</a>
		{/each}
	</div>
</section>

<style>
	.band-head {
		display: grid;
		grid-template-columns: 1fr 220px;
		border-bottom: 1px solid hsl(var(--border));
	}

	.band-head-left {
		padding: 20px 24px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.band-h2 {
		font-size: clamp(1.5rem, 2.7vw, 2.25rem);
		font-weight: 600;
		letter-spacing: -0.028em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.band-head-cta {
		padding: 18px 20px;
		font-size: 11px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		transition: background-color 0.2s var(--ease-out);
	}

	.band-head-cta:hover {
		background-color: hsl(var(--primary) / 0.08);
	}

	.band-cta-arrow {
		font-size: 18px;
		color: hsl(var(--primary));
		transition: transform 0.25s var(--ease-out);
	}

	.band-head-cta:hover .band-cta-arrow {
		transform: translateX(4px);
	}

	.work-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
	}

	.work-cell {
		padding: 24px 32px 28px;
		border-right: 1px solid hsl(var(--border));
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 16px;
		transition: background-color 0.25s var(--ease-out);
	}

	.work-cell:hover {
		background-color: hsl(var(--muted) / 0.45);
	}

	.work-cell:nth-child(2n) {
		border-right: 0;
	}

	.work-cell:nth-last-child(-n + 2) {
		border-bottom: 0;
	}

	.work-cell-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	@media (max-width: 768px) {
		.band-head {
			grid-template-columns: 1fr;
		}

		.band-head-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 22px 20px;
		}

		.band-head-cta {
			padding: 18px 20px;
		}

		.work-grid {
			grid-template-columns: 1fr;
		}

		.work-cell {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 20px;
		}

		.work-cell:last-child {
			border-bottom: 0;
		}
	}
</style>
