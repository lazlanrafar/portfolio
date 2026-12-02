import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({
				runtime: 'nodejs22.x'
			})
		})
	],
	resolve: {
		alias: {
			'#lib': decodeURIComponent(new URL('./src/lib', import.meta.url).pathname)
		}
	}
});
