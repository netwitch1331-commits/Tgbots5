# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### `artifacts/tg-bots` — Лучшие Telegram Боты
Next.js 15 App Router web app at `/`. Directory of the best Telegram bots with glassmorphism Telegram 2026 dark-theme design.
- Search + filter by category + sort (popular/rating/name)
- Bot cards with glassmorphism effects, rating, monthly users, tags
- Bot detail page (`/bot/[id]`)
- Admin panel (`/admin`) with login (`/admin/login`), bot CRUD, stats with Recharts
- API routes under `/api/*` (Next.js Route Handlers)
- Data stored as JSON files in `data/`, served via in-memory store (`lib/store.ts`)
- Tailwind CSS v4 with `@tailwindcss/postcss`
- Framer Motion for animations
- Fonts: Outfit + Inter (Google Fonts via next/font)
- Dual deployment: Replit (dev + production) and Vercel (`vercel.json` at root)

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend framework**: Next.js 15 (App Router, React 19)
- **Styling**: Tailwind CSS v4, CSS custom properties for glassmorphism theme
- **Animation**: Framer Motion
- **Charts**: Recharts (admin dashboard)
- **API framework**: Express 5 (legacy api-server), Next.js Route Handlers (tg-bots)
- **Data storage**: JSON files (no database required for tg-bots)
- **Validation**: Zod (`zod/v4`)
- **API codegen**: Orval (from OpenAPI spec, for api-server)
- **Build**: Next.js (tg-bots), esbuild (api-server)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── tg-bots/            # Next.js 15 app (main product)
│   │   ├── app/            # App Router pages & API routes
│   │   ├── components/     # React components (BotCard, GlassCard, etc.)
│   │   ├── lib/            # store.ts, admin-auth.ts
│   │   ├── data/           # categories.json, bots.json
│   │   └── public/         # Static assets (icons, images)
│   └── api-server/         # Express API server (legacy)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml     # pnpm workspace config
├── vercel.json             # Vercel deployment config (points to artifacts/tg-bots)
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package
```

## Workflows

- **Telegram Bots Web** — `pnpm --filter @workspace/tg-bots run dev` (port 21880, Next.js dev server)
- **API Server** — `pnpm --filter @workspace/api-server run dev` (port 3001, Express)

## Key Design Details

- **Theme**: Dark glassmorphism (Telegram 2026 aesthetic)
  - CSS vars: `--primary: 200 85% 55%` (#229ED9), `--background: 226 47% 6%`
  - Glass panel utilities: `glass-panel`, `glass-panel-hover`
- **Admin auth**: localStorage token, password from `ADMIN_PASSWORD` env or fallback `admin2026`
- **Geo tracking**: Uses `x-vercel-ip-country` header (Vercel-native)
- **Data**: In-memory store resets on cold start (acceptable for analytics)

## Packages

### `artifacts/tg-bots` (`@workspace/tg-bots`)

Next.js 15 App Router application. All pages use `"use client"` for interactivity.
- Pages: `app/page.tsx` (catalog), `app/bot/[id]/page.tsx` (detail), `app/admin/page.tsx` (dashboard), `app/admin/login/page.tsx`
- API: `app/api/bots/route.ts`, `app/api/categories/route.ts`, `app/api/admin/*`
- Components: `components/BotCard.tsx`, `components/GlassCard.tsx`, `components/BotForm.tsx`, `components/LayoutWrapper.tsx`
- Data layer: `lib/store.ts` (loads from `data/*.json`)

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server (legacy, kept for reference). Routes in `src/routes/`, data in `data/`.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI 3.1 spec and Orval codegen config.

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from OpenAPI spec.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client.

### `scripts` (`@workspace/scripts`)

Utility scripts. Run via `pnpm --filter @workspace/scripts run <script>`.
