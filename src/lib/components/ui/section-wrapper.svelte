<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { cn } from '#lib/utils/cn.js';

	let {
		id,
		class: className = '',
		disableAnimation = false,
		children
	}: {
		id?: string;
		class?: string;
		disableAnimation?: boolean;
		children: Snippet;
	} = $props();

	let sectionEl: HTMLElement | undefined = $state();
	let isInView = $state(false);

	const revealed = $derived(disableAnimation || isInView);

	onMount(() => {
		if (disableAnimation) return;

		if (window.matchMedia('(max-width: 768px)').matches) {
			isInView = true;
			return;
		}

		if (!sectionEl) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					isInView = true;
					observer.disconnect();
				}
			},
			{ rootMargin: '-50px', threshold: 0 }
		);

		observer.observe(sectionEl);
		return () => observer.disconnect();
	});
</script>

<section
	bind:this={sectionEl}
	{id}
	data-stagger={!disableAnimation ? 'true' : undefined}
	data-in-view={revealed ? 'true' : 'false'}
	class={cn('section-stagger flex h-auto w-full grow flex-col', className)}
>
	{@render children()}
</section>

<style>
	.section-stagger > :global(*) {
		width: 100%;
		max-width: 42rem;
	}

	@media (min-width: 768px) {
		.section-stagger[data-stagger='true'] > :global(*) {
			transition-property: transform, opacity, filter;
			transition-duration: 400ms;
			transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
		}

		.section-stagger[data-stagger='true'][data-in-view='false'] > :global(*) {
			transform: translateY(1rem);
			opacity: 0;
			filter: blur(4px);
		}

		.section-stagger[data-stagger='true'][data-in-view='true'] > :global(*) {
			transform: translateY(0);
			opacity: 1;
			filter: blur(0);
		}

		.section-stagger[data-stagger='true'] > :global(*:nth-child(1)) {
			transition-delay: 0.1s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(2)) {
			transition-delay: 0.18s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(3)) {
			transition-delay: 0.26s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(4)) {
			transition-delay: 0.34s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(5)) {
			transition-delay: 0.42s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(6)) {
			transition-delay: 0.5s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(7)) {
			transition-delay: 0.58s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(8)) {
			transition-delay: 0.66s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(9)) {
			transition-delay: 0.74s;
		}
		.section-stagger[data-stagger='true'] > :global(*:nth-child(10)) {
			transition-delay: 0.82s;
		}
	}
</style>
