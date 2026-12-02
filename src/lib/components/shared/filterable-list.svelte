<script lang="ts" generics="T extends { id: string; text: string; tags: string[] }">
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';
	import Icon from '#lib/components/ui/icon.svelte';
	import { cn } from '#lib/utils/cn.js';
	import { format } from '#lib/utils/i18n.js';
	import type { FilterLabels } from '#lib/types/index.js';

	const TAG_LIMIT = 10;

	let {
		items,
		labels,
		listClassName = '',
		renderItem
	}: {
		items: T[];
		labels: FilterLabels;
		listClassName?: string;
		renderItem: Snippet<[T, number]>;
	} = $props();

	let query = $state(page.url.searchParams.get('q') ?? '');
	let tag = $state(page.url.searchParams.get('tag') ?? '');
	let showAllTags = $state(false);

	// Sync only after real navigation (e.g. back/forward or route change), never mid-typing
	afterNavigate(({ to }) => {
		if (!to) return;
		query = to.url.searchParams.get('q') ?? '';
		tag = to.url.searchParams.get('tag') ?? '';
	});

	function updateFilters(patch: { query?: string; tag?: string }) {
		const nextQuery = patch.query !== undefined ? patch.query : query;
		const nextTag = patch.tag !== undefined ? patch.tag : tag;
		query = nextQuery;
		tag = nextTag;

		const url = new URL(page.url.href);
		if (nextQuery) url.searchParams.set('q', nextQuery);
		else url.searchParams.delete('q');
		if (nextTag) url.searchParams.set('tag', nextTag);
		else url.searchParams.delete('tag');

		goto(url, { replace: true, shallow: true, reset: false });
	}

	const tags = $derived.by(() => {
		const counts = new Map<string, number>();
		for (const item of items) {
			for (const t of item.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
		}
		return [...counts]
			.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
			.map(([t]) => t);
	});

	const words = $derived(query.toLowerCase().split(/\s+/).filter(Boolean));
	const matches = $derived(
		items.filter(
			(item) =>
				(!tag || item.tags.includes(tag)) &&
				words.every((w) => item.text.toLowerCase().includes(w))
		)
	);

	const visibleTags = $derived(
		showAllTags || tags.length <= TAG_LIMIT
			? tags
			: [...tags.slice(0, TAG_LIMIT), ...(tags.indexOf(tag) >= TAG_LIMIT ? [tag] : [])]
	);

	const filtered = $derived(!!query || !!tag);
</script>

<div class="w-full space-y-6">
	<div class="space-y-3">
		<label
			class="border-border focus-within:border-foreground/40 anim flex h-9 w-full items-center gap-2 border px-3"
		>
			<Icon name="search" class="text-muted-foreground size-4 shrink-0" />
			<input
				type="search"
				value={query}
				oninput={(e) => updateFilters({ query: e.currentTarget.value })}
				placeholder={labels.search}
				aria-label={labels.search}
				class="placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none [&::-webkit-search-cancel-button]:hidden"
			/>
			{#if query}
				<button
					type="button"
					onclick={() => updateFilters({ query: '' })}
					aria-label={labels.clearSearch}
					class="text-muted-foreground hover:text-foreground anim cursor-pointer"
				>
					<Icon name="x" class="size-4" />
				</button>
			{/if}
		</label>

		{#if tags.length > 0}
			<div class="flex flex-wrap gap-1.5" role="group" aria-label={labels.group}>
				<button
					type="button"
					onclick={() => updateFilters({ tag: '' })}
					aria-pressed={!tag}
					class={cn(
						'anim h-6 cursor-pointer border px-2 text-xs font-medium',
						!tag
							? 'border-foreground bg-foreground text-background'
							: 'border-border bg-muted text-muted-foreground hover:text-foreground'
					)}
				>
					{labels.all}
				</button>

				{#each visibleTags as t (t)}
					{@const active = tag === t}
					<button
						type="button"
						onclick={() => updateFilters({ tag: active ? '' : t })}
						aria-pressed={active}
						class={cn(
							'anim h-6 cursor-pointer border px-2 text-xs font-medium',
							active
								? 'border-foreground bg-foreground text-background'
								: 'border-border bg-muted text-muted-foreground hover:text-foreground'
						)}
					>
						{t}
					</button>
				{/each}

				{#if tags.length > TAG_LIMIT}
					<button
						type="button"
						onclick={() => (showAllTags = !showAllTags)}
						class="text-muted-foreground hover:text-foreground anim cursor-pointer px-1 text-xs font-medium"
					>
						{showAllTags
							? labels.less
							: labels.more.replace('{count}', String(tags.length - TAG_LIMIT))}
					</button>
				{/if}
			</div>
		{/if}
	</div>

	<p class="text-muted-foreground text-xs" aria-live="polite">
		{format(filtered ? labels.countOf : labels.count, {
			shown: matches.length,
			total: items.length,
			count: items.length,
			noun: items.length === 1 ? labels.nounOne : labels.noun
		})}
	</p>

	{#if matches.length > 0}
		<div class={listClassName}>
			{#each matches as item, index (item.id)}
				<div class="contents">
					{@render renderItem(item, index)}
				</div>
			{/each}
		</div>
	{:else}
		<div class="text-muted-foreground space-y-2 py-8 text-center text-sm">
			<p>{labels.noMatch}</p>
			<button
				type="button"
				onclick={() => updateFilters({ query: '', tag: '' })}
				class="text-foreground cursor-pointer font-medium underline-offset-2 hover:underline"
			>
				{labels.clear}
			</button>
		</div>
	{/if}
</div>
