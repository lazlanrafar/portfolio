<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import ProjectDetail from '#lib/features/projects/components/project-detail.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />
<ProjectDetail
	lang={data.lang}
	project={data.project}
	author={data.profile}
	toc={data.toc}
	dict={data.dict}
/>
