<script lang="ts">
	import { splitAround } from '#lib/utils/i18n.js';
	import type { Dictionary, Profile } from '#lib/types/index.js';

	let {
		profile,
		dict
	}: {
		profile: Profile;
		dict: Dictionary;
	} = $props();

	let copied = $state(false);

	function displayUrl(url: string): string {
		const u = new URL(url);
		const path = u.pathname.replace(/\/$/, '');
		const host = u.hostname.replace(/^www\./, '');
		return host === 'instagram.com' ? `@${path.slice(1)}` : `${host}${path}`;
	}

	async function copyEmail() {
		await navigator.clipboard.writeText(profile.email);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 2000);
	}

	const [before, after] = $derived(splitAround(dict.contact.intro, 'location'));
	const contactLinks = $derived([
		{
			label: dict.contact.email,
			value: profile.email,
			href: `mailto:${profile.email}`,
			external: false
		},
		...profile.socials.map(({ label, url }) => ({
			label,
			value: displayUrl(url),
			href: url,
			external: true
		}))
	]);
</script>

<div id="contact" class="w-full grow flex flex-col">
	<section class="section-band grow flex flex-col">
		<div class="contact-grid grow">
			<!-- Left Editorial Column -->
			<div class="contact-left">
				<div class="space-y-4">
					<span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
						[04 · {dict.nav.contact}]
					</span>
					<h1 class="contact-h1">{dict.contact.title}</h1>
					<p class="text-muted-foreground max-w-md text-sm leading-relaxed md:text-base">
						{before}<span class="text-foreground font-semibold">{profile.location}</span>{after}
					</p>
				</div>

				<div class="flex flex-wrap items-center gap-3 pt-6">
					<a
						href="mailto:{profile.email}"
						class="btn-solid font-mono text-[11px] uppercase tracking-wider"
					>
						<span>{dict.footer.sendEmail}</span>
						<span aria-hidden="true">→</span>
					</a>
					<button
						type="button"
						onclick={copyEmail}
						class="btn-outline font-mono text-[11px] uppercase tracking-wider cursor-pointer"
					>
						@ {copied ? dict.footer.copied : dict.footer.copyEmail}
					</button>
				</div>
			</div>

			<!-- Right Interactive Channel Directory -->
			<div class="contact-right">
				<div class="border-b border-border bg-muted/30 px-6 py-3.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
					DIRECT CHANNELS · {contactLinks.length}
				</div>

				<div class="divide-y divide-border">
					{#each contactLinks as item, idx (item.label)}
						<a
							href={item.href}
							target={item.external ? '_blank' : undefined}
							rel={item.external ? 'noopener noreferrer' : undefined}
							class="group channel-row"
						>
							<div class="flex items-center gap-4">
								<span class="font-mono text-[10px] text-muted-foreground">0{idx + 1}</span>
								<span class="text-foreground font-mono text-xs font-semibold uppercase tracking-wider">
									{item.label}
								</span>
							</div>
							<div class="flex items-center gap-3">
								<span class="text-muted-foreground group-hover:text-foreground text-xs transition-colors">
									{item.value}
								</span>
								<span class="font-mono text-xs text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground">
									↗
								</span>
							</div>
						</a>
					{/each}
				</div>
			</div>
		</div>
	</section>
</div>

<style>
	.contact-grid {
		display: grid;
		grid-template-columns: 48% 52%;
	}

	.contact-left {
		padding: 36px 32px;
		border-right: 1px solid hsl(var(--border));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 24px;
	}

	.contact-h1 {
		font-size: clamp(2rem, 3.6vw, 3rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 0.98;
		color: hsl(var(--foreground));
	}

	.btn-solid {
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

	.btn-solid:hover {
		opacity: 0.86;
	}

	.btn-outline {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 10px 18px;
		border: 1px solid hsl(var(--border));
		color: hsl(var(--foreground));
		font-weight: 600;
		transition:
			background-color 0.2s var(--ease-out),
			border-color 0.2s var(--ease-out);
	}

	.btn-outline:hover {
		background-color: hsl(var(--muted));
		border-color: hsl(var(--foreground));
	}

	.contact-right {
		display: flex;
		flex-direction: column;
	}

	.channel-row {
		padding: 20px 24px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 8px 16px;
		transition:
			background-color 0.2s var(--ease-out),
			padding-left 0.2s var(--ease-out);
	}

	.channel-row:hover {
		background-color: hsl(var(--muted) / 0.55);
		padding-left: 30px;
	}

	@media (max-width: 900px) {
		.contact-grid {
			grid-template-columns: 1fr;
		}

		.contact-left {
			border-right: 0;
			border-bottom: 1px solid hsl(var(--border));
			padding: 24px 20px;
		}

		.channel-row {
			padding: 16px 20px;
		}

		.channel-row:hover {
			padding-left: 20px;
		}
	}
</style>
