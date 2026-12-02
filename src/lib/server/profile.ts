/**
 * The site owner's profile from KadoCMS (content type `profile`, one entry).
 */
import { fetchKado, mediaUrl, renderRichText, type RichNode } from '#lib/server/kadocms.js';
import { getDictionary } from '#lib/utils/dictionary.js';
import { INTL_LOCALE, type Locale } from '#lib/utils/i18n.js';
import type { Profile } from '#lib/types/index.js';

type Item<T> = T & { __id?: string };

interface ProfileEntry {
	name: string;
	role: string;
	bio: string;
	long_bio?: RichNode | null;
	location?: string | null;
	email?: string | null;
	socials?: Item<{ label: string; url: string }>[] | null;
	process?: Item<{ name: string; description: string }>[] | null;
	skills?: Item<{ name: string; category?: string | null }>[] | null;
	tech_icons?: Item<{ name: string; icon: string }>[] | null;
	experience?:
		| Item<{
				role: string;
				company: string;
				start_date: string;
				end_date?: string | null;
				description?: string | null;
				country?: string | null;
		  }>[]
		| null;
	education?:
		| Item<{
				institution: string;
				area?: string | null;
				degree?: string | null;
				start_date?: string | null;
				end_date?: string | null;
				gpa?: string | null;
				url?: string | null;
				country?: string | null;
		  }>[]
		| null;
	awards?: Item<{ title: string; awarder?: string | null; year?: number | null }>[] | null;
	workstation?: Item<{ name: string; category: string }>[] | null;
	inspiration?: Item<{ name: string; url: string; category: string }>[] | null;
	bookmarks?: Item<{ title: string; url: string; description?: string | null }>[] | null;
	seo?: {
		meta_title?: string;
		meta_description?: string;
		share_image?: string | null;
	} | null;
	updated_at: string;
}

function flag(code?: string | null): string {
	if (!code || !/^[A-Z]{2}$/.test(code)) return '🌐';
	return String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

const monthYear = (lang: Locale) => (iso: string) =>
	new Date(iso).toLocaleDateString(INTL_LOCALE[lang], {
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	});

const year = (iso: string) => String(new Date(iso).getUTCFullYear());

function period(
	start: string | null | undefined,
	end: string | null | undefined,
	fmt: (iso: string) => string,
	present: string
) {
	if (!start) return end ? fmt(end) : '';
	return `${fmt(start)} — ${end ? fmt(end) : present}`;
}

function groupBy<T>(items: T[], key: (item: T) => string): [string, T[]][] {
	const groups = new Map<string, T[]>();
	for (const item of items) {
		const k = key(item);
		groups.set(k, [...(groups.get(k) ?? []), item]);
	}
	return [...groups];
}

function toProfile(e: ProfileEntry, lang: Locale): Profile {
	const dict = getDictionary(lang);
	const categories: Record<string, string> = dict.profile.categories;
	const inspiration: Record<string, string> = dict.about.inspirationCategories;
	const present = dict.profile.present;
	const socials = (e.socials ?? []).map(({ label, url }) => ({ label, url }));

	return {
		name: e.name,
		role: e.role,
		bio: e.bio,
		longBio: renderRichText(e.long_bio),
		location: e.location ?? '',
		email: e.email ?? '',
		socials,
		social: Object.fromEntries(socials.map((s) => [s.label.toLowerCase(), s.url])),
		processItems: (e.process ?? []).map(({ name, description }) => ({
			name,
			description
		})),
		skillCategories: groupBy(e.skills ?? [], (s) => s.category ?? 'Other').map(
			([category, skills]) => ({
				name: categories[category] ?? category,
				skills: skills.map((s) => s.name)
			})
		),
		techItems: (e.tech_icons ?? []).map((t) => ({ id: t.icon, name: t.name })),
		experience: (e.experience ?? []).map((x) => ({
			role: x.role,
			company: x.company,
			period: period(x.start_date, x.end_date, monthYear(lang), present),
			current: !x.end_date,
			description: x.description ?? '',
			country: flag(x.country)
		})),
		education: (e.education ?? []).map((x) => ({
			institution: x.institution,
			area: x.area ?? '',
			degree: x.degree ?? '',
			period: period(x.start_date, x.end_date, year, present),
			gpa: x.gpa ?? '',
			url: x.url ?? '',
			country: flag(x.country)
		})),
		awards: (e.awards ?? []).map((a) => ({
			title: a.title,
			awarder: a.awarder ?? '',
			year: a.year ? String(a.year) : ''
		})),
		workstationItems: groupBy(e.workstation ?? [], (t) => t.category).map(([category, tools]) => ({
			category,
			items: tools.map((t) => t.name)
		})),
		inspirationItems: groupBy(e.inspiration ?? [], (i) => i.category).map(([category, people]) => ({
			category: inspiration[category] ?? category,
			items: people.map((p) => ({ name: p.name, href: p.url }))
		})),
		bookmarkItems: (e.bookmarks ?? []).map((b) => ({
			title: b.title,
			href: b.url,
			description: b.description ?? ''
		})),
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

export async function getProfile(lang: Locale): Promise<Profile> {
	const data = await fetchKado<{ data: ProfileEntry[] }>(
		'content/profile',
		{ page_size: '1' },
		lang
	);
	const entry = data.data[0];
	if (!entry) throw new Error('KadoCMS: no published profile');
	return toProfile(entry, lang);
}
