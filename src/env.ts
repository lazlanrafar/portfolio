import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	KADOCMS_URL: {
		description: 'KadoCMS base URL'
	},
	KADOCMS_API_KEY: {
		description: 'KadoCMS Delivery API bearer token'
	},
	PUBLIC_GA_ID: {
		public: true,
		schema: (value) => value ?? '',
		description: 'Optional Google Analytics measurement ID'
	},
	NEXT_PUBLIC_GA_ID: {
		schema: (value) => value ?? '',
		description: 'Legacy Google Analytics measurement ID fallback'
	}
});
