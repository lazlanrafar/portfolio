import type { PageServerLoad } from './$types';
import { getProjects } from '#lib/server/kadocms.js';
import { buildPageMeta, graph, personLd, websiteLd } from '#lib/utils/seo.js';

export const load: PageServerLoad = async ({ parent }) => {
	const { lang, profile, dict } = await parent();
	const featuredProjects = (await getProjects(lang)).filter((p) => p.thumbnail).slice(0, 2);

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
		meta,
		jsonLd
	};
};
