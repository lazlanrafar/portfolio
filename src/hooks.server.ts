import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import legacyProjectIds from '#lib/constants/legacy-project-ids.json';
import {
	DEFAULT_LOCALE,
	LOCALE_COOKIE,
	hasLocale,
	localePath,
	splitLocale
} from '#lib/utils/i18n.js';

const LEGACY_MAP: Record<string, string> = legacyProjectIds;
const EXCLUDED_PREFIXES = ['/llms.txt', '/robots.txt', '/sitemap.xml', '/icons/', '/api/', '/_app/'];

export const handle: Handle = async ({ event, resolve }) => {
	const { url, cookies } = event;
	const { pathname, search } = url;

	// Canonical host: redirect www to apex
	if (url.hostname === 'www.lazlanrafar.com') {
		redirect(308, `https://lazlanrafar.com${pathname}${search}`);
	}

	// Redirect /en or /en/... to root so English has one canonical URL
	const first = pathname.split('/')[1];
	if (first === DEFAULT_LOCALE) {
		const target = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
		redirect(308, `${target}${search}`);
	}

	// Legacy microCMS project IDs redirect to KadoCMS slugs
	if (pathname.startsWith('/projects/')) {
		const seg = pathname.slice('/projects/'.length);
		const slug = LEGACY_MAP[seg];
		if (slug) {
			redirect(308, `/projects/${slug}${search}`);
		}
	}

	const isPagePath =
		!EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix)) && !pathname.includes('.');

	// Visitor cookie redirect on unprefixed page routes (crawlers carry no cookie)
	if (isPagePath && !hasLocale(first)) {
		const saved = cookies.get(LOCALE_COOKIE);
		if (hasLocale(saved) && saved !== DEFAULT_LOCALE) {
			redirect(307, `${localePath(saved, pathname)}${search}`);
		}
	}

	const { lang } = splitLocale(pathname);
	event.locals.lang = lang;

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
