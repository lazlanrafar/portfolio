<script lang="ts">
	import { splitAround } from '#lib/utils/i18n.js';

	let {
		name,
		role,
		location,
		bio,
		introTemplate
	}: {
		name: string;
		role: string;
		location: string;
		bio: string;
		introTemplate: string;
	} = $props();

	const [before, after] = $derived(splitAround(introTemplate, 'location'));
</script>

<div class="w-full space-y-8">
	<div class="space-y-1">
		<h1
			class="text-foreground flex items-center gap-1.5 text-base font-semibold leading-none md:text-lg"
		>
			{name}
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="#1db7f9"
				stroke="hsl(var(--background))"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				class="size-4 shrink-0 md:size-[18px]"
				aria-label="Verified"
			>
				<path
					d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
				/>
				<path d="m9 12 2 2 4-4" />
			</svg>
		</h1>
		<p class="text-muted-foreground text-xs font-medium leading-none md:text-sm">
			{role}
		</p>
	</div>

	<div class="text-muted-foreground text-sm md:text-base">
		<p>
			{before}<span class="text-foreground font-medium">{location}</span>{after}
			{bio}
		</p>
	</div>
</div>
