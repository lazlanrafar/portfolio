import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getPost } from '#lib/server/posts.js';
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
	const post = await getPost(params.slug, lang);

	if (!post) {
		error(404, dict.blog.notFound);
	}

	const url = pageUrl(lang, `/blog/${post.slug}`);
	const image = post.seo?.image ?? post.image;

	const meta = buildPageMeta({
		lang,
		title: post.seo?.title ?? post.title,
		description: post.seo?.description ?? post.description,
		path: `/blog/${post.slug}`,
		image: image ? shareImage(image) : undefined,
		article: {
			publishedTime: post.date,
			modifiedTime: post.updatedAt,
			authors: [pageUrl(lang, '/about')],
			tags: post.tags
		}
	});

	const jsonLd = graph(
		{
			'@type': 'BlogPosting',
			headline: post.title,
			description: post.description,
			url,
			mainEntityOfPage: url,
			...(post.image && { image: shareImage(post.image) }),
			datePublished: post.date,
			dateModified: post.updatedAt,
			...(post.tags.length > 0 && { keywords: post.tags.join(', ') }),
			author: personRef(profile, lang),
			publisher: personRef(profile, lang),
			inLanguage: lang
		},
		breadcrumbLd(lang, [
			{ name: dict.breadcrumb.home, path: '/' },
			{ name: dict.blog.title, path: '/blog' },
			{ name: post.title, path: `/blog/${post.slug}` }
		])
	);

	return {
		post,
		meta,
		jsonLd
	};
};
