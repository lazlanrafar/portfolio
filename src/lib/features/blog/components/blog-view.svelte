<script lang="ts">
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import SectionWrapper from '#lib/components/ui/section-wrapper.svelte';
	import FilterableList from '#lib/components/shared/filterable-list.svelte';
	import { filterLabels } from '#lib/utils/dictionary.js';
	import { formatPostDate, localePath, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, Post } from '#lib/types/index.js';

	let {
		lang,
		posts,
		dict
	}: {
		lang: Locale;
		posts: Post[];
		dict: Dictionary;
	} = $props();

	const labels = $derived(filterLabels(dict, 'post'));
	const filterItems = $derived(
		posts.map((post) => ({
			id: post.slug,
			text: [post.title, post.description, ...post.tags].join(' '),
			tags: post.tags,
			post
		}))
	);
</script>

<SectionWrapper
	id="blog"
	class="flex flex-col items-center gap-y-16 px-4 py-14 md:gap-y-20 md:px-8 lg:gap-y-24 lg:px-16"
>
	<div class="w-full space-y-8">
		<div class="w-full space-y-4">
			<div class="flex h-8 w-full items-center">
				<h1 class="text-foreground text-sm font-bold uppercase leading-none">
					{dict.blog.title}
				</h1>
			</div>
			<p class="text-muted-foreground text-sm md:text-base">{dict.meta.blog}</p>
		</div>

		{#if posts.length === 0}
			<p class="text-muted-foreground text-sm">{dict.blog.empty}</p>
		{:else}
			<FilterableList items={filterItems} {labels} listClassName="flex flex-col gap-6">
				{#snippet renderItem(item, index)}
					{@const post = item.post}
					<a href={localePath(lang, `/blog/${post.slug}`)} class="group flex items-start gap-4">
						<div class="bg-muted relative aspect-video w-32 shrink-0 overflow-hidden sm:w-56">
							{#if post.image}
								<BlurImage
									src={post.image}
									alt={post.title}
									blurDataURL={post.imageBlur}
									priority={index === 0}
									class="transition-transform duration-500 group-hover:scale-105"
								/>
							{/if}
						</div>
						<div class="min-w-0 flex-1 space-y-1">
							<div class="flex flex-wrap gap-2">
								{#each post.tags as tag (tag)}
									<span class="bg-muted text-muted-foreground px-2 py-0.5 text-xs font-medium">
										{tag}
									</span>
								{/each}
							</div>
							<h2 class="text-foreground text-base font-semibold group-hover:underline">
								{post.title}
							</h2>
							<p class="text-muted-foreground line-clamp-2 text-sm">{post.description}</p>
							<p class="text-muted-foreground text-xs">{formatPostDate(post.date, lang)}</p>
						</div>
					</a>
				{/snippet}
			</FilterableList>
		{/if}
	</div>
</SectionWrapper>
