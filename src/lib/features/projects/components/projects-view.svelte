<script lang="ts">
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import FilterableList from '#lib/components/shared/filterable-list.svelte';
	import { filterLabels } from '#lib/utils/dictionary.js';
	import { format, localePath, splitAround, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, Project } from '#lib/types/index.js';

	let {
		lang,
		projects,
		dict
	}: {
		lang: Locale;
		projects: Project[];
		dict: Dictionary;
	} = $props();

	const [before, after] = $derived(splitAround(dict.projects.intro, 'count'));
	const labels = $derived(filterLabels(dict, 'project'));
	const filterItems = $derived(
		projects.map((project) => ({
			id: project.id,
			text: [
				project.title,
				...project.skills,
				project.description.replace(/<[^>]+>/g, ' ')
			].join(' '),
			tags: project.skills,
			project
		}))
	);
</script>

<div id="projects" class="w-full">
	<!-- Architectural Page Header Band -->
	<section class="section-band">
		<div class="proj-head">
			<div class="proj-head-left">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					[02 · ARCHIVE]
				</span>
				<h1 class="proj-h1">{dict.projects.title}</h1>
			</div>
			<div class="proj-head-right">
				<p class="text-muted-foreground text-sm md:text-base leading-relaxed">
					{before}<span class="text-foreground font-semibold"
						>{format(dict.projects.count, { count: projects.length })}</span
					>{after}
				</p>
			</div>
		</div>
	</section>

	<!-- Filterable 4-Column Bordered Archive Grid -->
	<section class="section-band">
		<FilterableList items={filterItems} {labels} listClassName="archive-grid-4">
			{#snippet renderItem(item, index)}
				{@const project = item.project}
				<a
					href={localePath(lang, `/projects/${project.id}`)}
					aria-label={format(dict.projects.readMore, { title: project.title })}
					class="group/card archive-col"
				>
					<div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						<span>{String(index + 1).padStart(2, '0')}</span>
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
								priority={index < 4}
								class="anim grayscale group-hover/card:scale-105 group-hover/card:grayscale-0"
							/>
						{:else}
							<div
								aria-hidden="true"
								class="text-muted-foreground flex h-full w-full items-center justify-center p-4 text-center text-xs font-semibold"
							>
								{project.title}
							</div>
						{/if}
					</div>

					<div class="space-y-1.5">
						<h2 class="text-foreground line-clamp-2 text-sm font-semibold leading-snug group-hover/card:underline underline-offset-2">
							{project.title}
						</h2>
						{#if project.skills.length > 0}
							<p class="text-muted-foreground line-clamp-1 font-mono text-[10px] uppercase">
								{project.skills.slice(0, 3).join(' · ')}
							</p>
						{/if}
					</div>
				</a>
			{/snippet}
		</FilterableList>
	</section>
</div>

<style>
	.proj-head {
		display: grid;
		grid-template-columns: 42% 58%;
	}

	.proj-head-left {
		padding: 24px 28px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.proj-h1 {
		font-size: clamp(1.85rem, 3.4vw, 2.8rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.proj-head-right {
		padding: 24px 28px;
		display: flex;
		align-items: center;
	}

	:global(.archive-grid-4) {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}

	.archive-col {
		padding: 18px 20px 22px;
		border-right: 1px solid hsl(var(--border));
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
		transition: background-color 0.2s var(--ease-out);
	}

	.archive-col:nth-child(4n) {
		border-right: 0;
	}

	.archive-col:hover {
		background-color: hsl(var(--muted) / 0.55);
	}

	@media (max-width: 1100px) {
		:global(.archive-grid-4) {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.archive-col:nth-child(4n) {
			border-right: 1px solid hsl(var(--border));
		}

		.archive-col:nth-child(2n) {
			border-right: 0;
		}
	}

	@media (max-width: 768px) {
		.proj-head {
			grid-template-columns: 1fr;
		}

		.proj-head-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 20px;
		}

		.proj-head-right {
			padding: 18px 20px;
		}
	}

	@media (max-width: 600px) {
		:global(.archive-grid-4) {
			grid-template-columns: 1fr;
		}

		.archive-col {
			border-right: 0 !important;
		}
	}
</style>
