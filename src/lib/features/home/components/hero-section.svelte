<script lang="ts">
	import { localePath, splitAround, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, Profile } from '#lib/types/index.js';

	let {
		lang,
		profile,
		dict,
		totalProjects
	}: {
		lang: Locale;
		profile: Profile;
		dict: Dictionary;
		totalProjects: number;
	} = $props();

	const [before, after] = $derived(splitAround(dict.home.intro, 'location'));
	const tickerItems = $derived.by(() => {
		const fromTech = profile.techItems.map((t) => t.name);
		if (fromTech.length > 0) return fromTech;
		return profile.skillCategories.flatMap((c) => c.skills).slice(0, 12);
	});

	const pins = $derived([
		{
			id: 'sys',
			code: 'NODE 01 · ARCHITECTURE',
			title: profile.role,
			detail: `${profile.skillCategories.length} core engineering domains · End-to-end production systems`,
			top: '36%',
			left: '28%'
		},
		{
			id: 'ship',
			code: 'NODE 02 · DELIVERED',
			title: `${totalProjects} Shipped Projects`,
			detail: `Based in ${profile.location} · Collaborating with global teams & freelance clients`,
			top: '56%',
			left: '68%'
		}
	]);

	let activePinId = $state<string | null>(null);

	function togglePin(id: string) {
		activePinId = activePinId === id ? null : id;
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && activePinId) activePinId = null;
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<section class="section-band hero-section" aria-label={profile.name}>
	<!-- Upper ASTHA Drafting Stage with Ruler Ticks & Interactive Blueprint Schematic -->
	<div class="hero-stage">
		<div class="ruler-ticks-top">
			<span class="crosshair"></span>
			<span class="crosshair"></span>
		</div>
		<div class="ruler-rail-left" aria-hidden="true"></div>
		<div class="ruler-rail-right" aria-hidden="true"></div>

		<div class="hero-canvas">
			<!-- Blueprint Metadata Strip -->
			<div class="hero-meta font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
				<span>[00 · PORTFOLIO SHEET · {profile.location}]</span>
				<span class="hidden sm:inline">8.6500° S · 115.2167° E</span>
				<span class="text-primary font-semibold">● {totalProjects} PROJECTS INDEXED</span>
			</div>

			<!-- Centered Architectural Wireframe System Diagram + Interactive Cobalt Pins -->
			<div class="hero-blueprint-wrap">
				<svg
					class="hero-blueprint-svg"
					viewBox="0 0 960 320"
					fill="none"
					aria-hidden="true"
				>
					<!-- Outer drafting border & datum lines -->
					<rect x="24" y="18" width="912" height="284" stroke="hsl(var(--border))" stroke-width="1" stroke-dasharray="4 4" />
					<line x1="24" y1="160" x2="936" y2="160" stroke="hsl(var(--border))" stroke-width="1" stroke-dasharray="2 6" />
					<line x1="480" y1="18" x2="480" y2="302" stroke="hsl(var(--border))" stroke-width="1" stroke-dasharray="2 6" />

					<!-- Structural elevation wireframe (UI -> API -> DATA -> CLOUD) -->
					<rect x="110" y="64" width="210" height="192" stroke="hsl(var(--foreground))" stroke-width="1.5" />
					<rect x="128" y="84" width="174" height="68" stroke="hsl(var(--muted-foreground))" stroke-width="1" />
					<rect x="128" y="168" width="80" height="68" stroke="hsl(var(--muted-foreground))" stroke-width="1" />
					<rect x="222" y="168" width="80" height="68" fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary))" stroke-width="1.2" />

					<!-- Center Core Module -->
					<rect x="370" y="48" width="220" height="224" stroke="hsl(var(--foreground))" stroke-width="1.8" />
					<line x1="370" y1="96" x2="590" y2="96" stroke="hsl(var(--foreground))" stroke-width="1" />
					<line x1="370" y1="224" x2="590" y2="224" stroke="hsl(var(--foreground))" stroke-width="1" />
					<rect x="394" y="116" width="172" height="88" stroke="hsl(var(--primary))" stroke-width="1.2" stroke-dasharray="3 3" />
					<line x1="394" y1="116" x2="566" y2="204" stroke="hsl(var(--border))" stroke-width="0.9" />
					<line x1="566" y1="116" x2="394" y2="204" stroke="hsl(var(--border))" stroke-width="0.9" />

					<!-- Right Cloud / Delivery Module -->
					<rect x="640" y="64" width="210" height="192" stroke="hsl(var(--foreground))" stroke-width="1.5" />
					<rect x="660" y="84" width="170" height="52" stroke="hsl(var(--muted-foreground))" stroke-width="1" />
					<rect x="660" y="150" width="170" height="86" stroke="hsl(var(--muted-foreground))" stroke-width="1" />
					<line x1="660" y1="193" x2="830" y2="193" stroke="hsl(var(--border))" stroke-width="1" />

					<!-- Connecting bus lines -->
					<line x1="320" y1="160" x2="370" y2="160" stroke="hsl(var(--primary))" stroke-width="1.4" />
					<line x1="590" y1="160" x2="640" y2="160" stroke="hsl(var(--primary))" stroke-width="1.4" />

					<!-- Technical labels -->
					<text x="128" y="76" fill="hsl(var(--muted-foreground))" font-size="10" font-family="ui-monospace, monospace">01 · INTERFACE / UI</text>
					<text x="394" y="78" fill="hsl(var(--foreground))" font-size="10" font-family="ui-monospace, monospace">02 · FULL-STACK CORE</text>
					<text x="394" y="252" fill="hsl(var(--muted-foreground))" font-size="10" font-family="ui-monospace, monospace">{profile.name.toUpperCase()}</text>
					<text x="660" y="76" fill="hsl(var(--muted-foreground))" font-size="10" font-family="ui-monospace, monospace">03 · CLOUD / DEPLOY</text>
					<text x="860" y="164" fill="hsl(var(--muted-foreground))" font-size="9" font-family="ui-monospace, monospace" transform="rotate(-90 860 164)">SCALE 1:1</text>
				</svg>

				{#each pins as pin (pin.id)}
					{@const open = activePinId === pin.id}
					<div class="hero-pin-anchor" style="top: {pin.top}; left: {pin.left};">
						<button
							type="button"
							class="hero-pin"
							class:is-open={open}
							aria-expanded={open}
							aria-label="{pin.code}: {pin.title}"
							onclick={() => togglePin(pin.id)}
						>
							<span class="hero-pin-pulse" aria-hidden="true"></span>
						</button>

						{#if open}
							<div class="hero-pin-card" role="dialog" aria-label={pin.title}>
								<div class="pin-card-head font-mono text-[10px]">
									<span>{pin.code}</span>
									<button
										type="button"
										class="cursor-pointer px-1 text-sm leading-none"
										onclick={() => (activePinId = null)}
										aria-label="Close"
									>
										×
									</button>
								</div>
								<div class="p-3 space-y-1">
									<p class="text-foreground text-xs font-semibold">{pin.title}</p>
									<p class="text-muted-foreground text-[11px] leading-relaxed">{pin.detail}</p>
								</div>
							</div>
						{/if}
					</div>
				{/each}
			</div>

			<!-- Quick Blueprint Spec Strip -->
			<div class="hero-specs font-mono text-[10px] uppercase tracking-wider">
				<div class="spec-cell">
					<span class="text-muted-foreground">ENGINEER</span>
					<span class="text-foreground font-semibold">{profile.name}</span>
				</div>
				<div class="spec-cell">
					<span class="text-muted-foreground">LOCATION</span>
					<span class="text-foreground font-semibold">{profile.location}</span>
				</div>
				<div class="spec-cell">
					<span class="text-muted-foreground">DOMAINS</span>
					<span class="text-foreground font-semibold">{profile.skillCategories.length} STACK LAYERS</span>
				</div>
				<div class="spec-cell">
					<span class="text-muted-foreground">LANGUAGES</span>
					<span class="text-foreground font-semibold">EN · ID · JA</span>
				</div>
			</div>
		</div>

		<div class="ruler-ticks-bottom">
			<span class="crosshair"></span>
			<span class="crosshair"></span>
		</div>
	</div>

	<!-- Lower ASTHA 3-Cell Split Bar + Continuous Ticker Strip -->
	<div class="hero-bottom">
		<div class="hero-title-cell">
			<span class="font-mono text-[11px] uppercase tracking-widest text-primary">
				{profile.name}
			</span>
			<h1 class="hero-h1">{profile.role}</h1>
		</div>

		<div class="hero-right-stack">
			<div class="hero-info-row">
				<div class="hero-copy-cell">
					<p class="text-muted-foreground text-sm leading-relaxed">
						{before}<span class="text-foreground font-semibold">{profile.location}</span>{after}
						{profile.bio}
					</p>
				</div>

				<a
					href={localePath(lang, '/contact')}
					class="hero-cta-cell font-mono text-xs uppercase tracking-wider"
				>
					<span class="roll-label">
						<span>{dict.nav.contact}</span>
						<span aria-hidden="true">{dict.nav.contact}</span>
					</span>
					<span class="hero-cta-arrow" aria-hidden="true">→</span>
				</a>
			</div>

			<!-- ASTHA Continuous Hex Ticker Strip -->
			<div class="ticker-strip" aria-label="Technology stack">
				<div class="ticker-track">
					{#each [0, 1] as loop (loop)}
						<div class="ticker-group" aria-hidden={loop > 0}>
							{#each tickerItems as label (label)}
								<span class="ticker-item font-mono text-[10px] uppercase tracking-wider">
									<svg class="size-3.5 shrink-0 text-primary" viewBox="0 0 16 16" fill="none" aria-hidden="true">
										<path
											d="M8 1.5L13.6 4.75V11.25L8 14.5L2.4 11.25V4.75L8 1.5Z"
											stroke="currentColor"
											stroke-width="1.1"
										/>
										<path
											d="M8 5.2L10.4 6.6V9.4L8 10.8L5.6 9.4V6.6L8 5.2Z"
											stroke="currentColor"
											stroke-width="0.9"
										/>
									</svg>
									<span>{label}</span>
								</span>
							{/each}
							<span class="ticker-sq" aria-hidden="true"></span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.hero-section {
		display: flex;
		flex-direction: column;
	}

	.hero-stage {
		position: relative;
		min-height: clamp(320px, 58vh, 520px);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		border-bottom: 1px solid hsl(var(--border));
	}

	.hero-canvas {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 14px;
		padding: 12px 26px;
		z-index: 2;
	}

	.hero-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		flex-wrap: wrap;
	}

	.hero-blueprint-wrap {
		position: relative;
		width: min(960px, 100%);
		margin: 0 auto;
	}

	.hero-blueprint-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.hero-pin-anchor {
		position: absolute;
		transform: translate(-50%, -50%);
		z-index: 10;
	}

	.hero-pin {
		position: relative;
		width: 14px;
		height: 14px;
		background-color: hsl(var(--primary));
		border: 1px solid hsl(var(--background));
		cursor: pointer;
		display: grid;
		place-items: center;
	}

	.hero-pin-pulse {
		position: absolute;
		inset: -6px;
		border: 1px solid hsl(var(--primary) / 0.55);
		animation: pin-pulse 2.2s ease-out infinite;
	}

	@keyframes pin-pulse {
		0% {
			transform: scale(0.8);
			opacity: 0.9;
		}
		100% {
			transform: scale(1.65);
			opacity: 0;
		}
	}

	.hero-pin-card {
		position: absolute;
		top: calc(100% + 10px);
		left: 50%;
		transform: translateX(-50%);
		width: 240px;
		background-color: hsl(var(--popover));
		border: 1px solid hsl(var(--border));
		box-shadow: 0 12px 24px hsla(214, 32%, 10%, 0.14);
		z-index: 20;
	}

	.pin-card-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 6px 10px;
		border-bottom: 1px solid hsl(var(--border));
		color: hsl(var(--primary));
	}

	.hero-specs {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		border: 1px solid hsl(var(--border));
		background-color: hsl(var(--background) / 0.65);
	}

	.spec-cell {
		padding: 10px 14px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.spec-cell:last-child {
		border-right: 0;
	}

	.hero-bottom {
		display: grid;
		grid-template-columns: 56% 44%;
	}

	.hero-title-cell {
		padding: 18px 22px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 8px;
	}

	.hero-h1 {
		font-size: clamp(1.85rem, 3.3vw, 2.95rem);
		font-weight: 600;
		line-height: 0.96;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		color: hsl(var(--foreground));
	}

	.hero-right-stack {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-width: 0;
	}

	.hero-info-row {
		display: grid;
		grid-template-columns: 1fr 154px;
		flex: 1;
		border-bottom: 1px solid hsl(var(--border));
	}

	.hero-copy-cell {
		padding: 16px 20px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		align-items: center;
	}

	.hero-cta-cell {
		position: relative;
		padding: 14px 16px;
		font-size: 10px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		color: hsl(var(--primary-foreground));
		background-color: hsl(var(--primary));
		font-weight: 600;
		transition: background-color 0.2s var(--ease-out);
	}

	.hero-cta-cell:hover {
		background-color: hsl(var(--foreground));
		color: hsl(var(--background));
	}

	.hero-cta-arrow {
		align-self: flex-end;
		font-size: 14px;
		line-height: 1;
		transition: transform 0.25s var(--ease-out);
	}

	.hero-cta-cell:hover .hero-cta-arrow {
		transform: translateX(4px);
	}

	.ticker-strip {
		overflow: hidden;
		padding: 9px 0;
		background-color: hsl(var(--muted) / 0.5);
	}

	.ticker-group {
		display: flex;
		align-items: center;
		gap: 24px;
		padding-right: 24px;
	}

	.ticker-item {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		color: hsl(var(--muted-foreground));
		white-space: nowrap;
	}

	.ticker-sq {
		width: 6px;
		height: 6px;
		background-color: hsl(var(--primary));
		flex-shrink: 0;
	}

	@media (max-width: 1024px) {
		.hero-bottom {
			grid-template-columns: 1fr;
		}

		.hero-title-cell {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.hero-specs {
			grid-template-columns: repeat(2, 1fr);
		}

		.spec-cell:nth-child(2n) {
			border-right: 0;
		}

		.spec-cell:nth-child(-n + 2) {
			border-bottom: 1px solid hsl(var(--border));
		}
	}

	@media (max-width: 640px) {
		.hero-canvas {
			padding: 12px 22px;
		}

		.hero-info-row {
			grid-template-columns: 1fr;
		}

		.hero-copy-cell {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
		}

		.hero-cta-cell {
			flex-direction: row;
			align-items: center;
		}
	}
</style>
