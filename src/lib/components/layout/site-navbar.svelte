<script lang="ts">
	import { page } from '$app/state';
	import { fly } from 'svelte/transition';
	import Icon from '#lib/components/ui/icon.svelte';
	import { useTheme } from '#lib/context/theme.svelte.js';
	import { cn } from '#lib/utils/cn.js';
	import {
		LOCALES,
		LOCALE_COOKIE,
		LOCALE_NAMES,
		localePath,
		splitLocale,
		type Locale
	} from '#lib/utils/i18n.js';
	import type { NavItem } from '#lib/types/index.js';

	let {
		brandName,
		nav,
		themeLabel,
		languageLabel
	}: {
		brandName: string;
		nav: NavItem[];
		themeLabel: string;
		languageLabel: string;
	} = $props();

	const theme = useTheme();
	const routeInfo = $derived(splitLocale(page.url.pathname));
	const lang = $derived(routeInfo.lang);
	const currentPath = $derived(routeInfo.path);

	const mainNav = $derived(nav.filter((item) => item.href !== '/contact'));
	const contactNav = $derived(nav.find((item) => item.href === '/contact'));
	const isDetailPage = $derived(/^\/(projects|blog)\/[^/]+/.test(currentPath));

	let langOpen = $state(false);
	let mobileOpen = $state(false);
	let hidden = $state(false);

	$effect(() => {
		void currentPath;
		hidden = false;
		langOpen = false;
		mobileOpen = false;
	});

	$effect(() => {
		if (isDetailPage) {
			hidden = false;
			return;
		}
		let lastY = window.scrollY;
		const onScroll = () => {
			const y = window.scrollY;
			const delta = y - lastY;
			if (langOpen || mobileOpen || y < 64) {
				hidden = false;
			} else if (delta > 6 && y > 96) {
				hidden = true;
			} else if (delta < -6) {
				hidden = false;
			}
			lastY = y;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function rememberLocale(nextLang: Locale) {
		document.cookie = `${LOCALE_COOKIE}=${nextLang}; path=/; max-age=31536000; samesite=lax`;
		langOpen = false;
		mobileOpen = false;
	}

	function handleWindowClick(event: MouseEvent) {
		const target = event.target as HTMLElement | null;
		if (!target?.closest('.site-header')) {
			langOpen = false;
			mobileOpen = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			langOpen = false;
			mobileOpen = false;
		}
	}

	function isLinkActive(href: string): boolean {
		if (href === '/') return currentPath === '/';
		return currentPath === href || currentPath.startsWith(`${href}/`);
	}
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeydown} />

<header class="site-header" class:is-hidden={hidden}>
	<div class="header-bar">
		<!-- Left Brand Cell -->
		<a
			href={localePath(lang, '/')}
			class="brand-cell"
			aria-label="{brandName} Home"
		>
			<span class="brand-mark" aria-hidden="true">La.</span>
			<span class="brand-word">{brandName}</span>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="#1db7f9"
				stroke="hsl(var(--background))"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				class="size-4 shrink-0"
				aria-label="Verified"
			>
				<path
					d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
				/>
				<path d="m9 12 2 2 4-4" />
			</svg>
		</a>

		<!-- Desktop ASTHA Grid Cells -->
		<nav class="desk-nav" aria-label="Primary navigation">
			{#each mainNav as item (item.href)}
				{@const active = isLinkActive(item.href)}
				<div class="nav-cell" class:is-current={active}>
					<a href={localePath(lang, item.href)} class="nav-trigger font-mono text-[11px] uppercase tracking-wider">
						<span class="roll-label">
							<span>{item.label}</span>
							<span aria-hidden="true">{item.label}</span>
						</span>
						{#if active}
							<span class="active-dot" aria-hidden="true"></span>
						{/if}
					</a>
				</div>
			{/each}

			<!-- Theme Cell -->
			<div class="nav-cell nav-cell--util">
				<button
					type="button"
					onclick={() => theme.toggle()}
					aria-label={themeLabel}
					title={themeLabel}
					class="nav-trigger nav-trigger--center"
				>
					{#if theme.mounted}
						{#if theme.current === 'dark'}
							<Icon name="moon" class="size-4 text-indigo-400" />
						{:else}
							<Icon name="sun" class="size-4 text-amber-500" />
						{/if}
					{:else}
						<Icon name="sun" class="size-4 opacity-0" />
					{/if}
				</button>
			</div>

			<!-- Language Dropdown Cell -->
			<div class="nav-cell nav-cell--util nav-cell--dropdown" class:is-open={langOpen}>
				<button
					type="button"
					onclick={() => (langOpen = !langOpen)}
					aria-label={languageLabel}
					aria-haspopup="menu"
					aria-expanded={langOpen}
					class="nav-trigger font-mono text-[11px] uppercase tracking-wider"
				>
					{#if langOpen}
						<span class="active-sq" aria-hidden="true"></span>
					{/if}
					<span class="roll-label" class:is-dim={langOpen}>
						<span>{lang}</span>
						<span aria-hidden="true">{lang}</span>
					</span>
					<span class="corner-mark" aria-hidden="true">⌟</span>
				</button>

				{#if langOpen}
					<div
						role="menu"
						aria-label={languageLabel}
						transition:fly={{ y: -6, duration: 150 }}
						class="dropdown-panel"
					>
						{#each LOCALES as loc (loc)}
							<a
								role="menuitem"
								href={localePath(loc, currentPath)}
								hreflang={loc}
								lang={loc}
								data-sveltekit-preload-data="off"
								onclick={() => rememberLocale(loc)}
								aria-current={loc === lang ? 'true' : undefined}
								class={cn(
									'dropdown-item font-mono text-[11px] uppercase tracking-wider',
									loc === lang && 'is-active'
								)}
							>
								<span>{LOCALE_NAMES[loc]}</span>
								<span class="text-muted-foreground text-[10px]">{loc}</span>
							</a>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Rightmost Accent Contact Cell -->
			{#if contactNav}
				<div class="nav-cell nav-cell--contact" class:is-current={isLinkActive(contactNav.href)}>
					<a
						href={localePath(lang, contactNav.href)}
						class="nav-trigger nav-trigger--brand font-mono text-[11px] uppercase tracking-wider"
					>
						<span class="roll-label">
							<span>{contactNav.label}</span>
							<span aria-hidden="true">{contactNav.label}</span>
						</span>
						<span class="contact-arrow" aria-hidden="true">→</span>
					</a>
				</div>
			{/if}
		</nav>

		<!-- Mobile Menu Trigger -->
		<button
			type="button"
			class="mob-trigger font-mono text-[11px] uppercase tracking-wider"
			aria-expanded={mobileOpen}
			aria-label="Toggle navigation menu"
			onclick={() => (mobileOpen = !mobileOpen)}
		>
			<span>MENU</span>
			<span class="mob-burger" class:is-open={mobileOpen} aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
			</span>
		</button>
	</div>

	<!-- Mobile Right-Aligned Stacked Drawer -->
	{#if mobileOpen}
		<nav
			class="mob-drawer"
			aria-label="Mobile navigation"
			transition:fly={{ y: -8, duration: 180 }}
		>
			{#each nav as item (item.href)}
				<a
					href={localePath(lang, item.href)}
					class={cn(
						'mob-row font-mono text-xs uppercase tracking-wider',
						item.href === '/contact' && 'mob-row--brand',
						isLinkActive(item.href) && 'text-primary'
					)}
					onclick={() => (mobileOpen = false)}
				>
					<span>{item.label}</span>
					{#if item.href === '/contact'}
						<span>→</span>
					{/if}
				</a>
			{/each}

			<button
				type="button"
				onclick={() => theme.toggle()}
				class="mob-row font-mono text-xs uppercase tracking-wider"
			>
				<span>{themeLabel}</span>
				<span class="text-muted-foreground text-[10px]">
					{theme.current === 'dark' ? 'DARK' : 'LIGHT'}
				</span>
			</button>

			<div class="mob-lang-grid" role="group" aria-label={languageLabel}>
				{#each LOCALES as loc (loc)}
					<a
						href={localePath(loc, currentPath)}
						hreflang={loc}
						lang={loc}
						data-sveltekit-preload-data="off"
						onclick={() => rememberLocale(loc)}
						class={cn(
							'mob-lang-btn font-mono text-[11px] uppercase',
							loc === lang && 'bg-primary text-primary-foreground'
						)}
					>
						{loc}
					</a>
				{/each}
			</div>
		</nav>
	{/if}
</header>

<style>
	.site-header {
		position: fixed;
		top: var(--gutter);
		left: var(--gutter);
		right: var(--gutter);
		z-index: 55;
		background-color: hsl(var(--background) / 0.94);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border-bottom: 1px solid hsl(var(--border));
		transition: transform 0.36s var(--ease-out);
		will-change: transform;
	}

	.site-header.is-hidden {
		transform: translateY(calc(-100% - var(--gutter) - 2px));
		pointer-events: none;
	}

	.header-bar {
		display: grid;
		grid-template-columns: 1fr auto;
		min-height: var(--nav-h);
	}

	.brand-cell {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 0 16px;
		color: hsl(var(--foreground));
		min-width: 0;
	}

	.brand-mark {
		width: 24px;
		height: 24px;
		flex-shrink: 0;
		display: inline-grid;
		place-items: center;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		font-size: 11px;
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.brand-word {
		font-size: 16px;
		font-weight: 700;
		letter-spacing: -0.025em;
		text-transform: uppercase;
		line-height: 1;
		white-space: nowrap;
	}

	.desk-nav {
		display: grid;
		grid-template-columns: repeat(4, 126px) 44px 62px 154px;
	}

	.nav-cell {
		position: relative;
		border-left: 1px solid hsl(var(--border));
		display: flex;
		align-items: stretch;
	}

	.nav-cell.is-open {
		box-shadow: inset 0 0 0 1px hsl(var(--primary));
	}

	.nav-cell.is-current .nav-trigger {
		color: hsl(var(--primary));
	}

	.nav-cell.is-current .nav-trigger--brand {
		color: hsl(var(--primary-foreground));
	}

	.nav-trigger {
		position: relative;
		width: 100%;
		padding: 9px 12px;
		font-size: 10px;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		color: hsl(var(--muted-foreground));
		cursor: pointer;
		transition:
			color 0.2s var(--ease-out),
			background-color 0.2s var(--ease-out);
	}

	.nav-trigger--center {
		align-items: center;
		justify-content: center;
		padding: 0;
	}

	.nav-trigger:hover {
		color: hsl(var(--foreground));
		background-color: hsl(var(--foreground) / 0.04);
	}

	.nav-trigger--brand {
		background-color: hsl(var(--primary));
		color: hsl(var(--primary-foreground));
		font-weight: 600;
	}

	.nav-trigger--brand:hover {
		background-color: hsl(var(--foreground) / 0.85);
		color: hsl(var(--background));
	}

	.active-dot {
		position: absolute;
		right: 8px;
		bottom: 6px;
		width: 5px;
		height: 5px;
		background-color: hsl(var(--foreground));
	}

	.active-sq {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 8px;
		height: 8px;
		background-color: hsl(var(--foreground));
		transform: translate(-50%, -50%);
	}

	.is-dim {
		opacity: 0.25;
	}

	.corner-mark {
		position: absolute;
		right: 7px;
		bottom: 5px;
		font-size: 10px;
		line-height: 1;
		color: hsl(var(--muted-foreground));
	}

	.contact-arrow {
		position: absolute;
		right: 10px;
		bottom: 6px;
		font-size: 12px;
		line-height: 1;
		color: hsl(var(--primary-foreground));
		transition: transform 0.25s var(--ease-out);
	}

	.nav-trigger--brand:hover .contact-arrow {
		transform: translateX(4px);
	}

	.dropdown-panel {
		position: absolute;
		top: calc(100% + 1px);
		right: -1px;
		min-width: 196px;
		background-color: hsl(var(--popover));
		border: 1px solid hsl(var(--border));
		box-shadow: 0 14px 30px hsla(214, 32%, 10%, 0.12);
		display: flex;
		flex-direction: column;
		z-index: 60;
	}

	.dropdown-item {
		padding: 12px 14px;
		border-bottom: 1px solid hsl(var(--border));
		color: hsl(var(--foreground));
		display: flex;
		align-items: center;
		justify-content: space-between;
		transition:
			background-color 0.2s var(--ease-out),
			color 0.2s var(--ease-out);
	}

	.dropdown-item:last-child {
		border-bottom: 0;
	}

	.dropdown-item:hover,
	.dropdown-item.is-active {
		background-color: hsl(var(--primary) / 0.08);
		color: hsl(var(--primary));
	}

	.mob-trigger,
	.mob-drawer {
		display: none;
	}

	@media (max-width: 1080px) {
		.desk-nav {
			grid-template-columns: repeat(4, 96px) 48px 64px 124px;
		}
	}

	@media (max-width: 900px) {
		.header-bar {
			grid-template-columns: 1fr auto;
		}

		.desk-nav {
			display: none;
		}

		.brand-cell {
			padding: 0 14px;
		}

		.mob-trigger {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 16px;
			padding: 0 16px;
			border-left: 1px solid hsl(var(--border));
			color: hsl(var(--foreground));
			cursor: pointer;
		}

		.mob-burger {
			display: flex;
			flex-direction: column;
			gap: 4px;
			width: 18px;
		}

		.mob-burger span {
			display: block;
			width: 100%;
			height: 1.5px;
			background-color: hsl(var(--foreground));
			transition: opacity 0.2s var(--ease-out);
		}

		.mob-burger.is-open span:first-child,
		.mob-burger.is-open span:last-child {
			opacity: 0;
		}

		.mob-drawer {
			position: absolute;
			top: calc(100% + 1px);
			right: -1px;
			width: min(280px, 75vw);
			background-color: hsl(var(--popover));
			border: 1px solid hsl(var(--border));
			display: flex;
			flex-direction: column;
			z-index: 60;
			box-shadow: 0 18px 36px hsla(214, 32%, 10%, 0.16);
		}

		.mob-row {
			padding: 14px 16px;
			border-bottom: 1px solid hsl(var(--border));
			display: flex;
			align-items: center;
			justify-content: space-between;
			color: hsl(var(--foreground));
			text-align: left;
			cursor: pointer;
		}

		.mob-row--brand {
			color: hsl(var(--primary));
			font-weight: 600;
		}

		.mob-lang-grid {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
		}

		.mob-lang-btn {
			padding: 12px 0;
			text-align: center;
			border-right: 1px solid hsl(var(--border));
			color: hsl(var(--muted-foreground));
		}

		.mob-lang-btn:last-child {
			border-right: 0;
		}
	}
</style>
