import type { PageServerLoad } from './$types';
import { getAllPosts } from '#lib/server/posts.js';
import { breadcrumbLd, buildPageMeta, collectionLd, graph } from '#lib/utils/seo.js';

export const load: PageServerLoad = async ({ parent }) => {
	const { lang, dict } = await parent();
	const posts = await getAllPosts(lang);

	const meta = buildPageMeta({
		lang,
		title: dict.blog.title,
		description: dict.meta.blog,
		path: '/blog'
	});

	const jsonLd = graph(
		collectionLd(
			lang,
			dict.blog.title,
			'/blog',
			dict.meta.blog,
			posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` }))
		),
		breadcrumbLd(lang, [
			{ name: dict.breadcrumb.home, path: '/' },
			{ name: dict.blog.title, path: '/blog' }
		])
	);

	return {
		posts,
		meta,
		jsonLd
	};
};
