import type en from '#lib/dictionaries/en.json';

export const LOCALES = ['en', 'id', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];
export type Dictionary = typeof en;

export interface NavItem {
	href: string;
	label: string;
}

export interface SocialLink {
	label: string;
	url: string;
}

export interface Profile {
	name: string;
	role: string;
	bio: string;
	longBio: string;
	location: string;
	email: string;
	socials: SocialLink[];
	social: Record<string, string | undefined>;
	processItems: { name: string; description: string }[];
	skillCategories: { name: string; skills: string[] }[];
	techItems: { id: string; name: string }[];
	experience: {
		role: string;
		company: string;
		period: string;
		current: boolean;
		description: string;
		country: string;
	}[];
	education: {
		institution: string;
		area: string;
		degree: string;
		period: string;
		gpa: string;
		url: string;
		country: string;
	}[];
	awards: { title: string; awarder: string; year: string }[];
	workstationItems: { category: string; items: string[] }[];
	inspirationItems: {
		category: string;
		items: { name: string; href: string }[];
	}[];
	bookmarkItems: { title: string; href: string; description: string }[];
	seo?: { title?: string; description?: string; image?: string };
	updatedAt: string;
}

export interface ProjectImage {
	url: string;
	blurDataURL?: string;
}

export interface ProjectLink {
	label: string;
	url: string;
}

export interface Project {
	id: string;
	title: string;
	description: string;
	thumbnail?: ProjectImage;
	gallery: { image: ProjectImage; caption?: string }[];
	start_date?: string;
	end_date?: string;
	links: ProjectLink[];
	skills: string[];
	seo?: { title?: string; description?: string; image?: ProjectImage };
	updatedAt: string;
}

export interface TocItem {
	id: string;
	depth: number;
	text: string;
}

export interface PostTocItem {
	id: string;
	depth: number;
	value: string;
	children?: PostTocItem[];
}

export interface Post {
	slug: string;
	title: string;
	description: string;
	date: string;
	tags: string[];
	published: boolean;
	image: string;
	imageBlur?: string;
	toc: PostTocItem[];
	/** Raw markdown/MDX source from KadoCMS rich text */
	content: string;
	/** Rendered HTML (Shiki dual-theme + heading anchors) */
	html: string;
	seo?: { title?: string; description?: string; image?: string };
	updatedAt: string;
}

export interface FilterLabels {
	search: string;
	clearSearch: string;
	all: string;
	more: string;
	less: string;
	count: string;
	countOf: string;
	noMatch: string;
	clear: string;
	group: string;
	noun: string;
	nounOne: string;
}

export interface PageMeta {
	title: string;
	description: string;
	canonical: string;
	alternates: Record<string, string>;
	ogLocale: string;
	ogAlternateLocales: string[];
	ogType: 'website' | 'article';
	image: string;
	imageAlt?: string;
	imageWidth?: number;
	imageHeight?: number;
	article?: {
		publishedTime: string;
		modifiedTime?: string;
		authors: string[];
		tags?: string[];
	};
}
