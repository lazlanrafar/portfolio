import { dev } from '$app/env';
import type { LayoutServerLoad } from './$types';
import { NAV_LINKS } from '#lib/constants/site-config.js';
import { getProfile } from '#lib/server/profile.js';
import { getDictionary } from '#lib/utils/dictionary.js';
import { DEFAULT_LOCALE, hasLocale, type Locale } from '#lib/utils/i18n.js';

export const load: LayoutServerLoad = async ({ params, setHeaders }) => {
	const lang: Locale = hasLocale(params.lang) ? params.lang : DEFAULT_LOCALE;
	const profile = await getProfile(lang);
	const dict = getDictionary(lang);
	const nav = NAV_LINKS.map(({ href, key }) => ({ href, label: dict.nav[key] }));

	if (!dev) {
		setHeaders({
			'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
		});
	}

	return {
		lang,
		profile,
		dict,
		nav
	};
};
