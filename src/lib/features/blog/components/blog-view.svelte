<script lang="ts">
	import BlurImage from '#lib/components/ui/blur-image.svelte';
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

<div id="blog" class="w-full">
	<!-- Architectural Header Band -->
	<section class="section-band">
		<div class="blog-head">
			<div class="blog-head-left">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					[03 · WRITING]
				</span>
				<h1 class="blog-h1">{dict.blog.title}</h1>
			</div>
			<div class="blog-head-right">
				<p class="text-muted-foreground text-sm md:text-base">{dict.meta.blog}</p>
			</div>
		</div>
	</section>

	<!-- Posts List -->
	<section class="section-band">
		{#if posts.length === 0}
			<div class="p-8 text-center">
				<p class="text-muted-foreground text-sm">{dict.blog.empty}</p>
			</div>
		{:else}
			<FilterableList items={filterItems} {labels} listClassName="divide-y divide-border">
				{#snippet renderItem(item, index)}
					{@const post = item.post}
					<a href={localePath(lang, `/blog/${post.slug}`)} class="group post-row">
						<div class="post-idx font-mono text-[11px] text-muted-foreground">
							{String(index + 1).padStart(2, '0')}
						</div>

						<div class="border-border bg-muted relative aspect-video w-full overflow-hidden border sm:w-52 shrink-0">
							{#if post.image}
								<BlurImage
									src={post.image}
									alt={post.title}
									blurDataURL={post.imageBlur}
									priority={index === 0}
									class="anim grayscale group-hover:scale-105 group-hover:grayscale-0"
								/>
							{/if}
						</div>

						<div class="min-w-0 flex-1 space-y-2">
							<div class="flex flex-wrap items-center gap-2">
								<span class="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
									{formatPostDate(post.date, lang)}
								</span>
								{#each post.tags as tag (tag)}
									<span class="border-border bg-muted text-muted-foreground border px-1.5 py-0.5 font-mono text-[10px] uppercase">
										{tag}
									</span>
								{/each}
							</div>
							<h2 class="text-foreground text-base font-semibold group-hover:underline underline-offset-2 sm:text-lg">
								{post.title}
							</h2>
							<p class="text-muted-foreground line-clamp-2 text-sm">{post.description}</p>
						</div>

						<span class="hidden font-mono text-xs text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground sm:block">
							READ →
						</span>
					</a>
				{/snippet}
			</FilterableList>
		{/if}
	</section>
</div>

<style>
	.blog-head {
		display: grid;
		grid-template-columns: 42% 58%;
	}

	.blog-head-left {
		padding: 24px 28px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.blog-h1 {
		font-size: clamp(1.85rem, 3.4vw, 2.8rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.blog-head-right {
		padding: 24px 28px;
		display: flex;
		align-items: center;
	}

	.post-row {
		display: flex;
		align-items: center;
		gap: 20px;
		padding: 20px 28px;
		transition: background-color 0.2s var(--ease-out);
	}

	.post-row:hover {
		background-color: hsl(var(--muted) / 0.5);
	}

	.post-idx {
		width: 28px;
		flex-shrink: 0;
	}

	@media (max-width: 768px) {
		.blog-head {
			grid-template-columns: 1fr;
		}

		.blog-head-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 20px;
		}

		.blog-head-right {
			padding: 18px 20px;
		}

		.post-row {
			flex-direction: column;
			align-items: flex-start;
			padding: 18px 20px;
			gap: 12px;
		}

		.post-idx {
			display: none;
		}
	}
</style>
