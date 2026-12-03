/**
 * KadoCMS client for projects (server-side only; the API key never reaches the browser).
 * Includes TTL caching + in-flight deduplication matching Next.js `revalidate: 3600`.
 */
import { KADOCMS_API_KEY, KADOCMS_URL } from '$app/env/private';
import { DEFAULT_LOCALE, type Locale } from '#lib/utils/i18n.js';
import type { Project, ProjectImage, ProjectLink, TocItem } from '#lib/types/index.js';

interface Entry {
	document_id: string;
	slug: string;
	title: string;
	description?: RichNode | null;
	thumbnail?: string | null;
	gallery?: { image?: string | null; caption?: string | null }[] | null;
	start_date?: string | null;
	end_date?: string | null;
	links?: { label?: string; url?: string }[] | null;
	tech_stack?: { name?: string; category?: string }[] | null;
	skills?: string[] | null;
	project_url?: string | null;
	github_url?: string | null;
	seo?: {
		meta_title?: string;
		meta_description?: string;
		share_image?: string | null;
	} | null;
	updated_at: string;
}

interface ListResponse {
	data: Entry[];
	meta: { pagination: { total: number } };
}

export interface RichNode {
	type: string;
	text?: string;
	attrs?: Record<string, unknown>;
	marks?: { type: string; attrs?: Record<string, unknown> }[];
	content?: RichNode[];
}

const CACHE_TTL_MS = 3600 * 1000;
const BLUR_TTL_MS = 86400 * 1000;

interface CacheEntry<T> {
	value: T;
	expiresAt: number;
}

const responseCache = new Map<string, CacheEntry<unknown>>();
const inflight = new Map<string, Promise<unknown>>();

function getConfig() {
	const apiKey = KADOCMS_API_KEY ?? '';
	const baseUrl = (KADOCMS_URL ?? '').replace(/\/$/, '');
	return { apiKey, baseUrl };
}

function cached<T>(key: string, ttlMs: number, loader: () => Promise<T>): Promise<T> {
	const hit = responseCache.get(key);
	if (hit && hit.expiresAt > Date.now()) {
		return Promise.resolve(hit.value as T);
	}
	const pending = inflight.get(key);
	if (pending) return pending as Promise<T>;

	const promise = loader()
		.then((value) => {
			responseCache.set(key, { value, expiresAt: Date.now() + ttlMs });
			inflight.delete(key);
			return value;
		})
		.catch((err) => {
			inflight.delete(key);
			throw err;
		});

	inflight.set(key, promise);
	return promise;
}

export async function fetchKado<T>(
	path: string,
	params: Record<string, string>,
	lang: Locale = DEFAULT_LOCALE
): Promise<T> {
	const { apiKey, baseUrl } = getConfig();
	const url = new URL(`${baseUrl}/api/v1/${path}`);
	Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
	if (lang !== DEFAULT_LOCALE) {
		url.searchParams.set('locale', lang);
		url.searchParams.set('fallback_locale', DEFAULT_LOCALE);
	}

	const cacheKey = url.toString();
	return cached<T>(cacheKey, CACHE_TTL_MS, async () => {
		const res = await fetch(cacheKey, {
			headers: { Authorization: `Bearer ${apiKey}` }
		});
		if (res.status === 422 && lang !== DEFAULT_LOCALE) {
			const body = await res.json().catch(() => null);
			if (body?.details?.path === 'locale') {
				console.warn(`KadoCMS: locale ${lang} is not enabled, reading ${DEFAULT_LOCALE}`);
				return fetchKado<T>(path, params, DEFAULT_LOCALE);
			}
			throw new Error(`KadoCMS error 422: ${JSON.stringify(body)}`);
		}
		if (!res.ok) {
			throw new Error(`KadoCMS error ${res.status}: ${await res.text()}`);
		}
		return res.json() as Promise<T>;
	});
}

/** A media id as an image URL, resized by KadoCMS (WebP, at most `width` wide). */
export function mediaUrl(id: string, width = 1280): string {
	const { baseUrl } = getConfig();
	return `${baseUrl}/media/${encodeURIComponent(id)}?w=${width}&format=webp`;
}

const image = (id?: string | null, width?: number): ProjectImage | undefined =>
	id ? { url: mediaUrl(id, width) } : undefined;

/** A 64px-wide, low-quality WebP of the image as a data URL (~1 KB) for blur placeholder. */
export async function blurFor(id: string): Promise<string | undefined> {
	const { baseUrl } = getConfig();
	const url = `${baseUrl}/media/${encodeURIComponent(id)}?w=64&format=webp&q=40`;
	return cached<string | undefined>(`blur:${url}`, BLUR_TTL_MS, async () => {
		try {
			const res = await fetch(url, { signal: AbortSignal.timeout(1500) });
			if (!res.ok) return undefined;
			const bytes = new Uint8Array(await res.arrayBuffer());
			let binary = '';
			for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
			return `data:image/webp;base64,${btoa(binary)}`;
		} catch {
			return undefined;
		}
	});
}

export async function withProjectBlur(p: Project, thumbnailId?: string | null): Promise<Project> {
	if (!p.thumbnail || !thumbnailId) return p;
	const blurDataURL = await blurFor(thumbnailId);
	return blurDataURL ? { ...p, thumbnail: { ...p.thumbnail, blurDataURL } } : p;
}

function toProject(e: Entry, thumbnailWidth = 1280): Project {
	const links: ProjectLink[] = (e.links ?? [])
		.filter((l): l is ProjectLink => !!l.label && !!l.url)
		.map(({ label, url }) => ({ label, url }));
	if (!links.length) {
		if (e.project_url) links.push({ label: 'Live site', url: e.project_url });
		if (e.github_url) links.push({ label: 'Source code', url: e.github_url });
	}
	const tech = (e.tech_stack ?? [])
		.map((t) => t.name)
		.filter((n): n is string => !!n);
	return {
		id: e.slug,
		title: e.title,
		description: renderRichText(e.description),
		thumbnail: image(e.thumbnail, thumbnailWidth),
		gallery: (e.gallery ?? [])
			.filter((g) => !!g.image)
			.map((g) => ({
				image: image(g.image)!,
				caption: g.caption ?? undefined
			})),
		start_date: e.start_date ?? undefined,
		end_date: e.end_date ?? undefined,
		links,
		skills: tech.length ? tech : (e.skills ?? []),
		seo: e.seo
			? {
					title: e.seo.meta_title || undefined,
					description: e.seo.meta_description || undefined,
					image: image(e.seo.share_image)
				}
			: undefined,
		updatedAt: e.updated_at
	};
}

/** Newest project first (start date); undated projects follow in English creation order. */
export async function getProjects(
	lang: Locale,
	limit = 100,
	options?: { withBlur?: boolean; thumbnailWidth?: number; blurLimit?: number }
): Promise<Project[]> {
	const { withBlur = true, thumbnailWidth = 640, blurLimit = limit } = options ?? {};
	const list = (l: Locale) =>
		fetchKado<ListResponse>('content/project', { page_size: '100', sort: 'created_at:desc' }, l);
	let entries = (await list(lang)).data;
	if (lang !== DEFAULT_LOCALE) {
		const order = new Map((await list(DEFAULT_LOCALE)).data.map((e, i) => [e.document_id, i]));
		entries = [...entries].sort(
			(a, b) =>
				(order.get(a.document_id) ?? Infinity) - (order.get(b.document_id) ?? Infinity)
		);
	}
	entries = [...entries].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
	const sliced = entries.slice(0, limit);
	return Promise.all(
		sliced.map((e, idx) => {
			const proj = toProject(e, thumbnailWidth);
			return withBlur && idx < blurLimit ? withProjectBlur(proj, e.thumbnail) : proj;
		})
	);
}

/** One project by its slug; throws when there is none. */
export async function getProject(slug: string, lang: Locale): Promise<Project> {
	const data = await fetchKado<ListResponse>(
		'content/project',
		{ 'filters[slug]': slug, page_size: '1' },
		lang
	);
	const entry = data.data[0];
	if (!entry) throw new Error(`KadoCMS: no project "${slug}"`);
	return withProjectBlur(toProject(entry, 1280), entry.thumbnail);
}

// ---- Rich text (document tree) to HTML ----

const escapeHtml = (s: string) =>
	s
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');

const plainText = (n: RichNode): string =>
	n.type === 'text' ? (n.text ?? '') : (n.content ?? []).map(plainText).join('');

const headingId = (text: string) =>
	text
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.normalize('NFC')
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-+|-+$/g, '') || 'section';

const safeHref = (href: unknown) =>
	typeof href === 'string' && /^(https?:|mailto:|\/|#)/.test(href) ? href : null;

function renderText(n: RichNode): string {
	let html = escapeHtml(n.text ?? '');
	for (const mark of n.marks ?? []) {
		if (mark.type === 'bold') html = `<strong>${html}</strong>`;
		else if (mark.type === 'italic') html = `<em>${html}</em>`;
		else if (mark.type === 'underline') html = `<u>${html}</u>`;
		else if (mark.type === 'strike') html = `<s>${html}</s>`;
		else if (mark.type === 'code') html = `<code>${html}</code>`;
		else if (mark.type === 'link') {
			const href = safeHref(mark.attrs?.href);
			if (href) {
				const external = /^https?:/.test(href);
				html = `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${html}</a>`;
			}
		}
	}
	return html;
}

export function renderRichText(doc?: RichNode | null): string {
	const used = new Map<string, number>();
	const uniqueId = (text: string) => {
		const base = headingId(text);
		const n = used.get(base) ?? 0;
		used.set(base, n + 1);
		return n ? `${base}-${n + 1}` : base;
	};
	const inner = (n: RichNode) => (n.content ?? []).map(render).join('');
	function render(n: RichNode): string {
		switch (n.type) {
			case 'doc':
				return inner(n);
			case 'text':
				return renderText(n);
			case 'paragraph':
				return `<p>${inner(n)}</p>`;
			case 'heading': {
				const level = Math.min(6, Math.max(1, Number(n.attrs?.level) || 2));
				return `<h${level} id="${uniqueId(plainText(n))}">${inner(n)}</h${level}>`;
			}
			case 'bulletList':
				return `<ul>${inner(n)}</ul>`;
			case 'orderedList':
				return `<ol>${inner(n)}</ol>`;
			case 'listItem':
				return `<li>${inner(n)}</li>`;
			case 'blockquote':
				return `<blockquote>${inner(n)}</blockquote>`;
			case 'codeBlock':
				return `<pre><code>${escapeHtml(plainText(n))}</code></pre>`;
			case 'horizontalRule':
				return '<hr />';
			case 'hardBreak':
				return '<br />';
			case 'image': {
				const src = safeHref(n.attrs?.src);
				return src
					? `<img src="${escapeHtml(src)}" alt="${escapeHtml(String(n.attrs?.alt ?? ''))}" loading="lazy" />`
					: '';
			}
			default:
				return inner(n);
		}
	}
	return doc ? render(doc) : '';
}

// ---- Table of contents ----

function decodeEntities(str: string): string {
	return str
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&nbsp;/g, ' ');
}

export function parseToc(html: string): TocItem[] {
	const regex = /<h([2-4])[^>]*id="([^"]+)"[^>]*>(.*?)<\/h[2-4]>/gi;
	const items: TocItem[] = [];
	let match;
	while ((match = regex.exec(html)) !== null) {
		items.push({
			depth: parseInt(match[1], 10),
			id: match[2],
			text: decodeEntities(match[3].replace(/<[^>]+>/g, '').trim())
		});
	}
	return items;
}
