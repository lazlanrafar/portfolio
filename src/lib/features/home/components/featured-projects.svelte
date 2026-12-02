<script lang="ts">
	import ProjectCard from '#lib/features/projects/components/project-card.svelte';
	import { format, localePath, type Locale } from '#lib/utils/i18n.js';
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
</script>

<div class="w-full space-y-4">
	<div class="flex h-8 w-full items-center justify-between gap-x-4">
		<h2 class="text-foreground text-sm font-bold uppercase leading-none">
			{dict.home.selectedWork}
		</h2>
		<a
			href={localePath(lang, '/projects')}
			aria-label={dict.home.allProjects}
			class="text-muted-foreground anim hover:text-foreground text-xs font-medium"
		>
			{dict.home.allProjects} →
		</a>
	</div>

	<div class="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
		{#each projects as project, i (project.id)}
			<ProjectCard
				{project}
				href={localePath(lang, `/projects/${project.id}`)}
				label={format(dict.projects.readMore, { title: project.title })}
				priority={i < 2}
			/>
		{/each}
	</div>
</div>
