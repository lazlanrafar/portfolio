/**
 * Server-side Markdown -> HTML renderer with Shiki dual-theme highlighting (github-dark / github-light),
 * heading slugs, autolink headings, and custom markup parity with the original mdx-components.tsx.
 */
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypePrettyCode, { type Options as PrettyCodeOptions } from 'rehype-pretty-code';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeStringify from 'rehype-stringify';
import { parseToc } from '#lib/server/kadocms.js';
import type { PostTocItem } from '#lib/types/index.js';

interface HastNode {
	type: string;
	tagName?: string;
	value?: string;
	properties?: Record<string, unknown>;
	children?: HastNode[];
}

function rehypePortfolioMarkup() {
	return (tree: HastNode) => {
		transformChildren(tree);
	};
}

function transformChildren(parent: HastNode) {
	if (!parent.children) return;
	for (let i = 0; i < parent.children.length; i++) {
		const node = parent.children[i];
		if (node.type !== 'element') continue;

		if (node.tagName === 'a') {
			const href = String(node.properties?.href ?? '');
			if (href.startsWith('http')) {
				node.properties = {
					...node.properties,
					target: '_blank',
					rel: 'noopener noreferrer'
				};
			}
			transformChildren(node);
			continue;
		}

		if (node.tagName === 'hr') {
			parent.children[i] = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['mdx-hr'] },
				children: [{ type: 'text', value: '︵︵﹆ . ⁺ . ✦ ﹒₊˚𓂃 ★﹒₊‧' }]
			};
			continue;
		}

		if (node.tagName === 'pre') {
			parent.children[i] = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['mdx-pre-frame'] },
				children: [
					{
						type: 'element',
						tagName: 'div',
						properties: { className: ['mdx-pre-inner'] },
						children: [node]
					}
				]
			};
			continue;
		}

		if (node.tagName === 'img') {
			node.properties = { ...node.properties, loading: 'lazy' };
			parent.children[i] = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['mdx-img-frame'] },
				children: [node]
			};
			continue;
		}

		transformChildren(node);
	}
}

function buildTocTree(flat: { id: string; depth: number; value: string }[]): PostTocItem[] {
	const root: PostTocItem[] = [];
	const stack: PostTocItem[] = [];

	for (const item of flat) {
		const node: PostTocItem = { id: item.id, depth: item.depth, value: item.value };
		while (stack.length > 0 && stack[stack.length - 1].depth >= item.depth) {
			stack.pop();
		}
		if (stack.length === 0) {
			root.push(node);
		} else {
			const parent = stack[stack.length - 1];
			if (!parent.children) parent.children = [];
			parent.children.push(node);
		}
		stack.push(node);
	}

	return root;
}

const prettyCodeOptions: PrettyCodeOptions = {
	theme: { dark: 'github-dark', light: 'github-light' },
	keepBackground: false,
	onVisitLine(node) {
		if (node.children.length === 0) {
			node.children = [{ type: 'text', value: ' ' }];
		}
	}
};

const processor = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkRehype, { allowDangerousHtml: true })
	.use(rehypeRaw)
	.use(rehypeSlug)
	.use(rehypePrettyCode, prettyCodeOptions)
	.use(rehypeAutolinkHeadings, {
		behavior: 'wrap',
		properties: {
			className: ['subheading-anchor'],
			ariaLabel: 'Link to section'
		}
	})
	.use(rehypePortfolioMarkup)
	.use(rehypeStringify, { allowDangerousHtml: true });

export async function renderMarkdownPost(source: string): Promise<{
	html: string;
	toc: PostTocItem[];
}> {
	const file = await processor.process(source);
	const html = String(file);
	const flat = parseToc(html).map((item) => ({
		id: item.id,
		depth: item.depth,
		value: item.text
	}));
	return { html, toc: buildTocTree(flat) };
}
