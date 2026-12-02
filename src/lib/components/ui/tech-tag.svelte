<script lang="ts">
	import { cn } from '#lib/utils/cn.js';

	let { label, class: className = '' }: { label: string; class?: string } = $props();
</script>

<span
	class={cn(
		'inline-flex items-center border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground',
		className
	)}
>
	{label}
</span>
