<script lang="ts">
	export type IconName =
		| 'arrow-left'
		| 'arrow-right'
		| 'badge-check'
		| 'book-open'
		| 'chevron-left'
		| 'chevron-right'
		| 'code'
		| 'external-link'
		| 'folder-open'
		| 'home'
		| 'mail'
		| 'moon'
		| 'search'
		| 'share-2'
		| 'sun'
		| 'user'
		| 'x';

	let {
		name,
		class: className = 'size-4',
		'aria-hidden': ariaHidden = true
	}: {
		name: IconName;
		class?: string;
		'aria-hidden'?: boolean;
	} = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={className}
	aria-hidden={ariaHidden}
>
	{#if name === 'arrow-left'}
		<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
	{:else if name === 'arrow-right'}
		<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
	{:else if name === 'badge-check'}
		<path
			d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
		/>
		<path d="m9 12 2 2 4-4" />
	{:else if name === 'book-open'}
		<path d="M12 7v14" />
		<path
			d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
		/>
	{:else if name === 'chevron-left'}
		<path d="m15 18-6-6 6-6" />
	{:else if name === 'chevron-right'}
		<path d="m9 18 6-6-6-6" />
	{:else if name === 'code'}
		<polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
	{:else if name === 'external-link'}
		<path d="M15 3h6v6" /><path d="M10 14 21 3" /><path
			d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
		/>
	{:else if name === 'folder-open'}
		<path
			d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
		/>
	{:else if name === 'home'}
		<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
		<path
			d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
		/>
	{:else if name === 'mail'}
		<rect width="20" height="16" x="2" y="4" rx="2" />
		<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
	{:else if name === 'moon'}
		<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
	{:else if name === 'search'}
		<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
	{:else if name === 'share-2'}
		<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
		<line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /><line
			x1="15.41"
			x2="8.59"
			y1="6.51"
			y2="10.49"
		/>
	{:else if name === 'sun'}
		<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path
			d="m4.93 4.93 1.41 1.41"
		/><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path
			d="m6.34 17.66-1.41 1.41"
		/><path d="m19.07 4.93-1.41 1.41" />
	{:else if name === 'user'}
		<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
	{:else if name === 'x'}
		<path d="M18 6 6 18" /><path d="m6 6 12 12" />
	{/if}
</svg>
