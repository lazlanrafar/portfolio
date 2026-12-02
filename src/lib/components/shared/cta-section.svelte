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
		social
	}: {
		lang: Locale;
		title: string;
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

<div class="w-full space-y-4">
	<div class="flex h-8 w-full items-center">
		<h2 class="text-foreground text-sm font-bold uppercase leading-none">
			{title}
		</h2>
	</div>

	<div class="grid w-full grid-cols-4 gap-2">
		{#each links as item (item.name)}
			<a
				href={item.href}
				target={item.external ? '_blank' : undefined}
				rel={item.external ? 'noopener noreferrer' : undefined}
				aria-label={item.name}
				class={cn(
					'anim group bg-muted text-muted-foreground flex h-12 w-full cursor-pointer items-center justify-center',
					COLOR_VARIANT[item.name]
				)}
			>
				{#if item.name === 'mail'}
					<Icon name="mail" class="anim size-4 group-hover:size-5 sm:size-5 sm:group-hover:size-6" />
				{:else}
					<SocialIcons
						network={item.name}
						class="anim size-4 group-hover:size-5 sm:size-5 sm:group-hover:size-6"
					/>
				{/if}
			</a>
		{/each}
	</div>
</div>
