import { defineParams } from '@sveltejs/kit/params';

/** Non-default locale prefixes; English is served at the root without prefix. */
export const params = defineParams({
	locale: (param) => (param === 'id' || param === 'ja' ? param : undefined)
});
