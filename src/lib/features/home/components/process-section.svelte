<script lang="ts">
	import { cn } from '#lib/utils/cn.js';
	import { splitAround } from '#lib/utils/i18n.js';

	let {
		items,
		title,
		intro
	}: {
		items: { name: string; description: string }[];
		title: string;
		intro: string;
	} = $props();

	const [before, after] = $derived(splitAround(intro, 'method'));
</script>

<div class="w-full space-y-4">
	<div class="w-full space-y-1">
		<div class="flex h-8 w-full items-center">
			<h2 class="text-foreground text-sm font-bold uppercase leading-none">
				{title}
			</h2>
		</div>
		<p class="text-muted-foreground text-sm md:text-base">
			{before}<span class="text-foreground font-medium">4D</span>{after}
		</p>
	</div>

	<div class="flex w-full flex-col">
		{#each items as item, index (item.name)}
			{@const isLast = index === items.length - 1}
			<div class="relative grid grid-cols-6 gap-x-6 sm:grid-cols-8">
				<div class="flex flex-col items-center">
					<div class="bg-muted text-foreground z-10 flex size-6 shrink-0 items-center justify-center">
						<span class="text-xs font-semibold">{index + 1}</span>
					</div>
					{#if !isLast}
						<div class="border-muted-foreground/30 mt-1 w-0 flex-1 border-r-2 border-dashed"></div>
					{/if}
				</div>

				<div class={cn('col-span-5 flex flex-col gap-y-1 sm:col-span-7 sm:gap-y-2', !isLast && 'pb-6')}>
					<h3 class="text-foreground text-sm font-semibold">{item.name}</h3>
					<p class="text-muted-foreground text-sm md:text-base">{item.description}</p>
				</div>
			</div>
		{/each}
	</div>
</div>
