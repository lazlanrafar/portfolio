<script lang="ts">
	import '../app.css';
	import { onMount, type Snippet } from 'svelte';
	import { createThemeContext } from '#lib/context/theme.svelte.js';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();

	const theme = createThemeContext();

	onMount(() => {
		theme.init();
	});

	const gaInitScript = $derived(
		data.gaId
			? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(data.gaId)});<\/script>`
			: ''
	);
</script>

<svelte:head>
	{#if data.gaId}
		<script async src={`https://www.googletagmanager.com/gtag/js?id=${data.gaId}`}></script>
		{@html gaInitScript}
	{/if}
</svelte:head>

{@render children()}
