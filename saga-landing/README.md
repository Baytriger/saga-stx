# SAGA — Landing Page + Waitlist

First working slice of SAGA: the public landing page and a **real, functional
waitlist** backed by Supabase/Postgres. Built with Next.js 14 (App Router),
Tailwind, and Framer Motion.

## What's real in this slice

- The **waitlist form actually submits** to `/api/waitlist`, a server route
  that inserts into a real Postgres table via Supabase. There is no fake
  "success" state — if Supabase isn't configured or the insert fails, the
  form shows a real error instead of pretending it worked.
- The Supabase **service role key is used only inside the server route**
  (`lib/supabase-admin.ts`, marked `server-only`), never sent to the browser.
- Row Level Security is enabled on the `waitlist` table with no public
  policies, so it can't be read or written directly from a browser under an
  anon key — only the server route (with the service role key) can write to it.

## Living Project Profiles — now real

`/profiles` and `/profiles/[slug]` are live, working pages, not mockups:

- `lib/projects.ts` is a small curated registry (7 projects) of Stacks
  ecosystem projects. Every `githubRepo` slug in it was checked against the
  live GitHub API before being added — see the comment in that file for how
  to safely extend it.
- `lib/github.ts` calls the real GitHub REST API (repo summary, latest
  release, contributors, open issues) server-side, with optional
  `GITHUB_TOKEN` for higher rate limits. Any failed or missing field
  renders "Not available" — never a guess.
- `lib/hiro.ts` calls the real Hiro/Stacks Blockchain API
  (`api.hiro.so`) — network status, address transactions, STX balance,
  and contract lookups, using the confirmed `x-hiro-api-key` header when
  `HIRO_API_KEY` is set. Per-project contract data shows "Not available"
  until this project has a verified deployed contract ID on file — the
  MVP intentionally doesn't guess one.
- Pages are statically generated with a 5-minute revalidation window
  (`export const revalidate = 300`), so data refreshes automatically
  without hammering either API.

**Note on this build environment:** GitHub calls were tested live and
returned real data (e.g., star counts) while building this. Hiro calls
could not be tested from this sandbox (its network allowlist doesn't
include `api.hiro.so`), so those paths render "Not available" here — they
use the same graceful-fallback pattern and should return live chain data
once deployed somewhere with normal internet access.

## What's still a preview

The **Ask SAGA** and **Builder Opportunities** sections on the landing page
show the intended layout and copy, but are labeled "illustrative" — they
aren't wired to the SIP index or Groq yet. That's the next build slice.

## Setup

```bash
npm install
cp .env.example .env.local
```

1. Create a Supabase project (or use an existing one).
2. In the Supabase SQL editor, run `supabase/schema.sql` to create the
   `waitlist` table.
3. Fill in `.env.local`:
   - `SUPABASE_URL` — your project URL
   - `SUPABASE_SERVICE_ROLE_KEY` — **service role** key (Settings → API).
     This key bypasses RLS, so keep it server-side only — it is never
     imported by a client component in this codebase.
4. Run the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Deploying

Any Next.js host works (Vercel, Railway, Render, etc.). Set the two env
vars above in your host's environment configuration — do not commit
`.env.local`.

## Project structure

```
app/
  layout.tsx          root layout, fonts, theme
  page.tsx            assembles the landing page sections
  globals.css         design tokens (CSS variables) for dark/light mode
  api/waitlist/route.ts   real Supabase insert endpoint
components/
  header.tsx, hero.tsx, network-graph.tsx   nav + hero + signature visual
  ask-saga-preview.tsx, profiles-preview.tsx, opportunities-preview.tsx
  how-it-works.tsx, waitlist-form.tsx, footer.tsx
  theme-provider.tsx, reveal.tsx            dark/light state, scroll reveals
lib/
  supabase-admin.ts   server-only Supabase client (service role key)
supabase/
  schema.sql           waitlist table + RLS
```

## Design tokens

| Token | Dark | Light |
|---|---|---|
| Background | `#080B0D` | `#F5F3EE` |
| Surface | `#101518` | `#FFFFFF` |
| Ink (text) | warm white `#F5F1E8` | charcoal `#201D1A` |
| Accent | `#FF7A00` | `#FF7A00` |

Typeface: Inter (UI/body/display), JetBrains Mono for data-flavored labels
(source references, field values, timestamps) — a deliberate nod to the
on-chain/developer subject matter, not a second display face.

## Next build slices

- **Ask SAGA**: retrieval over indexed docs/SIPs + Groq-generated answers
  with visible sources.
- **Living Project Profiles**: real Hiro + GitHub + SIP data per project,
  "Not available" for anything unverified.
- **Ecosystem Map** + **Builder Opportunities**: derived from the same
  indexed data, evidence-linked.
