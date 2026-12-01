# Next.js starter

Our starting point for new Next.js 16 (App Router) projects: Next.js 16 (App Router), React 19, TypeScript.

## What is in it

A small notes app, the same in all three of our starters (Next.js, Nuxt, SvelteKit), so the starters can be compared:

- `GET /`: the 20 newest notes, server-rendered on every request, and a form to add one. The form works with
  JavaScript (no reload) and without it (plain form post, 303 back).
- `POST /api/notes` (JSON, validated with zod: 400 with issues, 413 over 16 KiB, 415 if not JSON),
  `GET /api/notes?limit=&cursor=` (cursor pagination), `GET /api/health`.
- Storage behind a `NotesStore` interface, on Node's built-in `node:sqlite`: nothing native to install.
  `DATABASE_PATH` (default `:memory:`) is read and checked at start-up.
- Security headers on every response: `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'`.
- Tests: Vitest unit tests (validation, store, handlers) and Playwright end-to-end tests against the production
  build, with and without JavaScript. GitHub Actions runs lint, typecheck, unit, build and e2e.

## Start a project from it

1. On GitHub: **Use this template** (or copy the folder), then `npm ci`.
2. `npm run dev`, and `npm test`, `npm run test:e2e` once to see everything pass.
3. Replace first: the notes domain (`src/lib/core/schema.ts`, `store.ts`), the page, and the store implementation if you
   need Postgres (implement `NotesStore`). Keep the tests' shape: one unit file per module, one e2e file per flow.

Needs Node 24 (22.13+ works). `node:sqlite` prints an experimental warning on Node 22.

## Layout

| Path | What |
|---|---|
| `src/lib/core/` | Framework-neutral code: schema, store, config, API handlers (shared with the other starters) |
| `src/app/page.tsx` | The page: a Server Component reading the store per request (`connection()`) |
| `src/app/note-form.tsx`, `actions.ts` | The form: a Client Component with `useActionState`, posting to a Server Action |
| `src/app/api/*/route.ts` | Route handlers for the JSON API |
| `next.config.ts` | Security headers; Cache Components off (below) |
| `tests/e2e/` | The shared Playwright suite |

## Choices worth knowing

- **Cache Components is off** (the framework default, kept explicit in `next.config.ts`). With it on, per-request
  parts stream behind `<Suspense>`, and a browser without JavaScript never sees them (it keeps the fallback). Here `/`
  renders whole on each request, so it works without JavaScript. Turn it on (`cacheComponents: true`, then wrap per-request parts in `<Suspense>`) if every user
  has JavaScript and you want a static shell plus streaming.
- **Server Actions are public POST endpoints.** Check authentication inside each one, not only in the UI.
- `next build` also typechecks. Run with `npm run build && npm start` (port 3000; `-H 127.0.0.1` to bind locally).

## Scripts

`dev`, `build`, `start`, `test` (Vitest), `test:e2e` (Playwright, builds first in CI), `typecheck`, and `npx eslint .`.

How this starter compares with the Next.js, Nuxt and SvelteKit starters, measured: `COMPARISON.md`, kept with the benchmark (not in this repository).

## Licence

MIT. See `LICENSE`.
