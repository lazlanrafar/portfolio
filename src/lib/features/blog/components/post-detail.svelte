<script lang="ts">
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import Icon from '#lib/components/ui/icon.svelte';
	import TableOfContents from '#lib/components/shared/table-of-contents.svelte';
	import { SITE_CONFIG } from '#lib/constants/site-config.js';
	import { format, formatPostDate, localePath, type Locale } from '#lib/utils/i18n.js';
	import { pageUrl } from '#lib/utils/seo.js';
	import type { Dictionary, Post, Profile } from '#lib/types/index.js';

	let {
		lang,
		post,
		author,
		dict
	}: {
		lang: Locale;
		post: Post;
		author: Profile;
		dict: Dictionary;
	} = $props();

	const shareUrl = $derived.by(() => {
		const url = pageUrl(lang, `/blog/${post.slug}`);
		return `https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`;
	});
</script>

<article class="relative flex h-auto w-full grow px-4 py-14 md:px-8 lg:px-16">
	<TableOfContents items={post.toc} title={dict.toc} />

	<div class="mx-auto w-full max-w-2xl space-y-10 md:space-y-12 lg:space-y-16">
		<div class="flex w-full items-center justify-between">
			<a
				href={localePath(lang, '/blog')}
				aria-label={dict.blog.backLabel}
				class="text-muted-foreground hover:text-foreground anim flex items-center gap-x-2"
			>
				<Icon name="arrow-left" class="size-4" />
				<p class="text-sm font-medium">{dict.blog.back}</p>
			</a>
			<a
				href={shareUrl}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={format(dict.blog.share, { title: post.title })}
				class="text-muted-foreground hover:text-foreground anim flex size-9 items-center justify-center"
			>
				<Icon name="share-2" class="size-4" />
			</a>
		</div>

		<div class="flex w-full flex-col">
			<div class="mb-4 space-y-1 sm:mb-6">
				<h1 class="text-xl font-bold sm:text-2xl">{post.title}</h1>
				<p class="text-muted-foreground text-sm font-medium md:text-base">
					{formatPostDate(post.date, lang)}
				</p>
			</div>

			{#if post.image}
				<div class="relative mb-4 aspect-video h-auto w-full overflow-hidden sm:mb-6">
					<BlurImage
						src={post.image}
						alt={format(dict.blog.cover, { title: post.title })}
						blurDataURL={post.imageBlur}
						priority
					/>
				</div>
			{/if}

			<div class="mb-4 flex items-center gap-3">
				<div class="relative">
					<div class="size-11 overflow-hidden">
						<img
							src={SITE_CONFIG.avatarUrl}
							alt={author.name}
							width="44"
							height="44"
							class="size-11 object-cover"
						/>
					</div>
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

			<div class="mdx">
				{@html post.html}
			</div>
		</div>
	</div>
</article>
