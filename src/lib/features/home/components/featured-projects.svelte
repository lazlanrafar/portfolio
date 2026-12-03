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
	<!-- Compact Split Header -->
	<div class="band-head">
		<div class="band-head-left">
			<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">[01]</span>
			<h2 class="band-h2">{dict.home.selectedWork}</h2>
		</div>
		<a
			href={localePath(lang, '/projects')}
			aria-label={dict.home.allProjects}
			class="band-head-cta font-mono text-[11px] uppercase tracking-wider"
		>
			<div class="flex flex-col gap-0.5">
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

	<!-- Single-Row 4-Column Bordered Project Strip -->
	<div class="work-grid-4">
		{#each projects as project, i (project.id)}
			<a
				href={localePath(lang, `/projects/${project.id}`)}
				aria-label={format(dict.projects.readMore, { title: project.title })}
				class="group/card work-col"
			>
				<div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					<span>0{i + 1}</span>
					<span class="transition-transform duration-200 group-hover/card:translate-x-0.5 group-hover/card:text-foreground">
						↗
					</span>
				</div>

				<div class="border-border bg-muted aspect-video w-full overflow-hidden border">
					{#if project.thumbnail}
						<BlurImage
							src={project.thumbnail.url}
							alt={`Thumbnail for ${project.title}`}
							blurDataURL={project.thumbnail.blurDataURL}
							priority={i < 4}
							class="anim grayscale group-hover/card:scale-105 group-hover/card:grayscale-0"
						/>
					{:else}
						<div class="text-muted-foreground flex h-full w-full items-center justify-center p-3 text-center text-xs font-semibold">
							{project.title}
						</div>
					{/if}
				</div>

				<div class="space-y-1.5">
					<h3 class="text-foreground line-clamp-2 text-sm font-semibold leading-snug group-hover/card:underline underline-offset-2">
						{project.title}
					</h3>
					{#if project.skills.length > 0}
						<p class="text-muted-foreground line-clamp-1 font-mono text-[10px] uppercase">
							{project.skills.slice(0, 3).join(' · ')}
						</p>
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
		padding: 16px 24px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		align-items: baseline;
		gap: 12px;
	}

	.band-h2 {
		font-size: clamp(1.1rem, 1.8vw, 1.45rem);
		font-weight: 700;
		letter-spacing: -0.02em;
		text-transform: uppercase;
		line-height: 1;
		color: hsl(var(--foreground));
	}

	.band-head-cta {
		padding: 12px 20px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		transition: background-color 0.2s var(--ease-out);
	}

	.band-head-cta:hover {
		background-color: hsl(var(--muted));
	}

	.band-cta-arrow {
		font-size: 14px;
		transition: transform 0.25s var(--ease-out);
	}

	.band-head-cta:hover .band-cta-arrow {
		transform: translateX(4px);
	}

	.work-grid-4 {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}

	.work-col {
		padding: 18px 20px 22px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
		transition: background-color 0.2s var(--ease-out);
	}

	.work-col:last-child {
		border-right: 0;
	}

	.work-col:hover {
		background-color: hsl(var(--muted) / 0.55);
	}

	@media (max-width: 1024px) {
		.work-grid-4 {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.work-col:nth-child(2n) {
			border-right: 0;
		}

		.work-col:nth-child(-n + 2) {
			border-bottom: 1px solid hsl(var(--border));
		}
	}

	@media (max-width: 640px) {
		.band-head {
			grid-template-columns: 1fr;
		}

		.band-head-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 16px 18px;
		}

		.work-grid-4 {
			grid-template-columns: 1fr;
		}

		.work-col {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 18px;
		}

		.work-col:last-child {
			border-bottom: 0;
		}
	}
</style>
