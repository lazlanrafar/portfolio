<script lang="ts">
	import { localePath, type Locale } from '#lib/utils/i18n.js';
	import { smoothScrollTo } from '#lib/utils/scroll-engine.js';
	import type { Dictionary, NavItem, SocialLink } from '#lib/types/index.js';

	let {
		lang,
		name,
		role,
		location,
		email,
		socials,
		nav,
		text
	}: {
		lang: Locale;
		name: string;
		role: string;
		location: string;
		email: string;
		socials: SocialLink[];
		nav: NavItem[];
		text: Dictionary['footer'];
	} = $props();

	const linkedin = $derived(socials.find((s) => s.label.toLowerCase() === 'linkedin')?.url);

	let copied = $state(false);

	function scrollToTop() {
		smoothScrollTo(0);
	}

	async function copyEmail() {
		await navigator.clipboard.writeText(email);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 2000);
	}
</script>

<footer class="site-footer">
	<div class="footer-grid">
		<!-- Col 1: La. Brand Identity + Tagline + Quick Actions -->
		<div class="f-cell f-brand">
			<div class="space-y-3">
				<div class="flex items-center gap-2.5">
					<span class="f-logo" aria-hidden="true">La.</span>
					<div>
						<p class="text-foreground text-xs font-bold uppercase tracking-wider">{name}</p>
						<p class="text-muted-foreground font-mono text-[10px] uppercase">{location}</p>
					</div>
				</div>
				<p class="text-muted-foreground text-xs leading-relaxed max-w-xs">{text.tagline}</p>
			</div>

			<div class="flex items-center gap-4 pt-3 border-t border-border font-mono text-[10px] uppercase">
				<button
					type="button"
					onclick={scrollToTop}
					aria-label={text.backToTop}
					class="anim text-muted-foreground hover:text-foreground cursor-pointer"
				>
					↑ {text.top}
				</button>
				<button
					type="button"
					onclick={copyEmail}
					aria-label={text.copyEmail}
					class="anim text-muted-foreground hover:text-foreground cursor-pointer"
				>
					@ {copied ? text.copied : text.email}
				</button>
			</div>
		</div>

		<!-- Col 2: Navigate -->
		<div class="f-cell">
			<h2 class="f-head font-mono text-[10px] uppercase tracking-widest">{text.navigate}</h2>
			<div class="flex flex-col gap-1.5 text-xs font-medium">
				{#each nav as item (item.href)}
					<a href={localePath(lang, item.href)} class="f-link">
						{item.label}
					</a>
				{/each}
			</div>
		</div>

		<!-- Col 3: Connect -->
		<div class="f-cell">
			<h2 class="f-head font-mono text-[10px] uppercase tracking-widest">{text.connect}</h2>
			<div class="flex flex-col gap-1.5 text-xs font-medium">
				{#each socials as social (social.url)}
					<a href={social.url} target="_blank" rel="noopener noreferrer" class="f-link">
						{social.label}
					</a>
				{/each}
			</div>
		</div>

		<!-- Col 4: Stay Connected -->
		<div class="f-cell">
			<h2 class="f-head font-mono text-[10px] uppercase tracking-widest">{text.stayConnected}</h2>
			<div class="flex flex-col gap-1.5 text-xs font-medium">
				<a href="mailto:{email}" class="f-link">{text.sendEmail}</a>
				{#if linkedin}
					<a href={linkedin} target="_blank" rel="noopener noreferrer" class="f-link">
						{text.messageLinkedIn}
					</a>
				{/if}
			</div>
			<p class="text-muted-foreground mt-auto pt-4 font-mono text-[10px]">{email}</p>
		</div>
	</div>

	<div class="footer-legal font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
		<span>&copy; {new Date().getFullYear()} {name} · {role}</span>
		<span class="hidden sm:inline">﹏𓊝﹏𓂁﹏</span>
		<span>{text.rights}</span>
	</div>
</footer>

<style>
	.site-footer {
		border-top: 1px solid hsl(var(--border));
		width: 100%;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 36% 20% 20% 24%;
		border-bottom: 1px solid hsl(var(--border));
	}

	.f-cell {
		padding: 20px 22px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
	}

	.f-cell:last-child {
		border-right: 0;
	}

	.f-brand {
		justify-content: space-between;
	}

	.f-logo {
		width: 28px;
		height: 28px;
		display: inline-grid;
		place-items: center;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		font-size: 12px;
		font-weight: 800;
		letter-spacing: -0.04em;
		flex-shrink: 0;
	}

	.f-head {
		color: hsl(var(--muted-foreground));
	}

	.f-link {
		color: hsl(var(--foreground) / 0.8);
		width: fit-content;
		transition: color 0.2s var(--ease-out);
	}

	.f-link:hover {
		color: hsl(var(--foreground));
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.footer-legal {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 11px 22px;
		flex-wrap: wrap;
	}

	@media (max-width: 960px) {
		.footer-grid {
			grid-template-columns: 1fr 1fr;
		}

		.f-cell:nth-child(2n) {
			border-right: 0;
		}

		.f-cell:nth-child(-n + 2) {
			border-bottom: 1px solid hsl(var(--border));
		}
	}

	@media (max-width: 640px) {
		.footer-grid {
			grid-template-columns: 1fr;
		}

		.f-cell {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 18px 16px;
		}

		.f-cell:last-child {
			border-bottom: 0;
		}

		.footer-legal {
			padding: 12px 16px;
		}
	}
</style>
