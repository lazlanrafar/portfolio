<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} | Azlan Rafar</title>
	<meta name="robots" content="noindex, follow" />
</svelte:head>

<div class="flex min-h-svh flex-col items-center justify-center gap-y-4 px-4 text-center">
	<p class="text-muted-foreground text-xs font-semibold uppercase tracking-widest">
		{page.status}
	</p>
	<h1 class="text-foreground text-lg font-semibold">
		{page.error?.message ?? 'Page not found'}
	</h1>
	<a
		href="/"
		class="anim border-border bg-muted text-foreground hover:bg-foreground hover:text-background border px-3 py-1.5 text-xs font-medium"
	>
		Go home
	</a>
</div>
