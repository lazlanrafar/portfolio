<script lang="ts">
	import SectionWrapper from '#lib/components/ui/section-wrapper.svelte';
	import FilterableList from '#lib/components/shared/filterable-list.svelte';
	import ProjectCard from '#lib/features/projects/components/project-card.svelte';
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

<SectionWrapper
	id="projects"
	class="flex flex-col items-center gap-y-16 px-4 py-14 md:gap-y-20 md:px-8 lg:gap-y-24 lg:px-16"
>
	<div class="w-full space-y-8">
		<div class="w-full space-y-4">
			<div class="flex h-8 w-full items-center">
				<h1 class="text-foreground text-sm font-bold uppercase leading-none">
					{dict.projects.title}
				</h1>
			</div>
			<p class="text-muted-foreground text-sm md:text-base">
				{before}<span class="text-foreground font-medium"
					>{format(dict.projects.count, { count: projects.length })}</span
				>{after}
			</p>
		</div>

		<FilterableList
			items={filterItems}
			{labels}
			listClassName="grid w-full grid-cols-1 gap-4 sm:grid-cols-2"
		>
			{#snippet renderItem(item, index)}
				<ProjectCard
					project={item.project}
					href={localePath(lang, `/projects/${item.project.id}`)}
					label={format(dict.projects.readMore, { title: item.project.title })}
					priority={index < 2}
				/>
			{/snippet}
		</FilterableList>
	</div>
</SectionWrapper>
