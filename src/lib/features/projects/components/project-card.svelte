<script lang="ts">
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import { cn } from '#lib/utils/cn.js';
	import type { Project } from '#lib/types/index.js';

	let {
		project,
		href,
		label,
		class: className = '',
		priority = false
	}: {
		project: Project;
		href: string;
		label: string;
		class?: string;
		priority?: boolean;
	} = $props();
</script>

<a {href} aria-label={label} class={cn('group/card w-full space-y-1.5', className)}>
	<div class="bg-muted aspect-video w-full overflow-hidden">
		{#if project.thumbnail}
			<BlurImage
				src={project.thumbnail.url}
				alt={`Thumbnail for ${project.title}`}
				blurDataURL={project.thumbnail.blurDataURL}
				{priority}
				class="anim grayscale group-hover/card:scale-105 group-hover/card:grayscale-0"
			/>
		{:else}
			<div
				aria-hidden="true"
				class="text-muted-foreground flex aspect-video w-full items-center justify-center p-4 text-center text-sm font-semibold"
			>
				{project.title}
			</div>
		{/if}
	</div>
	<div class="space-y-0.5 px-0.5">
		<h3 class="text-foreground line-clamp-1 text-sm font-semibold">{project.title}</h3>
		{#if project.skills.length > 0}
			<p class="text-muted-foreground text-xs">{project.skills.join(' · ')}</p>
		{/if}
	</div>
</a>
