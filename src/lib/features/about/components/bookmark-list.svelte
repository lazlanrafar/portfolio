<script lang="ts">
	import { fade } from 'svelte/transition';
	import Icon from '#lib/components/ui/icon.svelte';
	import { cn } from '#lib/utils/cn.js';

	interface Bookmark {
		title: string;
		href: string;
		description: string;
	}

	const ITEMS_PER_PAGE = 3;

	let {
		items,
		labels
	}: {
		items: Bookmark[];
		labels: { previous: string; next: string; link: string };
	} = $props();

	let currentPage = $state(0);
	const totalPages = $derived(Math.ceil(items.length / ITEMS_PER_PAGE));
	const paginatedItems = $derived(
		items.slice(currentPage * ITEMS_PER_PAGE, (currentPage + 1) * ITEMS_PER_PAGE)
	);
</script>

<div class="w-full space-y-4">
	<div class="group/book relative min-h-[160px] space-y-2">
		{#key currentPage}
			<div in:fade={{ duration: 180 }} class="space-y-2">
				{#each paginatedItems as item (item.href)}
					<a
						href={item.href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={labels.link.replace('{title}', item.title)}
						class="group/mark text-foreground group-hover/book:text-muted-foreground flex w-fit items-start gap-x-3 py-1 transition-colors hover:text-foreground!"
					>
						<Icon
							name="arrow-right"
							class="mt-[5px] size-3 shrink-0 transition-transform group-hover/mark:translate-x-0.5"
						/>
						<div class="space-y-0.5">
							<p class="anim w-full pr-5 text-sm font-semibold">{item.title}</p>
							<p class="text-muted-foreground text-xs">{item.description}</p>
						</div>
					</a>
				{/each}
			</div>
		{/key}

		{#if totalPages > 1}
			<div class="absolute top-0 right-0 flex items-center gap-x-2">
				<button
					type="button"
					onclick={() => (currentPage = Math.max(0, currentPage - 1))}
					disabled={currentPage === 0}
					aria-label={labels.previous}
					class={cn(
						'anim bg-muted flex size-7 cursor-pointer items-center justify-center transition-opacity disabled:cursor-default',
						currentPage === 0 ? 'opacity-20' : 'opacity-100'
					)}
				>
					<Icon name="chevron-left" class="size-3.5" />
				</button>
				<button
					type="button"
					onclick={() => (currentPage = Math.min(totalPages - 1, currentPage + 1))}
					disabled={currentPage === totalPages - 1}
					aria-label={labels.next}
					class={cn(
						'anim bg-muted flex size-7 cursor-pointer items-center justify-center transition-opacity disabled:cursor-default',
						currentPage === totalPages - 1 ? 'opacity-20' : 'opacity-100'
					)}
				>
					<Icon name="chevron-right" class="size-3.5" />
				</button>
			</div>
		{/if}
	</div>
</div>
