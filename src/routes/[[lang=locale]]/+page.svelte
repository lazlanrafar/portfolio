<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import HeroSection from '#lib/features/home/components/hero-section.svelte';
	import HomeStatementSection from '#lib/features/home/components/home-statement-section.svelte';
	import FeaturedProjects from '#lib/features/home/components/featured-projects.svelte';
	import HomeProcessSection from '#lib/features/home/components/home-process-section.svelte';
	import HomeCapabilitiesSection from '#lib/features/home/components/home-capabilities-section.svelte';
	import HomeExperienceSection from '#lib/features/home/components/home-experience-section.svelte';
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
	/>
	<HomeExperienceSection
		lang={data.lang}
		experience={data.profile.experience}
		latestPosts={data.latestPosts}
		dict={data.dict}
	/>
	<HomeStatementSection
		phrase1={data.dict.home.statement1}
		phrase2={data.dict.home.statement2}
	/>
	<HomeProcessSection
		title={data.dict.home.process}
		intro={data.dict.home.processIntro}
		scrollHint={data.dict.home.scrollHint}
		items={data.profile.processItems}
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
