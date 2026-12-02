<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import ContactView from '#lib/features/contact/components/contact-view.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />
<ContactView profile={data.profile} dict={data.dict} />
