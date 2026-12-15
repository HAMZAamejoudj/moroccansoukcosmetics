# Moroccan Souk Cosmetics — Website

Next.js (App Router, TypeScript, Tailwind CSS v4, next-intl) site for moroccansoukcosmetics.com.

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000. Locales: English (default, no prefix), French (`/fr`), Arabic (`/ar`, RTL).

## Project structure

- `src/app/[locale]/` — all routes (localized via next-intl middleware)
- `src/components/` — shared UI
- `src/data/` — centralized product/collection/ritual/blog/business data (single source of truth; do not duplicate content in components)
- `src/messages/{en,fr,ar}.json` — UI chrome translations
- `src/i18n/` — next-intl routing/navigation config
- `docs/` — research and QA documentation (read `docs/FINAL-IMPLEMENTATION-REPORT.md` first)

## Known gaps before public launch

See `docs/FINAL-IMPLEMENTATION-REPORT.md` "Known gaps" — product photography, a Web3Forms key for the contact/collection-builder forms, and real web fonts are the main blockers. `.env.example` documents the one required environment variable.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build (also runs on Vercel)
- `npm run lint` — ESLint
- `npx tsc --noEmit` — type-check only
