<script lang="ts">
	import type { Snippet } from 'svelte';
	import SiteNavbar from '#lib/components/layout/site-navbar.svelte';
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

<div class="sheet-shell">
	<SiteNavbar
		brandName={data.profile.name}
		nav={data.nav}
		themeLabel={data.dict.nav.theme}
		languageLabel={data.dict.nav.language}
	/>
	<main class="flex h-auto w-full grow flex-col">
		{@render children()}
	</main>
	<Footer
		lang={data.lang}
		name={data.profile.name}
		role={data.profile.role}
		location={data.profile.location}
		email={data.profile.email}
		socials={data.profile.socials}
		nav={data.nav}
		text={data.dict.footer}
	/>
</div>
