<script lang="ts">
	import { onMount } from 'svelte';
	import { cn } from '#lib/utils/cn.js';
	import { localePath, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, NavItem, SocialLink } from '#lib/types/index.js';

	let {
		lang,
		name,
		email,
		socials,
		nav,
		text
	}: {
		lang: Locale;
		name: string;
		email: string;
		socials: SocialLink[];
		nav: NavItem[];
		text: Dictionary['footer'];
	} = $props();

	const linkedin = $derived(socials.find((s) => s.label.toLowerCase() === 'linkedin')?.url);

	let containerEl: HTMLDivElement | undefined = $state();
	let isInView = $state(false);
	let copied = $state(false);

	onMount(() => {
		if (!containerEl) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					isInView = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.05 }
		);
		observer.observe(containerEl);
		return () => observer.disconnect();
	});

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	async function copyEmail() {
		await navigator.clipboard.writeText(email);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 2000);
	}
</script>

<footer class="relative flex w-full flex-col px-4 py-12 md:px-8 lg:px-16">
	<div
		bind:this={containerEl}
		class={cn(
			'mx-auto flex w-full max-w-2xl flex-col items-center gap-y-12 pb-20 transition-all duration-500 ease-in-out md:pb-8',
			isInView ? 'scale-100 opacity-100 blur-none' : 'scale-95 opacity-0 blur-md'
		)}
	>
		<div class="grid w-full grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
			<p class="text-foreground/60 col-span-full pb-4 text-center text-base md:pb-8">
				﹏𓊝﹏𓂁﹏
			</p>

			<div class="flex flex-col items-center gap-y-3 md:items-start">
				<p class="text-foreground text-sm font-semibold">{name}</p>
				<p
					class="text-foreground/60 max-w-48 text-center text-xs font-medium leading-relaxed text-balance md:text-left"
				>
					{text.tagline}
				</p>
				<div class="flex items-center gap-x-4">
					<button
						type="button"
						onclick={scrollToTop}
						aria-label={text.backToTop}
						class="anim text-foreground/60 hover:text-foreground cursor-pointer text-sm font-medium"
					>
						↑ {text.top}
					</button>
					<button
						type="button"
						onclick={copyEmail}
						aria-label={text.copyEmail}
						class="anim text-foreground/60 hover:text-foreground cursor-pointer text-sm font-medium"
					>
						@ {copied ? text.copied : text.email}
					</button>
				</div>
			</div>

			<div class="flex flex-row items-start justify-center gap-x-12 md:justify-start">
				<div class="flex flex-col gap-y-3">
					<h2 class="text-foreground text-sm font-semibold">{text.navigate}</h2>
					<div class="flex flex-col gap-y-1.5 text-sm font-medium">
						{#each nav as item (item.href)}
							<a
								href={localePath(lang, item.href)}
								class="text-foreground/60 anim hover:text-foreground"
							>
								{item.label}
							</a>
						{/each}
					</div>
				</div>

				<div class="flex flex-col gap-y-3">
					<h2 class="text-foreground text-sm font-semibold">{text.connect}</h2>
					<div class="flex flex-col gap-y-1.5 text-sm font-medium">
						{#each socials as social (social.url)}
							<a
								href={social.url}
								target="_blank"
								rel="noopener noreferrer"
								class="text-foreground/60 anim hover:text-foreground"
							>
								{social.label}
							</a>
						{/each}
					</div>
				</div>
			</div>

			<div class="flex flex-col items-center gap-y-3 md:items-start">
				<h2 class="text-foreground text-sm font-semibold">{text.stayConnected}</h2>
				<div class="flex flex-col gap-y-1.5 text-sm font-medium">
					<a href="mailto:{email}" class="text-foreground/60 anim hover:text-foreground">
						{text.sendEmail}
					</a>
					{#if linkedin}
						<a
							href={linkedin}
							target="_blank"
							rel="noopener noreferrer"
							class="text-foreground/60 anim hover:text-foreground"
						>
							{text.messageLinkedIn}
						</a>
					{/if}
				</div>
			</div>
		</div>

		<p class="text-foreground/60 text-center text-sm">
			&copy; {new Date().getFullYear()} {name}. {text.rights}
		</p>
	</div>
</footer>
