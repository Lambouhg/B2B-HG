@AGENTS.md

# B2B Dashboard

Next.js 16 application with Supabase Auth and shadcn/ui. Designed for a B2B web app / admin dashboard.

## Stack

- **Next.js 16** (App Router, Turbopack, React 19) — note: this version renames `middleware` to `proxy`. See `node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md`.
- **TypeScript** strict mode
- **Tailwind CSS v4** (configured via `@tailwindcss/postcss`, no `tailwind.config.js` — theme lives in `src/app/globals.css`)
- **shadcn/ui** (style: `base-nova`, base color: `neutral`, icons: `lucide-react`)
- **Supabase Auth** (`@supabase/supabase-js` + `@supabase/ssr`)
- **npm** (lockfile: `package-lock.json`)

## Commands

```bash
npm run dev      # Start dev server (Turbopack) on http://localhost:3000
npm run build    # Production build
npm run start    # Run production build
npm run lint     # ESLint
npx tsc --noEmit # Type-check without emitting
```

Add a shadcn component: `npx shadcn@latest add <name>` (e.g. `dialog`, `table`, `tabs`).

## Folder structure

```
src/
  app/                       # App Router routes
    layout.tsx               # Root layout (fonts, metadata)
    page.tsx                 # Landing page
    globals.css              # Tailwind v4 entry + theme tokens
  components/
    ui/                      # shadcn components (do not hand-edit; re-run shadcn add)
  lib/
    utils.ts                 # cn() helper
    supabase/
      client.ts              # Browser client — use in Client Components
      server.ts              # Server client — use in Server Components / Route Handlers / Server Actions
      proxy.ts               # Session refresh helper used by proxy.ts
  proxy.ts                   # Next.js 16 Proxy (formerly middleware) — refreshes Supabase session on every request
.env.local.example           # Copy to .env.local and fill in real Supabase keys
components.json              # shadcn config
```

## Conventions

- **Server-first**: prefer Server Components. Only add `"use client"` when you need state, effects, or browser APIs.
- **Supabase clients**:
  - Server Components / Route Handlers / Server Actions → `import { createClient } from "@/lib/supabase/server"` (it's async, await it).
  - Client Components → `import { createClient } from "@/lib/supabase/client"`.
  - Never reuse a server client across requests.
- **Auth gate**: protected pages live under `/dashboard/*`. The proxy at `src/proxy.ts` redirects unauthenticated users to `/login`. Adjust the prefix list in `src/lib/supabase/proxy.ts` when adding new protected sections.
- **Imports**: use the `@/*` alias (resolves to `src/*`). Avoid long relative paths.
- **UI**: compose with shadcn primitives from `@/components/ui/*`. Use Tailwind utility classes; theme tokens live in `globals.css`.
- **No `.env` files committed**: `.env.local` is git-ignored. Update `.env.local.example` when introducing a new variable.

## Setup checklist (for new clones)

1. `npm install`
2. `cp .env.local.example .env.local` and fill in Supabase URL + anon key.
3. `npm run dev`

## Theme system

Color is organized in **two tiers** — keep this separation when editing.

### Tier 1: Brand identity — `src/lib/brand.ts`

```ts
BRAND.yellow      // #F4E13B — logo fill, header CTA, accent stripes
BRAND.yellowDeep  // #E0CC1F — hover/pressed
BRAND.ink         // #111111 — header/footer base, logo outline
BRAND.cream       // #FAFAF7 — brand off-white
```

These are **immutable** — they appear on the logo, loader, and base
chrome (header/footer body, footer top strip). They do NOT change
across theme variants. Use them by importing `BRAND` from `@/lib/brand`,
not by hardcoding hex values.

### Tier 2: Theme tokens — `src/app/globals.css` `:root` block

```css
--primary, --primary-foreground  /* CTA button surfaces */
--brass                          /* hairlines, accent icons, section headings */
--ring                           /* focus ring */
--background, --foreground       /* page surfaces */
--muted, --muted-foreground      /* secondary text */
```

These are **mutable** per theme variant. Components use them via
Tailwind utilities (`bg-primary`, `text-primary-foreground`,
`text-[color:var(--brass)]`).

### Rule of thumb

| Surface | Use |
|---|---|
| Logo SVG, BrandLoader SVG | `BRAND.*` (identity, never changes) |
| Header/Footer base background, top yellow strip | `BRAND.*` (identity) |
| CTA buttons, hairlines, accent icons, section labels | Tailwind tokens (`bg-primary`, `var(--brass)`) |

### How to switch palette

1. **Refresh accent only** (keep canary identity): edit `:root` in
   `globals.css` — change `--primary`, `--brass`, `--ring`. ~5 minutes,
   logo + chrome unchanged.
2. **Full rebrand** (new identity): edit `BRAND` in `src/lib/brand.ts`
   AND `:root` tokens in `globals.css`. Logo + chrome + accents shift
   together.

See `docs/canary-sync-and-theme-plan.md` for the full rationale.

## Notes for Claude

- This project uses **Next.js 16**, not 14/15. Many APIs changed:
  - `middleware.ts` → `proxy.ts` (same behavior, new file name & export name `proxy`).
  - `cookies()` and `headers()` are async — `await` them.
  - Tailwind v4 uses CSS-first config (no JS config file).
  Always consult `node_modules/next/dist/docs/` before assuming an API still exists.
- When adding shadcn components, use the CLI (`npx shadcn@latest add ...`) rather than writing them by hand — they pull the latest sources from the registry.
- Supabase server client must be created per request; do not memoize at module level.
