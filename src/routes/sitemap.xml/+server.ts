import type { RequestHandler } from './$types';
import { getProjects } from '#lib/server/kadocms.js';
import { getAllPosts } from '#lib/server/posts.js';
import { getProfile } from '#lib/server/profile.js';
import { DEFAULT_LOCALE, LOCALES, localePath } from '#lib/utils/i18n.js';
import { absoluteUrl, pageUrl } from '#lib/utils/seo.js';

const newest = (dates: string[]) => new Date(Math.max(...dates.map((d) => new Date(d).getTime())));

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function urlNode(
	path: string,
	lastModified: Date | undefined,
	changefreq: string,
	priority: number
): string {
	const loc = pageUrl(DEFAULT_LOCALE, path);
	const links = [
		...LOCALES.map(
			(lang) =>
				`    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(absoluteUrl(localePath(lang, path)))}" />`
		),
		`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(loc)}" />`
	].join('\n');

	return [
		'  <url>',
		`    <loc>${escapeXml(loc)}</loc>`,
		links,
		...(lastModified ? [`    <lastmod>${lastModified.toISOString()}</lastmod>`] : []),
		`    <changefreq>${changefreq}</changefreq>`,
		`    <priority>${priority}</priority>`,
		'  </url>'
	].join('\n');
}

export const GET: RequestHandler = async () => {
	const [projects, posts, profile] = await Promise.all([
		getProjects(DEFAULT_LOCALE, 100, { withBlur: false }),
		getAllPosts(DEFAULT_LOCALE),
		getProfile(DEFAULT_LOCALE)
	]);

	const projectsChanged = projects.length ? newest(projects.map((p) => p.updatedAt)) : undefined;
	const postsChanged = posts.length ? newest(posts.map((p) => p.updatedAt)) : undefined;
	const profileChanged = new Date(profile.updatedAt);

	const homeDates = [profile.updatedAt, ...(projectsChanged ? [projectsChanged.toISOString()] : [])];

	const entries = [
		urlNode('/', newest(homeDates), 'monthly', 1),
		urlNode('/about', profileChanged, 'monthly', 0.8),
		urlNode('/projects', projectsChanged, 'weekly', 0.8),
		urlNode('/blog', postsChanged, 'weekly', 0.8),
		urlNode('/contact', profileChanged, 'yearly', 0.5),
		...projects.map((p) => urlNode(`/projects/${p.id}`, new Date(p.updatedAt), 'monthly', 0.6)),
		...posts.map((p) => urlNode(`/blog/${p.slug}`, new Date(p.updatedAt), 'monthly', 0.7))
	];

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...entries,
		'</urlset>',
		''
	].join('\n');

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
		}
	});
};
