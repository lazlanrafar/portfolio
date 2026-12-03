<script lang="ts">
	import { page } from '$app/state';
	import { fly } from 'svelte/transition';
	import Icon, { type IconName } from '#lib/components/ui/icon.svelte';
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

	const ICON_MAP: Record<string, IconName> = {
		'/': 'home',
		'/about': 'user',
		'/projects': 'folder-open',
		'/blog': 'book-open',
		'/contact': 'mail'
	};

	const ITEM_SIZE = 40;
	const TOOLTIP =
		'pointer-events-none absolute left-1/2 bottom-full mb-3 hidden -translate-x-1/2 scale-75 whitespace-nowrap border border-border bg-popover px-1.5 py-1 text-[10px] font-medium leading-none text-popover-foreground opacity-0 transition-all duration-200 group-hover/dock:scale-100 group-hover/dock:opacity-100 md:block';

	let {
		nav,
		themeLabel,
		languageLabel
	}: {
		nav: NavItem[];
		themeLabel: string;
		languageLabel: string;
	} = $props();

	const theme = useTheme();

	const routeInfo = $derived(splitLocale(page.url.pathname));
	const lang = $derived(routeInfo.lang);
	const currentPath = $derived(routeInfo.path);
	const activeIndex = $derived(nav.findIndex((link) => link.href === currentPath));

	let menuOpen = $state(false);
	let menuRef: HTMLDivElement | undefined = $state();

	$effect(() => {
		if (!menuOpen) return;

		const handleMouseDown = (e: MouseEvent) => {
			if (!menuRef?.contains(e.target as Node)) {
				menuOpen = false;
			}
		};
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') menuOpen = false;
		};

		document.addEventListener('mousedown', handleMouseDown);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('mousedown', handleMouseDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	});

	function rememberLocale(nextLang: Locale) {
		document.cookie = `${LOCALE_COOKIE}=${nextLang}; path=/; max-age=31536000; samesite=lax`;
		menuOpen = false;
	}
</script>

<div class="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center">
	<div class="pointer-events-auto dock-shadow bg-popover p-1">
		<div class="relative flex items-center">
			{#if activeIndex !== -1}
				<span
					aria-hidden="true"
					class="dock-indicator absolute inset-y-0 z-50 w-10 bg-foreground/40 mix-blend-difference dark:bg-foreground/20"
					style="transform: translateX({activeIndex * ITEM_SIZE}px)"
				></span>
			{/if}

			{#each nav as item (item.href)}
				{@const iconName = ICON_MAP[item.href] ?? 'home'}
				{@const isActive = currentPath === item.href}
				<a
					href={localePath(lang, item.href)}
					aria-label={item.label}
					class={cn(
						'group/dock relative size-10 p-3 transition-colors duration-300',
						isActive ? 'text-foreground' : 'text-muted-foreground'
					)}
					style="-webkit-tap-highlight-color: transparent;"
				>
					<Icon name={iconName} class="h-full w-full" />
					<span class={TOOLTIP}>{item.label}</span>
				</a>
			{/each}

			<button
				type="button"
				onclick={() => theme.toggle()}
				aria-label={themeLabel}
				class="group/dock relative size-10 cursor-pointer p-3 text-yellow-500 transition-colors duration-300 [&>svg]:fill-yellow-400 dark:text-indigo-400 dark:[&>svg]:fill-indigo-400"
				style="-webkit-tap-highlight-color: transparent;"
			>
				{#if theme.mounted}
					{#if theme.current === 'dark'}
						<Icon name="moon" class="h-full w-full" />
					{:else}
						<Icon name="sun" class="h-full w-full" />
					{/if}
				{:else}
					<Icon name="sun" class="h-full w-full opacity-0" />
				{/if}
				<span class={TOOLTIP}>{themeLabel}</span>
			</button>

			<div bind:this={menuRef} class="relative">
				<button
					type="button"
					onclick={() => (menuOpen = !menuOpen)}
					aria-label={languageLabel}
					aria-haspopup="menu"
					aria-expanded={menuOpen}
					class="group/dock text-muted-foreground hover:text-foreground relative flex size-10 cursor-pointer items-center justify-center text-[11px] font-semibold uppercase transition-colors duration-300"
					style="-webkit-tap-highlight-color: transparent;"
				>
					{lang}
					{#if !menuOpen}
						<span class={TOOLTIP}>{languageLabel}</span>
					{/if}
				</button>

				{#if menuOpen}
					<div
						role="menu"
						aria-label={languageLabel}
						transition:fly={{ y: 6, duration: 150 }}
						class="dock-shadow bg-popover absolute right-0 bottom-full mb-3 flex w-44 flex-col p-1"
					>
						{#each LOCALES as loc (loc)}
							<a
								role="menuitem"
								href={localePath(loc, currentPath)}
								hreflang={loc}
								lang={loc}
								onclick={() => rememberLocale(loc)}
								aria-current={loc === lang ? 'true' : undefined}
								class={cn(
									'anim flex items-center justify-between px-2.5 py-2 text-xs font-medium',
									loc === lang
										? 'bg-accent text-foreground'
										: 'text-muted-foreground hover:bg-accent hover:text-foreground'
								)}
							>
								{LOCALE_NAMES[loc]}
								<span class="text-muted-foreground text-[10px] uppercase">
									{loc}
								</span>
							</a>
						{/each}
					</div>
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	.dock-indicator {
		transition: transform 0.5s cubic-bezier(0.22, 1.15, 0.36, 1);
	}
</style>
