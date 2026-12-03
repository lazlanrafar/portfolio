import type { PageServerLoad } from './$types';
import { getProjects } from '#lib/server/kadocms.js';
import { getAllPosts } from '#lib/server/posts.js';
import { buildPageMeta, graph, personLd, websiteLd } from '#lib/utils/seo.js';

export const load: PageServerLoad = async ({ parent }) => {
	const { lang, profile, dict } = await parent();
	const [allProjects, allPosts] = await Promise.all([
		getProjects(lang, 100, { withBlur: true, blurLimit: 6, thumbnailWidth: 640 }),
		getAllPosts(lang)
	]);
	const featuredProjects = allProjects
		.filter((p) => p.thumbnail)
		.slice(0, 4)
		.map((p) => ({ ...p, description: '', gallery: [] }));
	const latestPosts = allPosts.slice(0, 3);

	const meta = buildPageMeta({
		lang,
		title: `${profile.name} — ${profile.role}`,
		absoluteTitle: true,
		description: dict.meta.site,
		path: '/'
	});

	const jsonLd = graph(websiteLd(profile, dict.meta.site), personLd(profile, lang));

	return {
		featuredProjects,
		totalProjects: allProjects.length,
		latestPosts,
		meta,
		jsonLd
	};
};
