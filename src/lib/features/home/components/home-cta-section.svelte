<script lang="ts">
	import Icon from '#lib/components/ui/icon.svelte';
	import SocialIcons from '#lib/components/ui/social-icons.svelte';
	import { cn } from '#lib/utils/cn.js';
	import { localePath, type Locale } from '#lib/utils/i18n.js';

	type SocialName = 'mail' | 'github' | 'linkedin' | 'instagram';

	const COLOR_VARIANT: Record<SocialName, string> = {
		mail: 'hover:bg-primary hover:text-primary-foreground',
		github: 'hover:bg-[#000000] hover:text-white dark:hover:bg-white dark:hover:text-black',
		linkedin: 'hover:bg-[#0077B5] hover:text-white',
		instagram: 'hover:bg-[#E1306C] hover:text-white'
	};

	const NETWORKS: Exclude<SocialName, 'mail'>[] = ['github', 'linkedin', 'instagram'];

	let {
		lang,
		title,
		tagline,
		ctaLabel,
		social
	}: {
		lang: Locale;
		title: string;
		tagline: string;
		ctaLabel: string;
		social: Record<string, string | undefined>;
	} = $props();

	const links = $derived([
		{ name: 'mail' as SocialName, href: localePath(lang, '/contact'), external: false },
		...NETWORKS.flatMap((name) => {
			const href = social[name];
			return href ? [{ name: name as SocialName, href, external: true }] : [];
		})
	]);
</script>

<section class="section-band cta-band" aria-label={title}>
	<!-- ASTHA Coordinate Grid Overlay -->
	<div class="cta-grid">
		<div class="cta-cell cta-cell--side">
			<span class="coord coord--bl font-mono text-[10px]">[0,246]</span>
		</div>

		<div class="cta-cell cta-cell--center">
			<span class="coord coord--tl font-mono text-[10px]">[831,0]</span>
			<h2 class="cta-title">{title}</h2>
			<p class="text-muted-foreground max-w-md text-center text-sm md:text-base">{tagline}</p>
			<a
				href={localePath(lang, '/contact')}
				class="btn-draft font-mono text-xs uppercase tracking-wider"
			>
				<span class="btn-draft-label">
					<span class="roll-label">
						<span>{ctaLabel}</span>
						<span aria-hidden="true">{ctaLabel}</span>
					</span>
				</span>
				<span class="btn-draft-arrow" aria-hidden="true">→</span>
			</a>
		</div>

		<div class="cta-cell cta-cell--side">
			<span class="coord coord--tl font-mono text-[10px]">[2303,0]</span>
		</div>
	</div>

	<!-- Bottom 4-Column Bordered Social Strip -->
	<div class="social-strip">
		{#each links as item (item.name)}
			<a
				href={item.href}
				target={item.external ? '_blank' : undefined}
				rel={item.external ? 'noopener noreferrer' : undefined}
				aria-label={item.name}
				class={cn(
					'anim group social-tile font-mono text-[11px] uppercase tracking-wider text-muted-foreground',
					COLOR_VARIANT[item.name]
				)}
			>
				{#if item.name === 'mail'}
					<Icon name="mail" class="size-4" />
				{:else}
					<SocialIcons network={item.name} class="size-4" />
				{/if}
				<span>{item.name}</span>
			</a>
		{/each}
	</div>
</section>

<style>
	.cta-grid {
		display: grid;
		grid-template-columns: 20% 60% 20%;
		border-bottom: 1px solid hsl(var(--border));
	}

	.cta-cell {
		position: relative;
		border-right: 1px dashed hsl(var(--border));
	}

	.cta-cell:last-child {
		border-right: 0;
	}

	.cta-cell--center {
		padding: 64px 32px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;
	}

	.cta-title {
		font-size: clamp(2rem, 4vw, 3.2rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 1;
		text-align: center;
		color: hsl(var(--foreground));
	}

	.coord {
		position: absolute;
		color: hsl(var(--muted-foreground));
		user-select: none;
	}

	.coord--tl {
		top: 10px;
		left: 12px;
	}

	.coord--bl {
		bottom: 10px;
		left: 12px;
	}

	.btn-draft {
		display: inline-flex;
		align-items: stretch;
		border: 1px solid hsl(var(--primary));
		background-color: hsl(var(--primary));
		color: hsl(var(--primary-foreground));
		font-weight: 600;
		transition:
			background-color 0.2s var(--ease-out),
			border-color 0.2s var(--ease-out);
	}

	.btn-draft:hover {
		background-color: hsl(var(--foreground));
		border-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	.btn-draft-label {
		padding: 12px 20px;
		display: flex;
		align-items: center;
	}

	.btn-draft-arrow {
		padding: 12px 16px;
		border-left: 1px solid hsl(var(--primary-foreground) / 0.25);
		display: flex;
		align-items: center;
	}

	.social-strip {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
	}

	.social-tile {
		height: 56px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
	}

	.social-tile:last-child {
		border-right: 0;
	}

	@media (max-width: 768px) {
		.cta-grid {
			grid-template-columns: 1fr;
		}

		.cta-cell--side {
			display: none;
		}

		.cta-cell--center {
			padding: 44px 20px;
			border-right: 0;
		}

		.social-strip {
			grid-template-columns: repeat(2, 1fr);
		}

		.social-tile:nth-child(2n) {
			border-right: 0;
		}

		.social-tile:nth-child(-n + 2) {
			border-bottom: 1px solid hsl(var(--border));
		}
	}
</style>
