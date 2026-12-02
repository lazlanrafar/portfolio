# CLAUDE.md

Guidance for working in this repository (Svelte 5 + SvelteKit 3 rewrite on `feat/svelte-rewrite`).

## Commands

```bash
bun run dev       # start Vite + SvelteKit 3 dev server
bun run check     # svelte-kit sync && svelte-check
bun run build     # production build (@sveltejs/adapter-vercel)
```

## Stack

- **Svelte 5.59+** (Runes mode) + **SvelteKit 3.4+** (`sveltekit()` in `vite.config.ts`; no `svelte.config.js`)
- **Tailwind CSS v4** (`@tailwindcss/vite`, `@plugin "@tailwindcss/typography"`, `@custom-variant dark`, `@theme inline` in `src/app.css`)
- **KadoCMS** headless CMS via server-only `src/lib/server/kadocms.ts`, `profile.ts`, `posts.ts` (`KADOCMS_URL`, `KADOCMS_API_KEY` declared in `src/env.ts`)
- **Markdown + Shiki** (`src/lib/server/markdown.ts` with `github-dark` / `github-light` dual-theme CSS variables)

## Architecture (Hybrid Feature-Based + Route-Based)

- `src/routes/[[lang=locale]]/` — thin localized routes (`en` at root, `id` under `/id`, `ja` under `/ja`, matched via `src/params.ts` + redirects in `src/hooks.server.ts`).
- `src/routes/{robots.txt,sitemap.xml,llms.txt}/+server.ts` — dynamic SEO/AI endpoints backed by KadoCMS.
- `src/lib/features/{home,about,projects,blog,contact}/components/` — domain UI modules.
- `src/lib/components/{ui,layout,shared}/` — reusable primitives (`icon`, `tech-icon`, `blur-image`, `section-wrapper`), shell (`nav-dock`, `footer`, `page-head`), and shared sections (`cta-section`, `skills-section`, `filterable-list`, `table-of-contents`).
- `src/lib/context/theme.svelte.ts` — Svelte 5 Runes + Context API theme state (`default: light`, `.dark` class).
- `src/lib/dictionaries/{en,id,ja}.json` — typed UI dictionaries.

## Key constraints

- **No rounded corners anywhere** — never use `rounded-*` classes.
- **Library alias:** always use `#lib/*` (never legacy `$lib`).
- **Svelte 5 Runes & SvelteKit 3 APIs:** `$props()`, `$state()`, `$derived()`, `$effect()`, `$app/state`, `$app/env/private`, `goto({ replace, shallow, reset })`.
- **Personal data lives in KadoCMS** (`profile`, `project`, `post`), never hardcoded in components.
- **SEO:** every page renders `<PageHead />` with canonical, hreflang alternates (`en`, `id`, `ja`, `x-default`), Open Graph / Twitter card (`shareImage()` JPEG), and schema.org JSON-LD.
