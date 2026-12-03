<script lang="ts">
	import { cn } from '#lib/utils/cn.js';

	let {
		src,
		alt,
		blurDataURL,
		priority = false,
		class: className = ''
	}: {
		src: string;
		alt: string;
		blurDataURL?: string;
		priority?: boolean;
		class?: string;
	} = $props();

	let loaded = $state(false);
</script>

<div
	class="relative h-full w-full overflow-hidden bg-muted"
	style={blurDataURL && !loaded
		? `background-image: url("${blurDataURL}"); background-size: cover; background-position: center;`
		: undefined}
>
	<img
		{src}
		{alt}
		width="640"
		height="360"
		loading={priority ? 'eager' : 'lazy'}
		decoding={priority ? 'sync' : 'async'}
		fetchpriority={priority ? 'high' : 'auto'}
		onload={() => (loaded = true)}
		class={cn('h-full w-full object-cover', className)}
	/>
</div>
