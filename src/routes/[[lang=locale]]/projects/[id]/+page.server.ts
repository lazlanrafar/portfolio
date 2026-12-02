import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getProject, parseToc } from '#lib/server/kadocms.js';
import {
	breadcrumbLd,
	buildPageMeta,
	graph,
	pageUrl,
	personRef,
	shareImage
} from '#lib/utils/seo.js';

export const load: PageServerLoad = async ({ params, parent }) => {
	const { lang, profile, dict } = await parent();

	let project;
	try {
		project = await getProject(params.id, lang);
	} catch {
		error(404, 'Project not found');
	}

	const toc = parseToc(project.description);
	const startYear = project.start_date ? new Date(project.start_date).getFullYear() : null;
	const description =
		project.seo?.description ?? project.description.replace(/<[^>]+>/g, '').slice(0, 160);
	const ogImage = project.seo?.image ?? project.thumbnail;

	const meta = buildPageMeta({
		lang,
		title: project.seo?.title ?? project.title,
		description,
		path: `/projects/${project.id}`,
		image: ogImage && shareImage(ogImage.url)
	});

	const jsonLd = graph(
		{
			'@type': 'CreativeWork',
			name: project.title,
			description:
				project.seo?.description ??
				project.description
					.replace(/<[^>]+>/g, ' ')
					.replace(/\s+/g, ' ')
					.trim()
					.slice(0, 300),
			url: pageUrl(lang, `/projects/${project.id}`),
			inLanguage: lang,
			...(project.thumbnail && { image: shareImage(project.thumbnail.url) }),
			...(startYear && { dateCreated: String(startYear) }),
			...(project.skills.length > 0 && { keywords: project.skills.join(', ') }),
			creator: personRef(profile, lang),
			...(project.links.length > 0 && { sameAs: project.links.map((l) => l.url) })
		},
		breadcrumbLd(lang, [
			{ name: dict.breadcrumb.home, path: '/' },
			{ name: dict.projects.title, path: '/projects' },
			{ name: project.title, path: `/projects/${project.id}` }
		])
	);

	return {
		project,
		toc,
		meta,
		jsonLd
	};
};
