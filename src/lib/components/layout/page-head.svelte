<script lang="ts">
	import { SITE_CONFIG } from '#lib/constants/site-config.js';
	import { serializeJsonLd } from '#lib/utils/seo.js';
	import type { PageMeta } from '#lib/types/index.js';

	let {
		meta,
		authorName,
		jsonLd
	}: {
		meta: PageMeta;
		authorName?: string;
		jsonLd?: object;
	} = $props();

	const jsonLdScript = $derived(
		jsonLd
			? `<script type="application/ld+json">${serializeJsonLd(jsonLd)}<\/script>`
			: ''
	);
</script>

<svelte:head>
	<title>{meta.title}</title>
	<meta name="description" content={meta.description} />
	<meta name="keywords" content={SITE_CONFIG.keywords.join(', ')} />
	{#if authorName}
		<meta name="author" content={authorName} />
	{/if}
	<meta name="robots" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1" />

	<link rel="canonical" href={meta.canonical} />
	{#each Object.entries(meta.alternates) as [hreflang, href] (hreflang)}
		<link rel="alternate" {hreflang} {href} />
	{/each}
	<link rel="alternate" type="text/markdown" href={`${SITE_CONFIG.url}/llms.txt`} title="LLMs.txt" />

	<meta property="og:type" content={meta.ogType} />
	<meta property="og:site_name" content={SITE_CONFIG.name} />
	<meta property="og:url" content={meta.canonical} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:locale" content={meta.ogLocale} />
	{#each meta.ogAlternateLocales as altLocale (altLocale)}
		<meta property="og:locale:alternate" content={altLocale} />
	{/each}
	<meta property="og:image" content={meta.image} />
	<meta property="og:image:alt" content={meta.imageAlt ?? meta.title} />
	{#if meta.imageWidth && meta.imageHeight}
		<meta property="og:image:width" content={String(meta.imageWidth)} />
		<meta property="og:image:height" content={String(meta.imageHeight)} />
	{/if}

	{#if meta.article}
		<meta property="article:published_time" content={meta.article.publishedTime} />
		{#if meta.article.modifiedTime}
			<meta property="article:modified_time" content={meta.article.modifiedTime} />
		{/if}
		{#each meta.article.authors as author (author)}
			<meta property="article:author" content={author} />
		{/each}
		{#each meta.article.tags ?? [] as tag (tag)}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={meta.title} />
	<meta name="twitter:description" content={meta.description} />
	<meta name="twitter:image" content={meta.image} />
	<meta name="twitter:image:alt" content={meta.imageAlt ?? meta.title} />

	{#if jsonLdScript}
		{@html jsonLdScript}
	{/if}
</svelte:head>
