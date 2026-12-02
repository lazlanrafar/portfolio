<script lang="ts">
	let {
		title,
		categories
	}: {
		title: string;
		categories: { name: string; skills: string[] }[];
	} = $props();
</script>

<div class="w-full space-y-4">
	<div class="flex h-8 w-full items-center">
		<h2 class="text-foreground text-sm font-bold uppercase leading-none">
			{title}
		</h2>
	</div>

	<dl class="grid w-full grid-cols-[minmax(5rem,max-content)_1fr] gap-x-4 gap-y-2 text-sm">
		{#each categories as category (category.name)}
			<div class="contents">
				<dt class="text-muted-foreground font-medium">{category.name}</dt>
				<dd class="text-muted-foreground">{category.skills.join(' · ')}</dd>
			</div>
		{/each}
	</dl>
</div>
