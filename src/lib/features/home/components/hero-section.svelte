<script lang="ts">
	import Icon from '#lib/components/ui/icon.svelte';
	import { SITE_CONFIG } from '#lib/constants/site-config.js';
	import { localePath, splitAround, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, Profile } from '#lib/types/index.js';

	let {
		lang,
		profile,
		dict,
		totalProjects
	}: {
		lang: Locale;
		profile: Profile;
		dict: Dictionary;
		totalProjects: number;
	} = $props();

	const [before, after] = $derived(splitAround(dict.home.intro, 'location'));
</script>

<section class="section-band hero-band" aria-label={profile.name}>
	<div class="hero-grid">
		<!-- Left Editorial Identity Column (64%) -->
		<div class="hero-main">
			<div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				<span>[00 · PORTFOLIO · {profile.location}]</span>
				<span class="flex items-center gap-1.5 text-foreground">
					<span class="inline-block size-1.5 bg-green-500"></span>
					AVAILABLE FOR PROJECTS
				</span>
			</div>

			<div class="space-y-4 py-6 lg:py-10">
				<div class="space-y-2">
					<p class="font-mono text-xs uppercase tracking-widest text-muted-foreground">
						{profile.role}
					</p>
					<h1 class="hero-title">
						{profile.name}
					</h1>
				</div>

				<p class="text-muted-foreground max-w-2xl text-sm leading-relaxed md:text-base">
					{before}<span class="text-foreground font-semibold">{profile.location}</span>{after}
					{profile.bio}
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-3 pt-2">
				<a
					href={localePath(lang, '/contact')}
					class="btn-solid font-mono text-[11px] uppercase tracking-wider"
				>
					<span class="roll-label">
						<span>{dict.nav.contact}</span>
						<span aria-hidden="true">{dict.nav.contact}</span>
					</span>
					<span aria-hidden="true">→</span>
				</a>

				<a
					href={localePath(lang, '/projects')}
					class="btn-outline font-mono text-[11px] uppercase tracking-wider"
				>
					<span class="roll-label">
						<span>{dict.home.allProjects}</span>
						<span aria-hidden="true">{dict.home.allProjects}</span>
					</span>
					<span aria-hidden="true">→</span>
				</a>
			</div>
		</div>

		<!-- Right Engineer Dossier Column (36%) -->
		<aside class="hero-dossier" aria-label="Engineer profile summary">
			<!-- Row 1: Avatar + La. identity -->
			<div class="dossier-profile">
				<div class="relative shrink-0">
					<img
						src={`${SITE_CONFIG.avatarUrl}?size=128`}
						alt={profile.name}
						width="52"
						height="52"
						decoding="async"
						class="border-border size-13 border object-cover"
					/>
					<Icon
						name="badge-check"
						class="text-background absolute -right-1 -bottom-1 size-4.5 fill-[#1db7f9]"
					/>
				</div>
				<div class="min-w-0 flex-1">
					<p class="text-foreground truncate text-sm font-semibold">{profile.name}</p>
					<p class="text-muted-foreground truncate text-xs">{profile.role}</p>
					<p class="text-muted-foreground mt-0.5 font-mono text-[10px] uppercase">
						{profile.location}
					</p>
				</div>
				<span class="dossier-logo" aria-hidden="true">La.</span>
			</div>

			<!-- Row 2: 2x2 Telemetry Grid -->
			<div class="dossier-metrics">
				<div class="metric-cell">
					<span class="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
						{dict.projects.title}
					</span>
					<span class="text-foreground text-xl font-bold tracking-tight">{totalProjects}</span>
				</div>
				<div class="metric-cell">
					<span class="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
						{dict.home.skills}
					</span>
					<span class="text-foreground text-xl font-bold tracking-tight">
						{profile.skillCategories.length}
					</span>
				</div>
				<div class="metric-cell">
					<span class="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
						{dict.about.tools}
					</span>
					<span class="text-foreground text-xl font-bold tracking-tight">
						{profile.techItems.length}
					</span>
				</div>
				<div class="metric-cell">
					<span class="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
						{dict.nav.language}
					</span>
					<span class="text-foreground font-mono text-sm font-bold tracking-wider">
						EN · ID · JA
					</span>
				</div>
			</div>

			<!-- Row 3: Quick Channel Links -->
			<div class="dossier-links">
				{#each profile.socials as social (social.url)}
					<a
						href={social.url}
						target="_blank"
						rel="noopener noreferrer"
						class="dossier-link font-mono text-[10px] uppercase tracking-wider"
					>
						<span>{social.label}</span>
						<span aria-hidden="true">↗</span>
					</a>
				{/each}
			</div>
		</aside>
	</div>
</section>

<style>
	.hero-grid {
		display: grid;
		grid-template-columns: 64% 36%;
	}

	.hero-main {
		padding: 24px 28px 28px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-width: 0;
	}

	.hero-title {
		font-size: clamp(2.1rem, 4.2vw, 3.8rem);
		font-weight: 700;
		line-height: 0.96;
		letter-spacing: -0.035em;
		text-transform: uppercase;
		color: hsl(var(--foreground));
	}

	.btn-solid {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		padding: 10px 18px;
		background-color: hsl(var(--primary));
		color: hsl(var(--primary-foreground));
		border: 1px solid hsl(var(--primary));
		font-weight: 600;
		transition: opacity 0.2s var(--ease-out);
	}

	.btn-solid:hover {
		opacity: 0.86;
	}

	.btn-outline {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		padding: 10px 18px;
		background-color: transparent;
		color: hsl(var(--foreground));
		border: 1px solid hsl(var(--border));
		font-weight: 600;
		transition:
			background-color 0.2s var(--ease-out),
			border-color 0.2s var(--ease-out);
	}

	.btn-outline:hover {
		background-color: hsl(var(--muted));
		border-color: hsl(var(--foreground));
	}

	.hero-dossier {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		background-color: hsl(var(--muted) / 0.35);
	}

	.dossier-profile {
		padding: 20px 22px;
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.dossier-logo {
		width: 30px;
		height: 30px;
		display: inline-grid;
		place-items: center;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		font-size: 12px;
		font-weight: 800;
		letter-spacing: -0.04em;
		flex-shrink: 0;
	}

	.dossier-metrics {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		flex: 1;
	}

	.metric-cell {
		padding: 16px 22px;
		border-right: 1px solid hsl(var(--border));
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 6px;
	}

	.metric-cell:nth-child(2n) {
		border-right: 0;
	}

	.dossier-links {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
	}

	.dossier-link {
		padding: 12px 14px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: hsl(var(--muted-foreground));
		transition:
			background-color 0.2s var(--ease-out),
			color 0.2s var(--ease-out);
	}

	.dossier-link:last-child {
		border-right: 0;
	}

	.dossier-link:hover {
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	@media (max-width: 960px) {
		.hero-grid {
			grid-template-columns: 1fr;
		}

		.hero-main {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 20px;
		}
	}

	@media (max-width: 480px) {
		.metric-cell {
			padding: 14px 16px;
		}

		.dossier-links {
			grid-template-columns: 1fr;
		}

		.dossier-link {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.dossier-link:last-child {
			border-bottom: 0;
		}
	}
</style>
