<script lang="ts">
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import Icon from '#lib/components/ui/icon.svelte';
	import TechTag from '#lib/components/ui/tech-tag.svelte';
	import TableOfContents from '#lib/components/shared/table-of-contents.svelte';
	import { SITE_CONFIG } from '#lib/constants/site-config.js';
	import { format, localePath, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, Profile, Project, TocItem } from '#lib/types/index.js';

	let {
		lang,
		project,
		author,
		toc,
		dict
	}: {
		lang: Locale;
		project: Project;
		author: Profile;
		toc: TocItem[];
		dict: Dictionary;
	} = $props();

	const period = $derived.by(() => {
		const startYear = project.start_date ? new Date(project.start_date).getFullYear() : null;
		const endYear = project.end_date ? new Date(project.end_date).getFullYear() : null;
		if (!startYear || !endYear) return null;
		return startYear === endYear ? String(startYear) : `${startYear} — ${endYear}`;
	});
</script>

<article class="relative flex h-auto w-full grow px-4 py-14 md:px-8 lg:px-16">
	<TableOfContents items={toc} title={dict.toc} />

	<div class="mx-auto w-full max-w-2xl space-y-10 md:space-y-12 lg:space-y-16">
		<div class="flex w-full items-center justify-between">
			<a
				href={localePath(lang, '/projects')}
				aria-label={dict.projects.backLabel}
				class="anim text-muted-foreground hover:text-foreground flex items-center gap-x-2"
			>
				<Icon name="arrow-left" class="size-4" />
				<p class="text-sm font-medium">{dict.projects.back}</p>
			</a>

			{#if project.links.length > 0}
				<div class="flex items-center gap-x-4">
					{#each project.links as link (link.url)}
						<a
							href={link.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={format(dict.projects.newTab, { label: link.label })}
							class="anim text-muted-foreground hover:text-foreground flex items-center gap-x-2"
						>
							<Icon name={/github\.com/.test(link.url) ? 'code' : 'external-link'} class="size-4" />
							<p class="text-sm font-medium">{link.label}</p>
						</a>
					{/each}
				</div>
			{/if}
		</div>

		<div class="flex w-full flex-col">
			<div class="mb-4 space-y-1 sm:mb-6">
				<h1 class="text-xl font-bold sm:text-2xl">{project.title}</h1>
				{#if period}
					<p class="text-muted-foreground text-sm font-medium md:text-base">{period}</p>
				{/if}
			</div>

			{#if project.thumbnail}
				<div class="relative mb-4 aspect-video h-auto w-full overflow-hidden sm:mb-6">
					<BlurImage
						src={project.thumbnail.url}
						alt={format(dict.projects.thumbnail, { title: project.title })}
						blurDataURL={project.thumbnail.blurDataURL}
						priority
					/>
				</div>
			{/if}

			<div class="mb-6 flex items-center gap-3">
				<div class="relative">
					<img
						src={SITE_CONFIG.avatarUrl}
						alt={author.name}
						width="44"
						height="44"
						class="border-border size-11 border object-cover"
					/>
					<Icon
						name="badge-check"
						class="text-background absolute -right-1 -bottom-1 size-5 fill-green-500"
					/>
				</div>
				<div class="flex flex-col">
					<p class="text-foreground text-sm font-semibold">{author.name}</p>
					<p class="text-muted-foreground text-xs font-medium">{author.role}</p>
				</div>
			</div>

			{#if project.skills.length > 0}
				<section aria-label={dict.projects.techStack} class="mb-6">
					<h2 class="text-muted-foreground mb-2 text-xs font-medium">
						{dict.projects.techStack}
					</h2>
					<ul class="flex flex-wrap gap-2">
						{#each project.skills as skill (skill)}
							<li>
								<TechTag label={skill} />
							</li>
						{/each}
					</ul>
				</section>
			{/if}

			<div
				class="prose prose-sm prose-neutral max-w-none dark:prose-invert
					prose-headings:text-foreground prose-headings:font-semibold
					prose-p:text-muted-foreground prose-p:leading-relaxed
					prose-li:text-muted-foreground
					prose-strong:text-foreground prose-strong:font-semibold
					prose-a:text-foreground prose-a:underline prose-a:underline-offset-2
					prose-hr:border-border
					prose-code:text-foreground prose-code:bg-muted prose-code:px-1"
			>
				{@html project.description}
			</div>

			{#if project.gallery.length > 1}
				<div class="mt-8 space-y-4">
					{#each project.gallery.slice(1) as shot (shot.image.url)}
						<figure class="space-y-2">
							<div class="relative aspect-video w-full overflow-hidden">
								<BlurImage
									src={shot.image.url}
									alt={shot.caption ?? format(dict.projects.screenshot, { title: project.title })}
								/>
							</div>
							{#if shot.caption}
								<figcaption class="text-muted-foreground text-xs">{shot.caption}</figcaption>
							{/if}
						</figure>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</article>
