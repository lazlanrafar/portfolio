<script lang="ts">
	import Icon from '#lib/components/ui/icon.svelte';
	import TechIcon from '#lib/components/ui/tech-icon.svelte';
	import BookmarkList from '#lib/features/about/components/bookmark-list.svelte';
	import WorkCard from '#lib/features/about/components/work-card.svelte';
	import HomeCtaSection from '#lib/features/home/components/home-cta-section.svelte';
	import { SITE_CONFIG } from '#lib/constants/site-config.js';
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

	const hasSideExtras = $derived(
		profile.inspirationItems.length > 0 || profile.bookmarkItems.length > 0
	);
</script>

<div id="about" class="w-full">
	<!-- Band 1: Editorial Page Header + Long Bio -->
	<section class="section-band">
		<div class="split-2">
			<div class="col-pad col-border-r flex flex-col justify-between gap-6">
				<div class="space-y-2">
					<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						[01 · {dict.about.title}]
					</span>
					<h1 class="page-h1">{dict.about.title}</h1>
					<p class="text-muted-foreground font-mono text-xs uppercase tracking-wider">
						{profile.role} · {profile.location}
					</p>
				</div>

				<div class="border-border bg-muted/35 flex items-center gap-3 border p-3 w-fit">
					<img
						src={SITE_CONFIG.avatarUrl}
						alt={profile.name}
						width="44"
						height="44"
						class="border-border size-11 border object-cover"
					/>
					<div>
						<p class="text-foreground text-sm font-semibold">{profile.name}</p>
						<p class="text-muted-foreground font-mono text-[10px] uppercase">{profile.email}</p>
					</div>
				</div>
			</div>

			<div class="col-pad">
				<div class="text-muted-foreground space-y-4 text-sm leading-relaxed md:text-base">
					{@html profile.longBio}
				</div>
			</div>
		</div>
	</section>

	<!-- Band 2: Skills Matrix | Tools Stack -->
	<section class="section-band">
		<div class="split-2">
			<div class="col-border-r">
				<div class="sub-head">
					<span class="font-mono text-[10px] text-muted-foreground">[02]</span>
					<h2 class="sub-h2">{dict.home.skills}</h2>
				</div>
				<div>
					{#each profile.skillCategories as category, idx (category.name)}
						<div class="row-item">
							<div class="flex items-center gap-2">
								<span class="font-mono text-[10px] text-muted-foreground">0{idx + 1}</span>
								<span class="text-foreground font-mono text-[11px] font-semibold uppercase tracking-wider">
									{category.name}
								</span>
							</div>
							<p class="text-muted-foreground text-xs leading-relaxed">
								{category.skills.join(' · ')}
							</p>
						</div>
					{/each}
				</div>
			</div>

			<div>
				<div class="sub-head">
					<span class="font-mono text-[10px] text-muted-foreground">[03]</span>
					<h2 class="sub-h2">{dict.about.tools}</h2>
				</div>
				<div class="col-pad">
					<div class="flex flex-wrap gap-2">
						{#each profile.techItems as item (item.id)}
							<span class="border-border bg-background text-muted-foreground flex h-7 items-center gap-2 border px-2.5 text-xs font-medium">
								<TechIcon id={item.id} />
								{item.name}
							</span>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Band 3: Education | Awards & Certifications -->
	<section class="section-band">
		<div class="split-2">
			<div class="col-border-r">
				<div class="sub-head">
					<span class="font-mono text-[10px] text-muted-foreground">[04]</span>
					<h2 class="sub-h2">{dict.about.education}</h2>
				</div>
				<div class="divide-y divide-border px-6 py-2">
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

			<div>
				<div class="sub-head">
					<span class="font-mono text-[10px] text-muted-foreground">[05]</span>
					<h2 class="sub-h2">{dict.about.awards}</h2>
				</div>
				<div class="divide-y divide-border px-6 py-2">
					{#each profile.awards as item (`${item.title}-${item.year}`)}
						<WorkCard role={item.title} company={item.awarder} period={item.year} country="🏆" />
					{/each}
				</div>
			</div>
		</div>
	</section>

	<!-- Band 4: Workstation (+ Inspiration & Bookmarks if present) -->
	<section class="section-band">
		<div class={hasSideExtras ? 'split-2' : 'w-full'}>
			<div class={hasSideExtras ? 'col-border-r' : ''}>
				<div class="sub-head">
					<span class="font-mono text-[10px] text-muted-foreground">[06]</span>
					<h2 class="sub-h2">{dict.about.workstation}</h2>
				</div>
				<ul class="divide-y divide-border">
					{#each profile.workstationItems as item (item.category)}
						<li class="flex flex-col items-start gap-2 px-6 py-3.5 text-sm sm:flex-row sm:items-center">
							<p class="text-muted-foreground w-32 shrink-0 font-mono text-[11px] uppercase tracking-wider">
								{item.category}
							</p>
							<Icon name="arrow-right" class="text-muted-foreground hidden size-3 shrink-0 sm:block" />
							<p class="text-foreground font-medium">{item.items.join(', ')}</p>
						</li>
					{/each}
				</ul>
			</div>

			{#if hasSideExtras}
				<div class="divide-y divide-border">
					{#if profile.inspirationItems.length > 0}
						<div>
							<div class="sub-head">
								<span class="font-mono text-[10px] text-muted-foreground">[07]</span>
								<h2 class="sub-h2">{dict.about.inspiration}</h2>
							</div>
							<ul class="divide-y divide-border">
								{#each profile.inspirationItems as item (item.category)}
									<li class="flex flex-col items-start gap-2 px-6 py-3 text-sm sm:flex-row">
										<p class="text-muted-foreground w-28 shrink-0 font-mono text-[11px] uppercase">
											{item.category}
										</p>
										<div class="flex flex-wrap items-center">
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
						<div>
							<div class="sub-head">
								<span class="font-mono text-[10px] text-muted-foreground">[08]</span>
								<h2 class="sub-h2">{dict.about.bookmarks}</h2>
							</div>
							<div class="col-pad">
								<BookmarkList items={profile.bookmarkItems} labels={dict.bookmarks} />
							</div>
						</div>
					{/if}
				</div>
			{/if}
		</div>
	</section>

	<HomeCtaSection
		{lang}
		title={dict.home.connect}
		tagline={dict.footer.tagline}
		ctaLabel={dict.nav.contact}
		email={profile.email}
		social={profile.social}
	/>
</div>

<style>
	.split-2 {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	.col-border-r {
		border-right: 1px solid hsl(var(--border));
	}

	.col-pad {
		padding: 24px 28px;
	}

	.page-h1 {
		font-size: clamp(1.85rem, 3.4vw, 2.8rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.sub-head {
		padding: 14px 24px;
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		align-items: baseline;
		gap: 10px;
		background-color: hsl(var(--muted) / 0.3);
	}

	.sub-h2 {
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: hsl(var(--foreground));
	}

	.row-item {
		padding: 14px 24px;
		border-bottom: 1px solid hsl(var(--border));
		display: grid;
		grid-template-columns: 150px 1fr;
		gap: 12px;
		align-items: baseline;
	}

	.row-item:last-child {
		border-bottom: 0;
	}

	@media (max-width: 900px) {
		.split-2 {
			grid-template-columns: 1fr;
		}

		.col-border-r {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.col-pad {
			padding: 20px;
		}

		.row-item {
			grid-template-columns: 1fr;
			gap: 6px;
		}
	}
</style>
