<script lang="ts">
	import { cn } from '#lib/utils/cn.js';

	let {
		role,
		company,
		period,
		country = '🇮🇩',
		class: className = ''
	}: {
		role: string;
		company: string;
		period: string;
		country?: string;
		class?: string;
	} = $props();
</script>

<div class={cn('anim group/work w-full space-y-0.5 py-2 text-sm', className)}>
	<div class="flex items-center gap-2">
		<h3 class="text-foreground font-semibold">{company}</h3>
		<span>{country}</span>
	</div>
	<div class="flex w-full items-center justify-between gap-x-4">
		<p class="text-muted-foreground line-clamp-1 font-medium">{role}</p>
		<p class="text-muted-foreground hidden text-xs font-medium sm:block">{period}</p>
	</div>
</div>
