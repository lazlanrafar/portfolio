<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import ProjectsView from '#lib/features/projects/components/projects-view.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />
<ProjectsView lang={data.lang} projects={data.projects} dict={data.dict} />
