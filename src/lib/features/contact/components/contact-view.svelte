<script lang="ts">
	import SectionWrapper from '#lib/components/ui/section-wrapper.svelte';
	import { splitAround } from '#lib/utils/i18n.js';
	import type { Dictionary, Profile } from '#lib/types/index.js';

	let {
		profile,
		dict
	}: {
		profile: Profile;
		dict: Dictionary;
	} = $props();

	function displayUrl(url: string): string {
		const u = new URL(url);
		const path = u.pathname.replace(/\/$/, '');
		const host = u.hostname.replace(/^www\./, '');
		return host === 'instagram.com' ? `@${path.slice(1)}` : `${host}${path}`;
	}

	const [before, after] = $derived(splitAround(dict.contact.intro, 'location'));
	const contactLinks = $derived([
		{
			label: dict.contact.email,
			value: profile.email,
			href: `mailto:${profile.email}`,
			external: false
		},
		...profile.socials.map(({ label, url }) => ({
			label,
			value: displayUrl(url),
			href: url,
			external: true
		}))
	]);
</script>

<SectionWrapper
	id="contact"
	class="flex flex-col items-center gap-y-16 px-4 py-14 md:gap-y-20 md:px-8 lg:gap-y-24 lg:px-16"
>
	<div class="w-full space-y-4">
		<div class="flex h-8 w-full items-center">
			<h1 class="text-foreground text-sm font-bold uppercase leading-none">
				{dict.contact.title}
			</h1>
		</div>
		<div class="text-muted-foreground text-sm md:text-base">
			<p>
				{before}<span class="text-foreground font-medium">{profile.location}</span>{after}
			</p>
		</div>
	</div>

	<div class="w-full space-y-1">
		{#each contactLinks as item (item.label)}
			<a
				href={item.href}
				target={item.external ? '_blank' : undefined}
				rel={item.external ? 'noopener noreferrer' : undefined}
				class="anim group/contact flex w-full items-center justify-between px-2 py-2 text-sm hover:bg-accent hover:pl-3"
			>
				<span class="text-muted-foreground font-medium">{item.label}</span>
				<span class="text-muted-foreground group-hover/contact:text-foreground anim text-xs">
					{item.value}
				</span>
			</a>
		{/each}
	</div>
</SectionWrapper>
