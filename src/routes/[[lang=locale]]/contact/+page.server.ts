import type { PageServerLoad } from './$types';
import { format } from '#lib/utils/i18n.js';
import { breadcrumbLd, buildPageMeta, graph, pageUrl, personLd } from '#lib/utils/seo.js';

export const load: PageServerLoad = async ({ parent }) => {
	const { lang, profile, dict } = await parent();

	const meta = buildPageMeta({
		lang,
		title: dict.nav.contact,
		description: format(dict.meta.contact, { name: profile.name }),
		path: '/contact'
	});

	const jsonLd = graph(
		{
			'@type': 'ContactPage',
			url: pageUrl(lang, '/contact'),
			inLanguage: lang,
			mainEntity: personLd(profile, lang)
		},
		breadcrumbLd(lang, [
			{ name: dict.breadcrumb.home, path: '/' },
			{ name: dict.nav.contact, path: '/contact' }
		])
	);

	return {
		meta,
		jsonLd
	};
};
