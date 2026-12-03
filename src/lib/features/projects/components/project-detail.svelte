<script lang="ts">
	import { onMount } from 'svelte';
	import BlurImage from '#lib/components/ui/blur-image.svelte';
	import Icon from '#lib/components/ui/icon.svelte';
	import TechTag from '#lib/components/ui/tech-tag.svelte';
	import { SITE_CONFIG } from '#lib/constants/site-config.js';
	import { cn } from '#lib/utils/cn.js';
	import { format, localePath, type Locale } from '#lib/utils/i18n.js';
	import { smoothScrollTo } from '#lib/utils/scroll-engine.js';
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

	let activeId = $state<string | null>(null);

	const period = $derived.by(() => {
		const startYear = project.start_date ? new Date(project.start_date).getFullYear() : null;
		const endYear = project.end_date ? new Date(project.end_date).getFullYear() : null;
		if (!startYear || !endYear) return null;
		return startYear === endYear ? String(startYear) : `${startYear} — ${endYear}`;
	});

	onMount(() => {
		if (toc.length === 0) return;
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

<article class="w-full">
	<!-- Top Utility Bar -->
	<div class="detail-bar">
		<a
			href={localePath(lang, '/projects')}
			aria-label={dict.projects.backLabel}
			class="detail-bar-link font-mono text-[11px] uppercase tracking-wider"
		>
			<Icon name="arrow-left" class="size-3.5" />
			<span>{dict.projects.back}</span>
		</a>

		{#if project.links.length > 0}
			<div class="flex items-stretch">
				{#each project.links as link (link.url)}
					<a
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={format(dict.projects.newTab, { label: link.label })}
						class="detail-bar-ext font-mono text-[11px] uppercase tracking-wider"
					>
						<Icon name={/github\.com/.test(link.url) ? 'code' : 'external-link'} class="size-3.5" />
						<span>{link.label}</span>
					</a>
				{/each}
			</div>
		{/if}
	</div>

	<!-- 2-Column Architectural Detail Sheet -->
	<div class="detail-grid">
		<!-- Left Sticky Dossier & TOC Rail -->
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

				{#if period}
					<div class="p-5 space-y-1">
						<span class="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
							TIMELINE
						</span>
						<p class="text-foreground font-mono text-xs font-medium">{period}</p>
					</div>
				{/if}

				{#if project.skills.length > 0}
					<section aria-label={dict.projects.techStack} class="p-5 space-y-2.5">
						<h2 class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
							{dict.projects.techStack}
						</h2>
						<ul class="flex flex-wrap gap-1.5">
							{#each project.skills as skill (skill)}
								<li>
									<TechTag label={skill} />
								</li>
							{/each}
						</ul>
					</section>
				{/if}

				{#if toc.length > 0}
					<div class="hidden p-5 space-y-2.5 lg:block">
						<h3 class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
							{dict.toc}
						</h3>
						<nav>
							<ul class="space-y-1.5">
								{#each toc as item (item.id)}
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
											{item.text}
										</button>
									</li>
								{/each}
							</ul>
						</nav>
					</div>
				{/if}
			</div>
		</aside>

		<!-- Right Main Case Study Column -->
		<div class="detail-body">
			<div class="mx-auto w-full max-w-3xl space-y-8">
				<header class="space-y-2">
					{#if period}
						<p class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
							CASE STUDY · {period}
						</p>
					{/if}
					<h1 class="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
						{project.title}
					</h1>
				</header>

				{#if project.thumbnail}
					<div class="border-border relative aspect-video w-full overflow-hidden border">
						<BlurImage
							src={project.thumbnail.url}
							alt={format(dict.projects.thumbnail, { title: project.title })}
							blurDataURL={project.thumbnail.blurDataURL}
							priority
						/>
					</div>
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
					<div class="space-y-6 pt-4 border-t border-border">
						{#each project.gallery.slice(1) as shot (shot.image.url)}
							<figure class="space-y-2">
								<div class="border-border relative aspect-video w-full overflow-hidden border">
									<BlurImage
										src={shot.image.url}
										alt={shot.caption ?? format(dict.projects.screenshot, { title: project.title })}
									/>
								</div>
								{#if shot.caption}
									<figcaption class="text-muted-foreground font-mono text-[11px]">
										{shot.caption}
									</figcaption>
								{/if}
							</figure>
						{/each}
					</div>
				{/if}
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
