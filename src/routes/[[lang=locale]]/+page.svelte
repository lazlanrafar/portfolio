<script lang="ts">
	import PageHead from '#lib/components/layout/page-head.svelte';
	import SectionWrapper from '#lib/components/ui/section-wrapper.svelte';
	import CtaSection from '#lib/components/shared/cta-section.svelte';
	import SkillsSection from '#lib/components/shared/skills-section.svelte';
	import HeroSection from '#lib/features/home/components/hero-section.svelte';
	import FeaturedProjects from '#lib/features/home/components/featured-projects.svelte';
	import ProcessSection from '#lib/features/home/components/process-section.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageHead meta={data.meta} authorName={data.profile.name} jsonLd={data.jsonLd} />

<SectionWrapper
	id="home"
	class="flex flex-col items-center gap-y-16 px-4 md:gap-y-20 md:px-8 lg:gap-y-24 lg:px-16"
>
	<HeroSection
		name={data.profile.name}
		role={data.profile.role}
		location={data.profile.location}
		bio={data.profile.bio}
		introTemplate={data.dict.home.intro}
	/>
	<FeaturedProjects lang={data.lang} projects={data.featuredProjects} dict={data.dict} />
	<SkillsSection title={data.dict.home.skills} categories={data.profile.skillCategories} />
	<ProcessSection
		items={data.profile.processItems}
		title={data.dict.home.process}
		intro={data.dict.home.processIntro}
	/>
	<CtaSection lang={data.lang} title={data.dict.home.connect} social={data.profile.social} />
</SectionWrapper>
