<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cn } from '#lib/utils/cn.js';
	import type { PostTocItem, TocItem } from '#lib/types/index.js';

	let {
		items,
		title,
		class: className = ''
	}: {
		items: (TocItem | PostTocItem)[];
		title: string;
		class?: string;
	} = $props();

	let activeId = $state<string | null>(null);
	let isDesktop = $state(false);
	let isMounted = $state(false);

	onMount(() => {
		const mq = window.matchMedia('(min-width: 768px)');
		isDesktop = mq.matches;
		isMounted = true;

		const onChange = (e: MediaQueryListEvent) => {
			isDesktop = e.matches;
		};
		mq.addEventListener('change', onChange);

		const onScroll = () => {
			const headings = Array.from(
				document.querySelectorAll<HTMLElement>('h2[id], h3[id], h4[id]')
			);
			const scrollY = window.scrollY + window.innerHeight / 3;
			let current: string | null = null;
			for (const el of headings) {
				if (el.offsetTop <= scrollY) current = el.id;
				else break;
			}
			activeId = current;
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

		return () => {
			mq.removeEventListener('change', onChange);
			window.removeEventListener('scroll', onScroll);
		};
	});

	function scrollTo(id: string) {
		const el = document.getElementById(id);
		if (!el) return;
		const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight / 3;
		window.scrollTo({ top: y, behavior: 'smooth' });
	}

	function labelOf(item: TocItem | PostTocItem): string {
		return 'text' in item ? item.text : item.value;
	}

	function childrenOf(item: TocItem | PostTocItem): PostTocItem[] {
		return 'children' in item && item.children ? item.children : [];
	}
</script>

{#snippet tocList(nodes: (TocItem | PostTocItem)[])}
	{#each nodes as item (item.id)}
		{@const isActive = activeId === item.id}
		{@const kids = childrenOf(item)}
		<li>
			<button
				type="button"
				onclick={() => scrollTo(item.id)}
				class={cn(
					'hover:text-foreground block w-full cursor-pointer text-left text-xs leading-snug font-medium break-words transition-colors duration-300 lg:text-sm',
					item.depth === 3 && 'pl-3',
					item.depth === 4 && 'pl-6',
					isActive ? 'text-foreground' : 'text-muted-foreground'
				)}
			>
				{labelOf(item)}
			</button>
			{#if kids.length > 0}
				<ul class="mt-2 w-fit space-y-2">
					{@render tocList(kids)}
				</ul>
			{/if}
		</li>
	{/each}
{/snippet}

{#if isMounted && isDesktop && items.length > 0}
	<aside
		in:fly={{ y: -20, duration: 300 }}
		class={cn('sticky top-16 left-8 h-fit w-44 shrink-0 lg:left-16 lg:w-48', className)}
	>
		<h3 class="mb-3 text-sm font-semibold tracking-wide lg:text-base lg:text-nowrap">
			{title}
		</h3>
		<nav>
			<ul class="space-y-2">
				{@render tocList(items)}
			</ul>
		</nav>
	</aside>
{/if}
