/** The site itself. The owner's profile (bio, socials, experience, skills) lives in KadoCMS: see src/lib/server/profile.ts. */
export const SITE_CONFIG = {
	name: 'Azlan Rafar',
	url: 'https://lazlanrafar.com',
	defaultImage: '/opengraph-image.png',
	avatarUrl: 'https://github.com/lazlanrafar.png',
	keywords: [
		'software engineer',
		'full-stack engineer',
		'frontend developer',
		'React developer',
		'Svelte developer',
		'Vue.js developer',
		'Node.js developer',
		'Laravel developer',
		'web development',
		'Bali',
		'Indonesia',
		'Next.js',
		'SvelteKit',
		'TypeScript'
	]
} as const;

/** The site's pages, in menu order; labels come from the dictionary (nav.<key>). */
export const NAV_LINKS = [
	{ href: '/', key: 'home' },
	{ href: '/about', key: 'about' },
	{ href: '/projects', key: 'projects' },
	{ href: '/blog', key: 'blog' },
	{ href: '/contact', key: 'contact' }
] as const;
