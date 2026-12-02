<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import BlogView from '#lib/features/blog/components/blog-view.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />
<BlogView lang={data.lang} posts={data.posts} dict={data.dict} />
