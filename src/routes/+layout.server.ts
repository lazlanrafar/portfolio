import { NEXT_PUBLIC_GA_ID } from '$app/env/private';
import { PUBLIC_GA_ID } from '$app/env/public';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => {
	return {
		gaId: PUBLIC_GA_ID || NEXT_PUBLIC_GA_ID || ''
	};
};
