<script lang="ts">
	import { formatPostDate, localePath, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, Post, Profile } from '#lib/types/index.js';

	let {
		lang,
		experience,
		latestPosts,
		dict
	}: {
		lang: Locale;
		experience: Profile['experience'];
		latestPosts: Post[];
		dict: Dictionary;
	} = $props();
</script>

<!-- [03] Software Engineering Experience Ledger -->
{#if experience.length > 0}
	<section class="section-band exp-band" aria-label={dict.about.experience}>
		<div class="band-head">
			<div class="band-head-left">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					[03 · {dict.about.experience}]
				</span>
				<h2 class="band-h2">{dict.about.experience}</h2>
			</div>

			<a
				href={localePath(lang, '/about')}
				class="band-action font-mono text-[10px] uppercase tracking-wider"
			>
				<span class="roll-label">
					<span>{dict.home.fullResume}</span>
					<span aria-hidden="true">{dict.home.fullResume}</span>
				</span>
				<span aria-hidden="true">→</span>
			</a>
		</div>

		<div class="exp-list">
			{#each experience as item, idx (`${item.company}-${item.period}`)}
				<article class="exp-row">
					<div class="exp-period font-mono text-[11px] text-muted-foreground">
						<span class="text-foreground/50 mr-2">0{idx + 1}</span>
						<span>{item.period}</span>
						{#if item.current}
							<span class="live-badge">
								<span class="inline-block size-1.5 bg-green-500"></span>
								ACTIVE
							</span>
						{/if}
					</div>

					<div class="exp-role">
						<h3 class="text-foreground text-sm font-semibold">
							{item.role}
						</h3>
						<p class="text-muted-foreground mt-0.5 font-mono text-[11px] uppercase tracking-wider">
							{item.company} · {item.country}
						</p>
					</div>

					<p class="exp-desc text-muted-foreground text-xs md:text-sm leading-relaxed">
						{item.description}
					</p>
				</article>
			{/each}
		</div>
	</section>
{/if}

<!-- [04] Latest Technical Writing / Engineering Notes -->
{#if latestPosts.length > 0}
	<section class="section-band notes-band" aria-label={dict.home.latestWriting}>
		<div class="band-head">
			<div class="band-head-left">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					[04 · {dict.blog.title}]
				</span>
				<h2 class="band-h2">{dict.home.latestWriting}</h2>
			</div>

			<a
				href={localePath(lang, '/blog')}
				class="band-action font-mono text-[10px] uppercase tracking-wider"
			>
				<span class="roll-label">
					<span>{dict.home.allPosts}</span>
					<span aria-hidden="true">{dict.home.allPosts}</span>
				</span>
				<span aria-hidden="true">→</span>
			</a>
		</div>

		<div class="notes-grid" style="--cols: {Math.min(3, latestPosts.length)}">
			{#each latestPosts as post, idx (post.slug)}
				<a href={localePath(lang, `/blog/${post.slug}`)} class="group note-card">
					<div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
						<span>0{idx + 1}</span>
						<time datetime={post.date}>{formatPostDate(post.date, lang)}</time>
					</div>

					<div class="space-y-2">
						<h3 class="text-foreground text-sm font-semibold leading-snug group-hover:underline underline-offset-4">
							{post.title}
						</h3>
						<p class="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
							{post.description}
						</p>
					</div>

					<div class="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-border">
						<div class="flex flex-wrap gap-1.5">
							{#each post.tags.slice(0, 2) as tag (tag)}
								<span class="border-border bg-muted/45 text-muted-foreground border px-1.5 py-0.5 font-mono text-[9px] uppercase">
									{tag}
								</span>
							{/each}
						</div>
						<span class="font-mono text-xs text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground">
							→
						</span>
					</div>
				</a>
			{/each}
		</div>
	</section>
{/if}

<style>
	.band-head {
		display: grid;
		grid-template-columns: 1fr 220px;
		border-bottom: 1px solid hsl(var(--border));
	}

	.band-head-left {
		padding: 18px 24px;
		display: flex;
		align-items: baseline;
		gap: 14px;
		flex-wrap: wrap;
	}

	.band-h2 {
		font-size: clamp(1.15rem, 2vw, 1.55rem);
		font-weight: 700;
		letter-spacing: -0.02em;
		text-transform: uppercase;
		line-height: 1;
		color: hsl(var(--foreground));
	}

	.band-action {
		border-left: 1px solid hsl(var(--border));
		padding: 0 20px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: hsl(var(--foreground));
		transition:
			background-color 0.2s var(--ease-out),
			color 0.2s var(--ease-out);
	}

	.band-action:hover {
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	.exp-row {
		padding: 18px 24px;
		border-bottom: 1px solid hsl(var(--border));
		display: grid;
		grid-template-columns: 220px 260px 1fr;
		gap: 20px;
		align-items: baseline;
		transition: background-color 0.2s var(--ease-out);
	}

	.exp-row:last-child {
		border-bottom: 0;
	}

	.exp-row:hover {
		background-color: hsl(var(--muted) / 0.35);
	}

	.exp-period {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 6px;
	}

	.live-badge {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		border: 1px solid hsl(var(--border));
		padding: 1px 6px;
		font-size: 9px;
		color: hsl(var(--foreground));
	}

	.exp-role,
	.exp-desc {
		min-width: 0;
	}

	.notes-grid {
		display: grid;
		grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr));
	}

	.note-card {
		padding: 20px 24px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
		transition: background-color 0.2s var(--ease-out);
	}

	.note-card:last-child {
		border-right: 0;
	}

	.note-card:hover {
		background-color: hsl(var(--muted) / 0.38);
	}

	@media (max-width: 1024px) {
		.exp-row {
			grid-template-columns: 180px 1fr;
			gap: 10px 20px;
		}

		.exp-desc {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 768px) {
		.band-head {
			grid-template-columns: 1fr;
		}

		.band-action {
			border-left: 0;
			border-top: 1px solid hsl(var(--border));
			padding: 13px 20px;
		}

		.exp-row {
			grid-template-columns: 1fr;
			padding: 16px 20px;
			gap: 6px;
		}

		.notes-grid {
			grid-template-columns: 1fr;
		}

		.note-card {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 18px 20px;
		}

		.note-card:last-child {
			border-bottom: 0;
		}
	}
</style>
