import type { PageServerLoad } from './$types';
import { format } from '#lib/utils/i18n.js';
import {
	breadcrumbLd,
	buildPageMeta,
	graph,
	pageUrl,
	personLd,
	shareImage
} from '#lib/utils/seo.js';

export const load: PageServerLoad = async ({ parent }) => {
	const { lang, profile, dict } = await parent();

	const meta = buildPageMeta({
		lang,
		title: profile.seo?.title ?? dict.about.title,
		description:
			profile.seo?.description ??
			format(dict.meta.about, { name: profile.name, location: profile.location }),
		path: '/about',
		image: profile.seo?.image && shareImage(profile.seo.image)
	});

	const jsonLd = graph(
		{
			'@type': 'ProfilePage',
			url: pageUrl(lang, '/about'),
			inLanguage: lang,
			dateModified: profile.updatedAt,
			mainEntity: personLd(profile, lang)
		},
		breadcrumbLd(lang, [
			{ name: dict.breadcrumb.home, path: '/' },
			{ name: dict.about.title, path: '/about' }
		])
	);

	return {
		meta,
		jsonLd
	};
};
