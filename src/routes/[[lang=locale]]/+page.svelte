<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import HeroSection from '#lib/features/home/components/hero-section.svelte';
	import FeaturedProjects from '#lib/features/home/components/featured-projects.svelte';
	import HomeCapabilitiesSection from '#lib/features/home/components/home-capabilities-section.svelte';
	import HomeCtaSection from '#lib/features/home/components/home-cta-section.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />

<div id="home" class="w-full">
	<HeroSection
		lang={data.lang}
		profile={data.profile}
		dict={data.dict}
		totalProjects={data.totalProjects}
	/>
	<FeaturedProjects
		lang={data.lang}
		projects={data.featuredProjects}
		totalProjects={data.totalProjects}
		dict={data.dict}
	/>
	<HomeCapabilitiesSection
		skillsTitle={data.dict.home.skills}
		toolsTitle={data.dict.about.tools}
		categories={data.profile.skillCategories}
		techItems={data.profile.techItems}
		processTitle={data.dict.home.process}
		processIntro={data.dict.home.processIntro}
		processItems={data.profile.processItems}
	/>
	<HomeCtaSection
		lang={data.lang}
		title={data.dict.home.connect}
		tagline={data.dict.footer.tagline}
		ctaLabel={data.dict.nav.contact}
		email={data.profile.email}
		social={data.profile.social}
	/>
</div>
