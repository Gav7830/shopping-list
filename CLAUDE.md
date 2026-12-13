# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Shopping list web app ("רשימת הקניות שלי" / shopping-list) — a personal grocery list with favorites for quick re-adding. Single user, no auth. The PRD is in `shopping-list-prd.md`.

## Tech Stack

- **Frontend:** React + Vite, plain JavaScript (no TypeScript), Tailwind CSS
- **Backend/DB:** Supabase (Postgres) — no custom server, no Edge Functions; the app calls Supabase directly from the browser via `@supabase/supabase-js`
- **Deployment:** Vercel (Hobby tier), auto-deploy from `main`, preview deploys per branch

## Build & Dev Commands

```powershell
npm install
npm run dev          # local dev server (Vite)
npx vite build       # production build → dist/
```

## Environment Variables

Two required env vars (set in Vercel project settings, local `.env` for dev):
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Never use `service_role` key in client code. Never commit `.env` files.

## Design System

Before building or changing any UI, read `DESIGN_SYSTEM.md` and follow every rule in it — colors, typography, spacing, radius, components and UX principles. Do not deviate without explicit approval.

## Architecture Decisions

- **Language:** Hebrew UI, full RTL (`lang="he"`, `dir="rtl"`). Use Tailwind logical properties only. Font: Heebo.
- **Single list:** One active shopping list, no multi-list or sharing.
- **No auth:** RLS policies allow `anon` role full CRUD on `products` and `list_items`; `categories` is read-only.
- **Optimistic updates:** All mutations update UI immediately, roll back on failure.
- **Mobile-first:** Max width 640px, touch targets >= 44px, input bar at bottom for thumb reach.

## Data Model (Supabase)

Three tables:
- `categories` — read-only lookup (id, name, sort_order). Seeded with store aisle names.
- `products` — catalog of all products ever added (id, name [unique case-insensitive, max 100 chars], category_id, is_favorite, created_at). Persists even when removed from the active list.
- `list_items` — the active shopping list (id, product_id [unique FK to products, cascade delete], quantity [int > 0, default 1], is_checked, added_at, checked_at).

## Key Behaviors

- Adding a product that already exists in the list increments its quantity by 1.
- Deleting a list item does NOT delete the product from the catalog.
- Deleting a product from the catalog cascades to its list item.
- Checked items sort to the bottom of the list.
- "Clear checked" removes all checked list items.
- Favorites tab shows starred products with one-tap add; already-in-list items show a visual indicator.

## Accessibility

- WCAG AA contrast, `aria-label` in Hebrew, keyboard navigation.
- Checked items use strikethrough, not color alone.
- Lighthouse Accessibility target: > 90 on mobile.
