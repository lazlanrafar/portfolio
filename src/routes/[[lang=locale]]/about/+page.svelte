<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import AboutView from '#lib/features/about/components/about-view.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />
<AboutView lang={data.lang} profile={data.profile} dict={data.dict} />
