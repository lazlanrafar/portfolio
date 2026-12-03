<script lang="ts">
	import Icon from '#lib/components/ui/icon.svelte';
	import SectionWrapper from '#lib/components/ui/section-wrapper.svelte';
	import TechIcon from '#lib/components/ui/tech-icon.svelte';
	import CtaSection from '#lib/components/shared/cta-section.svelte';
	import SkillsSection from '#lib/components/shared/skills-section.svelte';
	import BookmarkList from '#lib/features/about/components/bookmark-list.svelte';
	import WorkCard from '#lib/features/about/components/work-card.svelte';
	import type { Dictionary, Locale, Profile } from '#lib/types/index.js';

	let {
		lang,
		profile,
		dict
	}: {
		lang: Locale;
		profile: Profile;
		dict: Dictionary;
	} = $props();
</script>

<SectionWrapper
	id="about"
	class="flex flex-col items-center gap-y-16 px-4 py-14 md:gap-y-20 md:px-8 lg:gap-y-24 lg:px-16"
>
	<div class="w-full space-y-4">
		<div class="flex h-8 w-full items-center">
			<h1 class="text-foreground text-sm font-bold uppercase leading-none">
				{dict.about.title}
			</h1>
		</div>
		<div class="text-muted-foreground space-y-4 text-sm md:text-base">
			{@html profile.longBio}
		</div>
	</div>

	<SkillsSection title={dict.home.skills} categories={profile.skillCategories} />

	<div class="w-full space-y-4">
		<div class="flex h-8 w-full items-center">
			<h2 class="text-foreground text-sm font-bold uppercase leading-none">
				{dict.about.tools}
			</h2>
		</div>
		<div class="flex flex-wrap gap-2">
			{#each profile.techItems as item (item.id)}
				<span
					class="border-border text-muted-foreground flex h-6 items-center gap-2 border px-2 text-xs font-medium"
				>
					<TechIcon id={item.id} />
					{item.name}
				</span>
			{/each}
		</div>
	</div>

	<div class="w-full space-y-4">
		<div class="flex h-8 w-full items-center">
			<h2 class="text-foreground text-sm font-bold uppercase leading-none">
				{dict.about.education}
			</h2>
		</div>
		<div class="flex w-full flex-col">
			{#each profile.education as item (`${item.institution}-${item.period}`)}
				<WorkCard
					role={item.degree}
					company={item.institution}
					period={item.period}
					country={item.country}
				/>
			{/each}
		</div>
	</div>

	<div class="w-full space-y-4">
		<div class="flex h-8 w-full items-center">
			<h2 class="text-foreground text-sm font-bold uppercase leading-none">
				{dict.about.awards}
			</h2>
		</div>
		<div class="flex w-full flex-col">
			{#each profile.awards as item (`${item.title}-${item.year}`)}
				<WorkCard role={item.title} company={item.awarder} period={item.year} country="🏆" />
			{/each}
		</div>
	</div>

	<div class="w-full space-y-4">
		<div class="flex h-8 w-full items-center">
			<h2 class="text-foreground text-sm font-bold uppercase leading-none">
				{dict.about.workstation}
			</h2>
		</div>
		<ul class="flex flex-col gap-y-3">
			{#each profile.workstationItems as item (item.category)}
				<li class="flex flex-col items-start gap-y-1 text-sm sm:flex-row sm:items-center">
					<p class="text-muted-foreground w-28 shrink-0">{item.category}</p>
					<Icon name="arrow-right" class="text-foreground mx-3 hidden size-3 sm:block" />
					<p class="text-foreground font-medium">{item.items.join(', ')}</p>
				</li>
			{/each}
		</ul>
	</div>

	{#if profile.inspirationItems.length > 0}
		<div class="w-full space-y-4">
			<div class="flex h-8 w-full items-center">
				<h2 class="text-foreground text-sm font-bold uppercase leading-none">
					{dict.about.inspiration}
				</h2>
			</div>
			<ul class="flex flex-col gap-y-2">
				{#each profile.inspirationItems as item (item.category)}
					<li class="flex flex-col items-start text-sm sm:flex-row">
						<div class="mb-1 flex items-center sm:mb-0">
							<p class="text-muted-foreground w-28 shrink-0">{item.category}</p>
							<Icon name="arrow-right" class="text-foreground mx-3 hidden size-3 sm:block" />
						</div>
						<div class="flex flex-wrap items-center gap-x-0">
							{#each item.items as person, j (person.href)}
								<a
									href={person.href}
									target="_blank"
									rel="noopener noreferrer"
									class="text-foreground font-medium underline-offset-2 hover:underline"
								>
									{person.name}{#if j < item.items.length - 1}<span class="mr-1">,</span>{/if}
								</a>
							{/each}
						</div>
					</li>
				{/each}
			</ul>
		</div>
	{/if}

	{#if profile.bookmarkItems.length > 0}
		<div class="relative w-full space-y-4">
			<div class="flex h-8 w-full items-center">
				<h2 class="text-foreground text-sm font-bold uppercase leading-none">
					{dict.about.bookmarks}
				</h2>
			</div>
			<BookmarkList items={profile.bookmarkItems} labels={dict.bookmarks} />
		</div>
	{/if}

	<CtaSection {lang} title={dict.home.connect} social={profile.social} />
</SectionWrapper>
