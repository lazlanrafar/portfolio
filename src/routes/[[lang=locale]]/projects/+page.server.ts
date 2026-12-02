import type { PageServerLoad } from './$types';
import { getProjects } from '#lib/server/kadocms.js';
import { format } from '#lib/utils/i18n.js';
import { breadcrumbLd, buildPageMeta, collectionLd, graph } from '#lib/utils/seo.js';

export const load: PageServerLoad = async ({ parent }) => {
	const { lang, profile, dict } = await parent();
	const projects = await getProjects(lang);

	const meta = buildPageMeta({
		lang,
		title: dict.projects.title,
		description: format(dict.meta.projects, { name: profile.name }),
		path: '/projects'
	});

	const jsonLd = graph(
		collectionLd(
			lang,
			dict.projects.title,
			'/projects',
			dict.meta.projectsList,
			projects.map((p) => ({ name: p.title, path: `/projects/${p.id}` }))
		),
		breadcrumbLd(lang, [
			{ name: dict.breadcrumb.home, path: '/' },
			{ name: dict.projects.title, path: '/projects' }
		])
	);

	return {
		projects,
		meta,
		jsonLd
	};
};
