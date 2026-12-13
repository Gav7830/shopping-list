# Shopping List App — Development Plan

## Status

| Phase | Status | Notes |
|-------|--------|-------|
| Phase 0: Setup & Infrastructure | Done | Supabase tables + RLS, Vite + React scaffold, Tailwind RTL |
| Phase 1: Full Shopping List | Done | Add, check, quantity, delete, clear checked, counter, skeleton, empty state, errors |
| Phase 2: Favorites | Not started | Star products, favorites tab, one-tap add |
| Phase 3: UX Improvements | Not started | Category grouping, autocomplete, new list, undo |
| Phase 4: Production Readiness | Not started | RLS audit, Supabase ping, accessibility, README |

## Supabase

- **Project:** TaskFlow Project (`caqqnffwpzgtfwqknuto`)
- **Region:** ap-southeast-2
- **URL:** `https://caqqnffwpzgtfwqknuto.supabase.co`

### Tables

- `categories` — 9 store aisle categories, read-only
- `products` — product catalog (name unique case-insensitive, max 100 chars)
- `list_items` — active shopping list (product_id unique FK with cascade delete)

### RLS

- `categories`: SELECT only for anon
- `products`: full CRUD for anon
- `list_items`: full CRUD for anon

## Tech Stack

- React 18 + Vite 6, plain JS (no TypeScript)
- Tailwind CSS 3.4 with logical properties for RTL
- @supabase/supabase-js 2.x
- Font: Heebo (Google Fonts)
- Deployment target: Vercel Hobby tier

## Project Structure

```
src/
  main.jsx            — React entry point
  App.jsx             — Main app with tab state
  index.css           — Tailwind imports + base styles
  lib/
    supabase.js       — Supabase client
  hooks/
    useListItems.js   — Shopping list CRUD with optimistic updates
  components/
    Header.jsx        — Title + counter
    TabBar.jsx        — List / Favorites tabs
    ShoppingList.jsx  — List container + clear checked button
    ListItem.jsx      — Single item row (checkbox, name, quantity, delete)
    AddItemBar.jsx    — Fixed bottom input bar
    EmptyState.jsx    — Empty list message
    LoadingSkeleton.jsx — Loading placeholder
    ErrorMessage.jsx  — Error banner with retry
```

## Key Decisions

- Optimistic updates on all mutations with rollback on failure
- `.maybeSingle()` for product lookup to avoid 406 errors
- 44px minimum touch targets on all interactive elements
- Checked items sorted to bottom of list
- Adding existing product increments quantity by 1
