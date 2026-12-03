/**
 * Page metadata and schema.org JSON-LD in one place, so every page gets its own canonical URL,
 * its language alternates (hreflang), a complete Open Graph / Twitter card and structured data
 * that names the same person.
 */
import { SITE_CONFIG } from '#lib/constants/site-config.js';
import {
	DEFAULT_LOCALE,
	LOCALES,
	OG_LOCALE,
	localePath,
	type Locale
} from '#lib/utils/i18n.js';
import type { PageMeta, Profile } from '#lib/types/index.js';

export const absoluteUrl = (path: string) => new URL(path, SITE_CONFIG.url).toString();

export const pageUrl = (lang: Locale, path: string) => absoluteUrl(localePath(lang, path));

/** The page in every language, plus x-default (English), for hreflang. */
export function languageAlternates(path: string): Record<string, string> {
	return {
		...Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(localePath(l, path))])),
		'x-default': absoluteUrl(localePath(DEFAULT_LOCALE, path))
	};
}

/** Share previews want JPEG: LinkedIn and some chat apps skip WebP. */
export const shareImage = (url: string) => url.replace('format=webp', 'format=jpeg');

interface PageMetadataInput {
	lang: Locale;
	title: string;
	description: string;
	path: string;
	image?: string;
	absoluteTitle?: boolean;
	article?: {
		publishedTime: string;
		modifiedTime?: string;
		authors: string[];
		tags?: string[];
	};
}

export function buildPageMeta({
	lang,
	title,
	description,
	path,
	image,
	absoluteTitle,
	article
}: PageMetadataInput): PageMeta {
	const fullTitle = absoluteTitle ? title : `${title} | ${SITE_CONFIG.name}`;
	const isDefaultImage = !image;
	const resolvedImage = image
		? image.startsWith('http')
			? image
			: absoluteUrl(image)
		: absoluteUrl(SITE_CONFIG.defaultImage);

	return {
		title: fullTitle,
		description,
		canonical: pageUrl(lang, path),
		alternates: languageAlternates(path),
		ogLocale: OG_LOCALE[lang],
		ogAlternateLocales: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
		ogType: article ? 'article' : 'website',
		image: resolvedImage,
		imageAlt: fullTitle,
		...(isDefaultImage && { imageWidth: 4800, imageHeight: 2520 }),
		article
	};
}

// ---- JSON-LD ----

const PERSON_ID = `${SITE_CONFIG.url}/#person`;
const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

export const personRef = (profile: Profile, lang: Locale) => ({
	'@type': 'Person',
	'@id': PERSON_ID,
	name: profile.name,
	url: pageUrl(lang, '/about')
});

export function personLd(profile: Profile, lang: Locale) {
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: profile.name,
		alternateName: SITE_CONFIG.name,
		jobTitle: profile.role,
		description: profile.bio,
		url: pageUrl(lang, '/'),
		image: SITE_CONFIG.avatarUrl,
		...(profile.email && { email: `mailto:${profile.email}` }),
		...(profile.location && {
			homeLocation: { '@type': 'Place', name: profile.location }
		}),
		sameAs: profile.socials.map((s) => s.url),
		knowsAbout: profile.skillCategories.flatMap((c) => c.skills),
		alumniOf: profile.education.map((e) => ({
			'@type': 'CollegeOrUniversity',
			name: e.institution,
			...(e.url && { url: e.url })
		}))
	};
}

export const websiteLd = (profile: Profile, description: string) => ({
	'@type': 'WebSite',
	'@id': WEBSITE_ID,
	url: SITE_CONFIG.url,
	name: SITE_CONFIG.name,
	description,
	inLanguage: LOCALES,
	author: { '@id': PERSON_ID, name: profile.name }
});

export const breadcrumbLd = (lang: Locale, items: { name: string; path: string }[]) => ({
	'@type': 'BreadcrumbList',
	itemListElement: items.map((item, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name: item.name,
		item: pageUrl(lang, item.path)
	}))
});

export const collectionLd = (
	lang: Locale,
	name: string,
	path: string,
	description: string,
	items: { name: string; path: string }[]
) => ({
	'@type': 'CollectionPage',
	name,
	url: pageUrl(lang, path),
	description,
	inLanguage: lang,
	isPartOf: { '@id': WEBSITE_ID },
	mainEntity: {
		'@type': 'ItemList',
		numberOfItems: items.length,
		itemListElement: items.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			url: pageUrl(lang, item.path)
		}))
	}
});

export const graph = (...nodes: object[]) => ({
	'@context': 'https://schema.org',
	'@graph': nodes
});

export function serializeJsonLd(data: object): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}
