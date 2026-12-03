<script lang="ts">
	import { useTheme } from '#lib/context/theme.svelte.js';
	import { cn } from '#lib/utils/cn.js';

	const THEMED_ICONS = new Set([
		'astro',
		'aws',
		'drizzle',
		'express',
		'github',
		'go',
		'markdown',
		'motion',
		'prisma',
		'shadcn',
		'sketch',
		'swr',
		'vercel',
		'zed'
	]);

	let { id, class: className = '' }: { id: string; class?: string } = $props();

	const theme = useTheme();
	const src = $derived.by(() => {
		const key = id.toLowerCase();
		if (THEMED_ICONS.has(key)) {
			return `/icons/tech/${key}-${theme.current === 'dark' ? 'dark' : 'light'}.svg`;
		}
		return `/icons/tech/${key}.svg`;
	});
</script>

<img {src} alt={id} width="12" height="12" class={cn('size-3', className)} loading="lazy" decoding="async" />
