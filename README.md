# Portfolio (Svelte 5 + SvelteKit 3)

Personal portfolio for [lazlanrafar.com](https://lazlanrafar.com) rewritten from Next.js to **Svelte 5 + SvelteKit 3** with **Hybrid Feature-Based Architecture + Route-Based Organization**, Tailwind CSS v4, KadoCMS, and 3-language support (`en`, `id`, `ja`).

## Stack

- **Svelte 5** (Runes mode) + **SvelteKit 3** (`vite.config.ts` plugin config, `#lib/*` alias, `$app/state`, `$app/env`, `defineParams`, `defineEnvVars`)
- **Vite 8** + **TypeScript 6** + **Tailwind CSS v4** (`@tailwindcss/vite`, `@tailwindcss/typography`)
- **KadoCMS** headless CMS (`profile`, `project`, `post` entries with server-only Bearer token and TTL caching)
- **Markdown + Shiki** (`unified` + `remark-gfm` + `rehype-slug` + `rehype-pretty-code` dual-theme + `rehype-autolink-headings`)
- **Deployment**: `@sveltejs/adapter-vercel` (`nodejs22.x`)

## Development

Set `KADOCMS_URL` and `KADOCMS_API_KEY` in `.env` (optional: `PUBLIC_GA_ID`).

```bash
npm install
bun run dev
```

## Verification

```bash
bun run check
bun run build
```
