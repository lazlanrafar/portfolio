/**
 * /llms.txt: Markdown index of the site for AI assistants and answer engines (llmstxt.org),
 * built from KadoCMS content.
 */
import type { RequestHandler } from './$types';
import { SITE_CONFIG } from '#lib/constants/site-config.js';
import { getProjects } from '#lib/server/kadocms.js';
import { getAllPosts } from '#lib/server/posts.js';
import { getProfile } from '#lib/server/profile.js';
import { absoluteUrl } from '#lib/utils/seo.js';

function summary(html: string, max = 200): string {
	const text = html
		.replace(/<[^>]+>/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/\s+/g, ' ')
		.trim();
	if (text.length <= max) return text;
	return `${text.slice(0, max).replace(/\s+\S*$/, '')}…`;
}

export const GET: RequestHandler = async () => {
	const [profile, projects, posts] = await Promise.all([
		getProfile('en'),
		getProjects('en', 100, { withBlur: false }),
		getAllPosts('en')
	]);

	const longBio = summary(profile.longBio, 1000);
	const rest = longBio.startsWith(profile.bio) ? longBio.slice(profile.bio.length).trim() : longBio;

	const lines = [
		`# ${profile.name}`,
		'',
		`> ${profile.bio} Based in ${profile.location}.`,
		'',
		...(rest ? [rest, ''] : []),
		'## Pages',
		'',
		`- [About](${absoluteUrl('/about')}): experience, education, skills and tools.`,
		`- [Projects](${absoluteUrl('/projects')}): ${projects.length} web and mobile projects.`,
		`- [Blog](${absoluteUrl('/blog')}): articles on code, design and software engineering.`,
		`- [Contact](${absoluteUrl('/contact')}): email ${profile.email} and social profiles.`,
		'',
		`Every page is also in Indonesian under ${absoluteUrl('/id')} and in Japanese under ${absoluteUrl('/ja')}.`,
		'',
		'## Experience',
		'',
		...profile.experience.map((x) => `- ${x.role}, ${x.company} (${x.period}): ${x.description}`),
		'',
		'## Skills',
		'',
		...profile.skillCategories.map((c) => `- ${c.name}: ${c.skills.join(', ')}`),
		'',
		'## Projects',
		'',
		...projects.map((p) => {
			const tech = p.skills.length ? ` Built with ${p.skills.join(', ')}.` : '';
			return `- [${p.title}](${absoluteUrl(`/projects/${p.id}`)}): ${summary(p.seo?.description ?? p.description)}${tech}`;
		}),
		...(posts.length
			? [
					'',
					'## Blog',
					'',
					...posts.map(
						(p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`
					)
				]
			: []),
		'',
		'## Profiles',
		'',
		...profile.socials.map((s) => `- [${s.label}](${s.url})`),
		'',
		`Site: ${SITE_CONFIG.url}`,
		''
	];

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
		}
	});
};
