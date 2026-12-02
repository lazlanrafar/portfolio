<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import PostDetail from '#lib/features/blog/components/post-detail.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />
<PostDetail lang={data.lang} post={data.post} author={data.profile} dict={data.dict} />
