<script lang="ts">
	import { onMount } from 'svelte';
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import Icon from '#lib/components/ui/icon.svelte';
	import { SITE_CONFIG } from '#lib/constants/site-config.js';
	import { cn } from '#lib/utils/cn.js';
	import { format, formatPostDate, localePath, type Locale } from '#lib/utils/i18n.js';
	import { pageUrl } from '#lib/utils/seo.js';
	import { smoothScrollTo } from '#lib/utils/scroll-engine.js';
	import type { Dictionary, Post, PostTocItem, Profile } from '#lib/types/index.js';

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

	let activeId = $state<string | null>(null);

	const shareUrl = $derived.by(() => {
		const url = pageUrl(lang, `/blog/${post.slug}`);
		return `https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`;
	});

	onMount(() => {
		if (post.toc.length === 0) return;
		const onScroll = () => {
			const headings = Array.from(
				document.querySelectorAll<HTMLElement>('article h2[id], article h3[id], article h4[id]')
			);
			const scrollY = window.scrollY + window.innerHeight / 3;
			let current: string | null = null;
			for (const el of headings) {
				if (el.offsetTop <= scrollY) current = el.id;
				else break;
			}
			activeId = current;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	});

	function scrollTo(id: string) {
		const el = document.getElementById(id);
		if (!el) return;
		smoothScrollTo(el, { offset: -80 });
	}
</script>

{#snippet tocTree(nodes: PostTocItem[])}
	{#each nodes as item (item.id)}
		<li>
			<button
				type="button"
				onclick={() => scrollTo(item.id)}
				class={cn(
					'hover:text-foreground block w-full cursor-pointer text-left text-xs leading-snug font-medium break-words transition-colors',
					item.depth === 3 && 'pl-3',
					item.depth === 4 && 'pl-5',
					activeId === item.id ? 'text-foreground font-semibold' : 'text-muted-foreground'
				)}
			>
				{item.value}
			</button>
			{#if item.children && item.children.length > 0}
				<ul class="mt-1.5 space-y-1.5">
					{@render tocTree(item.children)}
				</ul>
			{/if}
		</li>
	{/each}
{/snippet}

<article class="w-full">
	<!-- Top Utility Bar -->
	<div class="detail-bar">
		<a
			href={localePath(lang, '/blog')}
			aria-label={dict.blog.backLabel}
			class="detail-bar-link font-mono text-[11px] uppercase tracking-wider"
		>
			<Icon name="arrow-left" class="size-3.5" />
			<span>{dict.blog.back}</span>
		</a>
		<a
			href={shareUrl}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={format(dict.blog.share, { title: post.title })}
			class="detail-bar-ext font-mono text-[11px] uppercase tracking-wider"
		>
			<Icon name="share-2" class="size-3.5" />
			<span>SHARE</span>
		</a>
	</div>

	<!-- 2-Column Architectural Article Layout -->
	<div class="detail-grid">
		<!-- Left Sticky Author + Metadata + TOC Rail -->
		<aside class="detail-rail">
			<div class="detail-rail-sticky divide-y divide-border" data-lenis-prevent>
				<div class="p-5 flex items-center gap-3">
					<div class="relative shrink-0">
						<img
							src={`${SITE_CONFIG.avatarUrl}?size=128`}
							alt={author.name}
							width="40"
							height="40"
							decoding="async"
							class="border-border size-10 border object-cover"
						/>
						<Icon
							name="badge-check"
							class="text-background absolute -right-1 -bottom-1 size-4 fill-[#1db7f9]"
						/>
					</div>
					<div class="min-w-0">
						<p class="text-foreground truncate text-xs font-semibold">{author.name}</p>
						<p class="text-muted-foreground truncate text-[11px]">{author.role}</p>
					</div>
				</div>

				<div class="p-5 space-y-1">
					<span class="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						PUBLISHED
					</span>
					<p class="text-foreground font-mono text-xs">{formatPostDate(post.date, lang)}</p>
				</div>

				{#if post.tags.length > 0}
					<div class="p-5 space-y-2">
						<span class="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
							TAGS
						</span>
						<div class="flex flex-wrap gap-1.5">
							{#each post.tags as tag (tag)}
								<span class="border-border bg-muted text-muted-foreground border px-2 py-0.5 font-mono text-[10px] uppercase">
									{tag}
								</span>
							{/each}
						</div>
					</div>
				{/if}

				{#if post.toc.length > 0}
					<div class="hidden p-5 space-y-2.5 lg:block">
						<h3 class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
							{dict.toc}
						</h3>
						<nav>
							<ul class="space-y-2">
								{@render tocTree(post.toc)}
							</ul>
						</nav>
					</div>
				{/if}
			</div>
		</aside>

		<!-- Right Main Article Body -->
		<div class="detail-body">
			<div class="mx-auto w-full max-w-3xl space-y-6">
				<header class="space-y-2">
					<p class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						{formatPostDate(post.date, lang)}
					</p>
					<h1 class="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
						{post.title}
					</h1>
				</header>

				{#if post.image}
					<div class="border-border relative aspect-video w-full overflow-hidden border">
						<BlurImage
							src={post.image}
							alt={format(dict.blog.cover, { title: post.title })}
							blurDataURL={post.imageBlur}
							priority
						/>
					</div>
				{/if}

				<div class="mdx">
					{@html post.html}
				</div>
			</div>
		</div>
	</div>
</article>

<style>
	.detail-bar {
		display: flex;
		align-items: stretch;
		justify-content: space-between;
		border-bottom: 1px solid hsl(var(--border));
		min-height: 44px;
	}

	.detail-bar-link {
		padding: 0 20px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		border-right: 1px solid hsl(var(--border));
		color: hsl(var(--muted-foreground));
		transition:
			background-color 0.2s var(--ease-out),
			color 0.2s var(--ease-out);
	}

	.detail-bar-link:hover {
		background-color: hsl(var(--muted));
		color: hsl(var(--foreground));
	}

	.detail-bar-ext {
		padding: 0 18px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		border-left: 1px solid hsl(var(--border));
		color: hsl(var(--foreground));
		transition:
			background-color 0.2s var(--ease-out),
			color 0.2s var(--ease-out);
	}

	.detail-bar-ext:hover {
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	.detail-grid {
		display: grid;
		grid-template-columns: 270px 1fr;
	}

	.detail-rail {
		border-right: 1px solid hsl(var(--border));
		background-color: hsl(var(--muted) / 0.25);
	}

	.detail-rail-sticky {
		position: sticky;
		top: calc(var(--gutter) + var(--nav-h));
		max-height: calc(100svh - var(--gutter) * 2 - var(--nav-h));
		overflow-y: auto;
	}

	.detail-body {
		padding: 32px 36px 56px;
		min-width: 0;
	}

	@media (max-width: 1024px) {
		.detail-grid {
			grid-template-columns: 1fr;
		}

		.detail-rail {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.detail-rail-sticky {
			position: static;
			max-height: none;
			overflow-y: visible;
		}

		.detail-body {
			padding: 24px 20px 44px;
		}
	}
</style>
