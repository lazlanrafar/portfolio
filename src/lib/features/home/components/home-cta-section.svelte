<script lang="ts">
	import Icon from '#lib/components/ui/icon.svelte';
	import SocialIcons from '#lib/components/ui/social-icons.svelte';
	import { cn } from '#lib/utils/cn.js';
	import { localePath, type Locale } from '#lib/utils/i18n.js';

	type SocialName = 'mail' | 'github' | 'linkedin' | 'instagram';

	const COLOR_VARIANT: Record<SocialName, string> = {
		mail: 'hover:bg-foreground hover:text-background',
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
		email,
		social
	}: {
		lang: Locale;
		title: string;
		tagline: string;
		ctaLabel: string;
		email: string;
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
	<div class="cta-split">
		<div class="cta-left">
			<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">[CONNECT]</span>
			<h2 class="cta-title">{title}</h2>
			<p class="text-muted-foreground max-w-md text-sm leading-relaxed">{tagline}</p>
			<div class="flex flex-wrap items-center gap-3 pt-2">
				<a
					href={localePath(lang, '/contact')}
					class="cta-btn font-mono text-[11px] uppercase tracking-wider"
				>
					<span class="roll-label">
						<span>{ctaLabel}</span>
						<span aria-hidden="true">{ctaLabel}</span>
					</span>
					<span aria-hidden="true">→</span>
				</a>
				<a
					href="mailto:{email}"
					class="font-mono text-[11px] text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
				>
					{email}
				</a>
			</div>
		</div>

		<div class="cta-right">
			{#each links as item (item.name)}
				<a
					href={item.href}
					target={item.external ? '_blank' : undefined}
					rel={item.external ? 'noopener noreferrer' : undefined}
					aria-label={item.name}
					class={cn(
						'anim social-box font-mono text-[11px] uppercase tracking-wider text-muted-foreground',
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
	</div>
</section>

<style>
	.cta-split {
		display: grid;
		grid-template-columns: 56% 44%;
	}

	.cta-left {
		padding: 32px 28px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.cta-title {
		font-size: clamp(1.6rem, 2.8vw, 2.4rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 1;
		color: hsl(var(--foreground));
	}

	.cta-btn {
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

	.cta-btn:hover {
		opacity: 0.85;
	}

	.cta-right {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
	}

	.social-box {
		min-height: 84px;
		border-right: 1px solid hsl(var(--border));
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
	}

	.social-box:nth-child(2n) {
		border-right: 0;
	}

	.social-box:nth-last-child(-n + 2) {
		border-bottom: 0;
	}

	@media (max-width: 820px) {
		.cta-split {
			grid-template-columns: 1fr;
		}

		.cta-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 24px 20px;
		}
	}
</style>
