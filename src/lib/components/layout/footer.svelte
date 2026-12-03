<script lang="ts">
	import { localePath, type Locale } from '#lib/utils/i18n.js';
	import type { Dictionary, NavItem, SocialLink } from '#lib/types/index.js';

	let {
		lang,
		name,
		role,
		location,
		email,
		socials,
		nav,
		text
	}: {
		lang: Locale;
		name: string;
		role: string;
		location: string;
		email: string;
		socials: SocialLink[];
		nav: NavItem[];
		text: Dictionary['footer'];
	} = $props();

	const linkedin = $derived(socials.find((s) => s.label.toLowerCase() === 'linkedin')?.url);

	let copied = $state(false);
	let wmHover = $state(false);
	let wmX = $state(50);
	let wmY = $state(50);

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	async function copyEmail() {
		await navigator.clipboard.writeText(email);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 2000);
	}

	function handleWordmarkMove(event: MouseEvent) {
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		wmX = ((event.clientX - rect.left) / rect.width) * 100;
		wmY = ((event.clientY - rect.top) / rect.height) * 100;
		wmHover = true;
	}

	function handleWordmarkLeave() {
		wmHover = false;
	}
</script>

<footer class="site-footer">
	<!-- ASTHA Multi-Column Architectural Grid -->
	<div class="footer-grid">
		<!-- Col 1: Identity + Tagline + Quick Actions -->
		<div class="f-cell f-brand">
			<div class="space-y-2">
				<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					{location}
				</span>
				<p class="text-foreground text-lg font-bold uppercase leading-tight tracking-tight">
					{role}
				</p>
				<p class="text-muted-foreground text-xs leading-relaxed">{text.tagline}</p>
			</div>

			<div class="flex items-center gap-4 pt-3 border-t border-border font-mono text-[11px] uppercase">
				<button
					type="button"
					onclick={scrollToTop}
					aria-label={text.backToTop}
					class="anim text-muted-foreground hover:text-primary cursor-pointer"
				>
					↑ {text.top}
				</button>
				<button
					type="button"
					onclick={copyEmail}
					aria-label={text.copyEmail}
					class="anim text-muted-foreground hover:text-primary cursor-pointer"
				>
					@ {copied ? text.copied : text.email}
				</button>
			</div>
		</div>

		<!-- Col 2: Navigate -->
		<div class="f-cell">
			<h2 class="f-head font-mono text-[10px] uppercase tracking-widest">{text.navigate}</h2>
			<div class="flex flex-col gap-2 text-sm font-medium">
				{#each nav as item (item.href)}
					<a href={localePath(lang, item.href)} class="f-link">
						{item.label}
					</a>
				{/each}
			</div>
		</div>

		<!-- Col 3: Connect -->
		<div class="f-cell">
			<h2 class="f-head font-mono text-[10px] uppercase tracking-widest">{text.connect}</h2>
			<div class="flex flex-col gap-2 text-sm font-medium">
				{#each socials as social (social.url)}
					<a href={social.url} target="_blank" rel="noopener noreferrer" class="f-link">
						{social.label}
					</a>
				{/each}
			</div>
		</div>

		<!-- Col 4: Stay Connected -->
		<div class="f-cell">
			<h2 class="f-head font-mono text-[10px] uppercase tracking-widest">{text.stayConnected}</h2>
			<div class="flex flex-col gap-2 text-sm font-medium">
				<a href="mailto:{email}" class="f-link">{text.sendEmail}</a>
				{#if linkedin}
					<a href={linkedin} target="_blank" rel="noopener noreferrer" class="f-link">
						{text.messageLinkedIn}
					</a>
				{/if}
			</div>
			<p class="text-muted-foreground mt-auto pt-4 font-mono text-[10px]">{email}</p>
		</div>
	</div>

	<!-- ASTHA Giant CAD Wireframe Wordmark Band with Interactive Ink-Bleed Spotlight -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="footer-wordmark-box"
		onmousemove={handleWordmarkMove}
		onmouseleave={handleWordmarkLeave}
	>
		<div class="ruler-ticks-top">
			<span class="crosshair"></span>
			<span class="crosshair"></span>
		</div>
		<div class="ruler-rail-left" aria-hidden="true"></div>
		<div class="ruler-rail-right" aria-hidden="true"></div>

		<div class="wordmark-stage">
			<svg
				class="wordmark-svg"
				viewBox="0 0 1400 210"
				preserveAspectRatio="xMidYMid meet"
				role="img"
				aria-label={name}
			>
				<defs>
					<filter
						id="portfolioWordmarkInk"
						filterUnits="userSpaceOnUse"
						x="-100"
						y="-100"
						width="1600"
						height="410"
					>
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.014"
							numOctaves="4"
							seed="7"
							result="noise"
						/>
						<feDisplacementMap
							in="SourceGraphic"
							in2="noise"
							scale="48"
							xChannelSelector="R"
							yChannelSelector="G"
							result="disp"
						/>
						<feComponentTransfer in="disp">
							<feFuncA type="linear" slope="16" intercept="-7" />
						</feComponentTransfer>
					</filter>
					<mask id="portfolioWordmarkMask">
						<rect width="1400" height="210" fill="black" />
						<circle
							cx={(wmX / 100) * 1400}
							cy={(wmY / 100) * 210}
							r={wmHover ? 155 : 0}
							fill="white"
							filter="url(#portfolioWordmarkInk)"
							class="wm-spot"
						/>
					</mask>
				</defs>

				<g stroke="hsl(var(--border))" stroke-width="0.9" stroke-dasharray="3 5" opacity="0.8">
					<line x1="20" y1="34" x2="1380" y2="34" />
					<line x1="20" y1="176" x2="1380" y2="176" />
					<line x1="700" y1="16" x2="700" y2="194" />
				</g>

				<text
					x="700"
					y="174"
					text-anchor="middle"
					font-family="Plus Jakarta Sans, sans-serif"
					font-weight="700"
					font-size="184"
					letter-spacing="-4"
					fill="none"
					stroke="hsl(var(--muted-foreground))"
					stroke-width="1.35"
					textLength="1320"
					lengthAdjust="spacingAndGlyphs"
				>
					{name.toUpperCase()}
				</text>

				<text
					x="700"
					y="174"
					text-anchor="middle"
					font-family="Plus Jakarta Sans, sans-serif"
					font-weight="700"
					font-size="184"
					letter-spacing="-4"
					fill="hsl(var(--foreground))"
					textLength="1320"
					lengthAdjust="spacingAndGlyphs"
					mask="url(#portfolioWordmarkMask)"
				>
					{name.toUpperCase()}
				</text>
			</svg>

			{#if wmHover}
				<span class="wm-cursor-sq" style="left: {wmX}%; top: {wmY}%;" aria-hidden="true"></span>
			{/if}
		</div>

		<div class="ruler-ticks-bottom">
			<span class="crosshair"></span>
			<span class="crosshair"></span>
		</div>
	</div>

	<!-- Bottom Legal Bar -->
	<div class="footer-legal font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
		<span>&copy; {new Date().getFullYear()} {name}. {text.rights}</span>
		<span>﹏𓊝﹏𓂁﹏</span>
	</div>
</footer>

<style>
	.site-footer {
		border-top: 1px solid hsl(var(--border));
		width: 100%;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 34% 22% 22% 22%;
		border-bottom: 1px solid hsl(var(--border));
	}

	.f-cell {
		padding: 20px 22px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
	}

	.f-cell:last-child {
		border-right: 0;
	}

	.f-brand {
		justify-content: space-between;
	}

	.f-head {
		color: hsl(var(--muted-foreground));
	}

	.f-link {
		color: hsl(var(--foreground));
		width: fit-content;
		transition: color 0.2s var(--ease-out);
	}

	.f-link:hover {
		color: hsl(var(--primary));
	}

	.footer-wordmark-box {
		position: relative;
		border-bottom: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		overflow: hidden;
	}

	.wordmark-stage {
		position: relative;
		padding: 20px 40px;
		user-select: none;
	}

	.wordmark-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.wm-spot {
		transition: r 0.35s var(--ease-out);
	}

	.wm-cursor-sq {
		position: absolute;
		width: 10px;
		height: 10px;
		background-color: hsl(var(--primary));
		transform: translate(-50%, -50%);
		pointer-events: none;
		z-index: 4;
	}

	.footer-legal {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 11px 22px;
		flex-wrap: wrap;
	}

	@media (max-width: 960px) {
		.footer-grid {
			grid-template-columns: 1fr 1fr;
		}

		.f-cell:nth-child(2n) {
			border-right: 0;
		}

		.f-cell:nth-child(-n + 2) {
			border-bottom: 1px solid hsl(var(--border));
		}
	}

	@media (max-width: 640px) {
		.footer-grid {
			grid-template-columns: 1fr;
		}

		.f-cell {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 22px 20px;
		}

		.f-cell:last-child {
			border-bottom: 0;
		}

		.wordmark-stage {
			padding: 14px 20px;
		}

		.footer-legal {
			padding: 14px 20px;
		}
	}
</style>
