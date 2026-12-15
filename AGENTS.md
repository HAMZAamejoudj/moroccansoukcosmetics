# Agent notes — Moroccan Souk Cosmetics

- Product/collection/ritual/blog content lives only in `src/data/*.ts`. Never hardcode copy inside a page or component — add/edit it there instead.
- Every piece of user-facing text in `src/data/*.ts` is a `{ en, fr, ar }` object (`LocalizedText`). Keep all three languages filled in and genuinely translated (no English left inside French/Arabic fields).
- UI chrome strings (nav, buttons, labels) live in `src/messages/{en,fr,ar}.json`, read via `next-intl`'s `getTranslations`/`useTranslations`. Keep the three files' key structures identical.
- Do not add a claim, certification, statistic or specification without a verified source — mark it `verified: false` with neutral "on request" wording instead (see `src/data/business.ts`).
- Do not replace `ImagePlaceholder` with a stock or AI-generated photo. Replace it only with a genuine, rights-cleared product photo in `public/images/products/`.
- Before adding a new locale-specific route, check `src/i18n/routing.ts`.
- Run `npm run build`, `npm run lint`, and `npx tsc --noEmit` before considering a change complete.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
