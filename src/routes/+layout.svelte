<script lang="ts">
	import '../app.css';
	import { onMount, type Snippet } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import CadCrosshair from '#lib/components/ui/cad-crosshair.svelte';
	import PageCurtain from '#lib/components/ui/page-curtain.svelte';
	import SitePreloader from '#lib/components/ui/site-preloader.svelte';
	import { createThemeContext } from '#lib/context/theme.svelte.js';
	import { initScrollEngine, type ScrollEngineHandle } from '#lib/utils/scroll-engine.js';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();

	const theme = createThemeContext();
	let scrollEngine: ScrollEngineHandle | null = null;

	onMount(() => {
		theme.init();
		scrollEngine = initScrollEngine();
		return () => {
			scrollEngine?.destroy();
			scrollEngine = null;
		};
	});

	afterNavigate(() => {
		scrollEngine?.resize();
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

<div class="viewport-frame" aria-hidden="true">
	<span class="viewport-frame-corner tl"></span>
	<span class="viewport-frame-corner tr"></span>
	<span class="viewport-frame-corner bl"></span>
	<span class="viewport-frame-corner br"></span>
</div>

<CadCrosshair />
<SitePreloader />
<PageCurtain />

{@render children()}
