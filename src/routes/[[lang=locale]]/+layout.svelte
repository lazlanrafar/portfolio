<script lang="ts">
	import type { Snippet } from 'svelte';
	import NavDock from '#lib/components/layout/nav-dock.svelte';
	import Footer from '#lib/components/layout/footer.svelte';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();

	$effect(() => {
		document.documentElement.lang = data.lang;
	});
</script>

<svelte:head>
	{#if data.lang === 'ja'}
		<link
			rel="stylesheet"
			href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap"
		/>
	{/if}
</svelte:head>

<div class="relative flex min-h-[calc(100svh-var(--gutter)*2)] flex-col items-center">
	<div
		class="from-background pointer-events-none fixed top-[var(--gutter)] right-[var(--gutter)] left-[var(--gutter)] z-40 h-8 bg-linear-to-b to-transparent"
	></div>
	<main class="flex h-auto w-full grow flex-col py-16">
		{@render children()}
	</main>
	<NavDock
		nav={data.nav}
		themeLabel={data.dict.nav.theme}
		languageLabel={data.dict.nav.language}
	/>
	<Footer
		lang={data.lang}
		name={data.profile.name}
		email={data.profile.email}
		socials={data.profile.socials}
		nav={data.nav}
		text={data.dict.footer}
	/>
</div>
