/**
 * Blog posts from KadoCMS (content type `post`).
 */
import { blurFor, fetchKado, mediaUrl, type RichNode } from '#lib/server/kadocms.js';
import { renderMarkdownPost } from '#lib/server/markdown.js';
import type { Locale, Post } from '#lib/types/index.js';

interface PostEntry {
	slug: string;
	title: string;
	description?: string | null;
	date: string;
	tags?: string[] | null;
	cover?: string | null;
	body?: RichNode | null;
	seo?: {
		meta_title?: string;
		meta_description?: string;
		share_image?: string | null;
	} | null;
	updated_at: string;
}

const escapeText = (s: string) => s.replace(/([\\`*_[\]<>{}|~])/g, '\\$1');

function codeSpan(text: string): string {
	const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((r) => r.length));
	const fence = '`'.repeat(longest + 1);
	const pad = text.startsWith('`') || text.endsWith('`') ? ' ' : '';
	return `${fence}${pad}${text}${pad}${fence}`;
}

function inline(nodes: RichNode[] = []): string {
	return nodes
		.map((n) => {
			if (n.type === 'hardBreak') return '  \n';
			if (n.type !== 'text') return inline(n.content);
			const marks = n.marks ?? [];
			if (marks.some((m) => m.type === 'code')) {
				const code = codeSpan(n.text ?? '');
				const link = marks.find((m) => m.type === 'link');
				return link ? `[${code}](${String(link.attrs?.href ?? '')})` : code;
			}
			let out = escapeText(n.text ?? '');
			for (const m of marks) {
				if (m.type === 'bold') out = `**${out}**`;
				else if (m.type === 'italic') out = `_${out}_`;
				else if (m.type === 'strike') out = `~~${out}~~`;
				else if (m.type === 'link') out = `[${out}](${String(m.attrs?.href ?? '')})`;
			}
			return out;
		})
		.join('');
}

const indent = (text: string, prefix: string) =>
	text
		.split('\n')
		.map((line, i) => (i === 0 || !line ? line : prefix + line))
		.join('\n');

function blocks(nodes: RichNode[] = []): string {
	return nodes.map(block).filter(Boolean).join('\n\n');
}

function block(n: RichNode): string {
	switch (n.type) {
		case 'paragraph':
			return inline(n.content);
		case 'heading':
			return `${'#'.repeat(Math.min(6, Math.max(1, Number(n.attrs?.level) || 2)))} ${inline(n.content)}`;
		case 'blockquote':
			return blocks(n.content)
				.split('\n')
				.map((line) => (line ? `> ${line}` : '>'))
				.join('\n');
		case 'codeBlock': {
			const text = (n.content ?? []).map((c) => c.text ?? '').join('');
			const fence = '`'.repeat(
				Math.max(3, ...(text.match(/`+/g) ?? []).map((r) => r.length + 1))
			);
			return `${fence}${n.attrs?.language ? String(n.attrs.language) : ''}\n${text}\n${fence}`;
		}
		case 'bulletList':
			return (n.content ?? []).map((li) => `- ${indent(blocks(li.content), '  ')}`).join('\n');
		case 'orderedList': {
			const start = Number(n.attrs?.start) || 1;
			return (n.content ?? [])
				.map((li, i) => `${start + i}. ${indent(blocks(li.content), '   ')}`)
				.join('\n');
		}
		case 'horizontalRule':
			return '---';
		case 'youtube': {
			const src = String(n.attrs?.src ?? '');
			return src.startsWith('https://www.youtube')
				? `<iframe allowfullscreen style="aspect-ratio: 16 / 9; width: 100%; border: 0;" src="${src}" loading="lazy"></iframe>`
				: '';
		}
		case 'image': {
			const src = String(n.attrs?.src ?? '');
			return src ? `![${escapeText(String(n.attrs?.alt ?? ''))}](${src})` : '';
		}
		default:
			return blocks(n.content);
	}
}

export function richTextToMarkdown(doc?: RichNode | null): string {
	return doc ? blocks(doc.content) + '\n' : '';
}

async function toPost(e: PostEntry, renderBody: boolean): Promise<Post> {
	const content = renderBody ? richTextToMarkdown(e.body) : '';
	const [imageBlur, rendered] = await Promise.all([
		e.cover ? blurFor(e.cover) : Promise.resolve(undefined),
		renderBody ? renderMarkdownPost(content) : Promise.resolve({ html: '', toc: [] })
	]);

	return {
		slug: e.slug,
		title: e.title,
		description: e.description ?? '',
		date: e.date,
		tags: e.tags ?? [],
		published: true,
		image: e.cover ? mediaUrl(e.cover, renderBody ? 1280 : 640) : '',
		imageBlur,
		toc: rendered.toc,
		content,
		html: rendered.html,
		seo: e.seo
			? {
					title: e.seo.meta_title || undefined,
					description: e.seo.meta_description || undefined,
					image: e.seo.share_image ? mediaUrl(e.seo.share_image) : undefined
				}
			: undefined,
		updatedAt: e.updated_at
	};
}

/** Published posts list, newest first by date (skips Shiki body compilation for speed). */
export async function getAllPosts(lang: Locale): Promise<Post[]> {
	const data = await fetchKado<{ data: PostEntry[] }>(
		'content/post',
		{ page_size: '100', sort: 'date:desc' },
		lang
	);
	return Promise.all(data.data.map((entry) => toPost(entry, false)));
}

export async function getPost(slug: string, lang: Locale): Promise<Post | undefined> {
	const data = await fetchKado<{ data: PostEntry[] }>(
		'content/post',
		{ 'filters[slug]': slug, page_size: '1' },
		lang
	);
	return data.data[0] ? toPost(data.data[0], true) : undefined;
}
