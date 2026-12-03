import type { RequestHandler } from './$types';
import { SITE_CONFIG } from '#lib/constants/site-config.js';

export const GET: RequestHandler = () => {
	const body = [`User-agent: *`, `Allow: /`, ``, `Sitemap: ${SITE_CONFIG.url}/sitemap.xml`, ``].join(
		'\n'
	);

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=86400'
		}
	});
};
