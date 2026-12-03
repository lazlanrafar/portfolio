<script lang="ts">
	import { page } from '$app/state';
	import { localePath, splitLocale } from '#lib/utils/i18n.js';

	const routeInfo = $derived(splitLocale(page.url.pathname));
	const lang = $derived(routeInfo.lang);
	const isNotFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} | Azlan Rafar</title>
	<meta name="robots" content="noindex, follow" />
</svelte:head>

<div class="sheet-shell error-shell">
	<!-- Compact Architectural Top Bar -->
	<header class="err-bar">
		<a href={localePath(lang, '/')} class="err-brand" aria-label="Azlan Rafar Home">
			<span class="err-logo" aria-hidden="true">La.</span>
		</a>

		<div class="err-bar-right">
			<span class="err-meta font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				[ERR · {page.status}]
			</span>
			<a
				href={localePath(lang, '/')}
				class="err-home-cell font-mono text-[10px] uppercase tracking-wider"
			>
				<span>HOME</span>
				<span aria-hidden="true">→</span>
			</a>
		</div>
	</header>

	<!-- Main Error Grid -->
	<main class="err-main">
		<div class="err-grid">
			<div class="err-code-cell">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					[STATUS CODE]
				</span>
				<p class="err-code">{page.status}</p>
				<p class="font-mono text-[11px] uppercase tracking-wider text-muted-foreground break-all">
					{page.url.pathname}
				</p>
			</div>

			<div class="err-info-cell">
				<div class="space-y-3">
					<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						[{isNotFound ? 'ROUTE NOT FOUND' : 'UNEXPECTED ERROR'}]
					</span>
					<h1 class="err-title">
						{page.error?.message ?? 'Page not found'}
					</h1>
					<p class="text-muted-foreground max-w-lg text-sm leading-relaxed">
						{isNotFound
							? 'The requested path does not exist or has moved. Return to the homepage or jump directly to projects and blog.'
							: 'Something went wrong while rendering this page. Try returning home or reloading.'}
					</p>
				</div>

				<div class="flex flex-wrap items-center gap-3 pt-6">
					<a
						href={localePath(lang, '/')}
						class="err-btn-solid font-mono text-[11px] uppercase tracking-wider"
					>
						<span>GO HOME</span>
						<span aria-hidden="true">→</span>
					</a>
					<a
						href={localePath(lang, '/projects')}
						class="err-btn-outline font-mono text-[11px] uppercase tracking-wider"
					>
						<span>PROJECTS</span>
					</a>
					<a
						href={localePath(lang, '/blog')}
						class="err-btn-outline font-mono text-[11px] uppercase tracking-wider"
					>
						<span>BLOG</span>
					</a>
				</div>
			</div>
		</div>
	</main>

	<!-- Compact Footer Strip -->
	<footer class="err-foot font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
		<span>LAZLANRAFAR.COM</span>
		<span>HTTP {page.status}</span>
	</footer>
</div>

<style>
	.error-shell {
		padding-top: 0;
		justify-content: space-between;
	}

	.err-bar {
		display: flex;
		align-items: stretch;
		justify-content: space-between;
		min-height: var(--nav-h);
		border-bottom: 1px solid hsl(var(--border));
	}

	.err-brand {
		display: inline-flex;
		align-items: center;
		padding: 0 14px;
	}

	.err-logo {
		width: 26px;
		height: 26px;
		display: inline-grid;
		place-items: center;
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
		font-size: 12px;
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.err-bar-right {
		display: flex;
		align-items: stretch;
	}

	.err-meta {
		display: inline-flex;
		align-items: center;
		padding: 0 16px;
		border-left: 1px solid hsl(var(--border));
	}

	.err-home-cell {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		padding: 0 18px;
		border-left: 1px solid hsl(var(--border));
		background-color: hsl(var(--primary));
		color: hsl(var(--primary-foreground));
		font-weight: 600;
		transition: opacity 0.2s var(--ease-out);
	}

	.err-home-cell:hover {
		opacity: 0.86;
	}

	.err-main {
		flex: 1;
		display: flex;
		align-items: stretch;
	}

	.err-grid {
		width: 100%;
		display: grid;
		grid-template-columns: 38% 62%;
	}

	.err-code-cell {
		padding: 36px 28px;
		border-right: 1px solid hsl(var(--border));
		background-color: hsl(var(--muted) / 0.3);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 24px;
		min-width: 0;
	}

	.err-code {
		font-size: clamp(4.5rem, 11vw, 9rem);
		font-weight: 700;
		line-height: 0.9;
		letter-spacing: -0.05em;
		color: hsl(var(--foreground));
	}

	.err-info-cell {
		padding: 36px 32px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-width: 0;
	}

	.err-title {
		font-size: clamp(1.5rem, 3vw, 2.4rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 1.05;
		color: hsl(var(--foreground));
	}

	.err-btn-solid {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		padding: 10px 18px;
		background-color: hsl(var(--primary));
		color: hsl(var(--primary-foreground));
		border: 1px solid hsl(var(--primary));
		font-weight: 600;
		transition: opacity 0.2s var(--ease-out);
	}

	.err-btn-solid:hover {
		opacity: 0.86;
	}

	.err-btn-outline {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 10px 16px;
		border: 1px solid hsl(var(--border));
		color: hsl(var(--foreground));
		font-weight: 600;
		transition:
			background-color 0.2s var(--ease-out),
			border-color 0.2s var(--ease-out);
	}

	.err-btn-outline:hover {
		background-color: hsl(var(--muted));
		border-color: hsl(var(--foreground));
	}

	.err-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 11px 16px;
		border-top: 1px solid hsl(var(--border));
	}

	@media (max-width: 820px) {
		.err-grid {
			grid-template-columns: 1fr;
		}

		.err-code-cell {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 24px 20px;
		}

		.err-info-cell {
			padding: 24px 20px;
		}
	}
</style>
