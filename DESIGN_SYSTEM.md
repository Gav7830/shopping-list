# Design System — רשימת הקניות שלי (Shopping List)

> **Status:** v1.0 — approved direction: *Colorful & Playful*, purple-pink brand accent, category color-coding.
> **Scope:** This document is the single source of truth for all visual and UX decisions in this app. Any UI work (new screens, components, or edits to existing ones) must follow these rules. Deviations require explicit user approval.
> **Base stack:** React + Vite, Tailwind CSS (logical properties only), Heebo font, Hebrew RTL (`lang="he"`, `dir="rtl"`), mobile-first, max width 640px.

---

## 1. Visual Language

**Personality:** Friendly, energetic, trustworthy — a fast, tactile tool you reach for mid-errand at the supermarket, not a spreadsheet.

**Direction:** Colorful & playful, inspired by (not copied from) three references:
- A soft gradient hero with large pill-shaped controls → floating, rounded, gradient-accented primary surfaces (header, main CTA).
- An icon-grid grocery checklist → every category gets its own icon + color so items are recognizable at a glance, not just by reading text.
- A categorized grocery list with colored section headers → items group under bold, color-tagged category chips so the list is scannable while shopping aisle-by-aisle.

**Non-goals:** Not childish/cartoonish, not a flat gray enterprise form, no dense data-table feel. Every screen should feel like it has *one* clear primary action within thumb's reach.

---

## 2. Color Palette

### 2.1 Brand / Primary

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#A855F7` | Solid fallback for primary icon color, focus rings, links |
| `--color-primary-dark` | `#7E22CE` | Primary text on light bg, pressed state |
| `--color-primary-light` | `#F3E8FF` | Light tint backgrounds (selected states, subtle highlights) |
| `--gradient-brand` | `linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)` | Header background, main "add" button, active tab pill, progress bar fill |
| `--color-accent` | `#F472B6` | Secondary accent — favorite star fill, small highlight badges |

### 2.2 Neutrals

| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | `#FAF9FC` | App background (very slight warm-purple tint, not flat gray) |
| `--color-surface` | `#FFFFFF` | Cards, bars, modals |
| `--color-border` | `#E9E5F0` | Card borders / dividers (warm-tinted gray, not default Tailwind gray) |
| `--color-text-primary` | `#1F2937` | Primary text (gray-800) |
| `--color-text-secondary` | `#6B7280` | Secondary text / meta (gray-500) |
| `--color-text-disabled` | `#D1D5DB` | Disabled / placeholder (gray-300) |

### 2.3 Semantic

| Token | Hex | Usage |
|---|---|---|
| `--color-success` | `#22C55E` | Checked-item accent, success toast |
| `--color-warning` | `#F59E0B` | Warnings, low-confidence states |
| `--color-danger` | `#EF4444` | Delete actions, error text/icons |
| `--color-info` | `#3B82F6` | Informational banners |

### 2.4 Category Colors (mapped to `categories` table)

Each category gets a fixed icon + color pair, used as the category header chip, and as a thin left/right accent bar (logical: `border-s-4`) on its items.

| Category (Hebrew) | Icon | Background | Text | Accent |
|---|---|---|---|---|
| ירקות ופירות | 🥦 | `#DCFCE7` | `#166534` | `#22C55E` |
| מוצרי חלב | 🥛 | `#DBEAFE` | `#1E40AF` | `#3B82F6` |
| בשר ודגים | 🍗 | `#FFE4E6` | `#9F1239` | `#F43F5E` |
| מאפים | 🥐 | `#FEF3C7` | `#92400E` | `#F59E0B` |
| יבשים | 🌾 | `#FEF0E0` | `#9A3412` | `#EA580C` |
| ניקיון | 🧼 | `#CFFAFE` | `#155E75` | `#06B6D4` |
| שתייה | 🥤 | `#EDE9FE` | `#5B21B6` | `#8B5CF6` |
| קפואים | ❄️ | `#E0F2FE` | `#075985` | `#0EA5E9` |
| אחר | 🏷️ | `#F3F4F6` | `#374151` | `#6B7280` |

> Rule: a product with no category uses the **אחר** styling. Category color is a *tag*, never the only signal for checked/unchecked state (accessibility — see §7).

---

## 3. Typography

**Font:** Heebo (already loaded), fallback `sans-serif`. No secondary font — one family keeps RTL Hebrew rendering consistent.

| Role | Size | Weight | Line-height | Usage |
|---|---|---|---|---|
| App title (H1) | 20px | 700 | 1.25 | Header "רשימת הקניות שלי" |
| Category header (H2) | 14px | 700 | 1.3 | Sticky category chip label |
| Body | 15px | 500 | 1.4 | Product name (unchecked) |
| Body (checked) | 15px | 400 | 1.4 | Product name (checked) — + strikethrough |
| Meta / small | 13px | 400 | 1.3 | Counts, timestamps, helper text |
| Button label | 15px | 600 | 1 | All buttons |
| Input | 16px | 400 | 1.4 | Text inputs (16px minimum avoids iOS auto-zoom) |

---

## 4. Spacing & Radius

### 4.1 Spacing scale (Tailwind default scale — use these only, no arbitrary values)

`1 (4px)` · `2 (8px)` · `3 (12px)` · `4 (16px)` · `6 (24px)` · `8 (32px)` · `10 (40px)` · `12 (48px)`

- Card inner padding: `p-3` (12px)
- Gap between list item cards: `gap-2` (8px)
- Section (category group) spacing: `mt-6` (24px) between groups, `mb-2` (8px) between chip and first item
- Screen horizontal padding: `px-4` (16px)

### 4.2 Radius scale

| Token | Value | Usage |
|---|---|---|
| `rounded-md` | 8px | Quantity stepper buttons, small chips |
| `rounded-xl` | 12px | List item cards |
| `rounded-2xl` | 16px | Modals, empty-state panel |
| `rounded-3xl` | 24px | Header bottom corners, floating add-bar |
| `rounded-full` | 9999px | Tab pills, category chips, FAB, avatar/star buttons |

### 4.3 Shadows

| Token | Value | Usage |
|---|---|---|
| `shadow-card` | `0 1px 2px rgba(31,27,45,0.06)` | List item cards (resting) |
| `shadow-float` | `0 8px 24px rgba(31,27,45,0.12)` | Sticky header, bottom add-bar |
| `shadow-glow-primary` | `0 4px 14px rgba(168,85,247,0.35)` | Primary gradient button (add / FAB) |

---

## 5. Components

### 5.1 Header
- Background: `--gradient-brand`, white text, `rounded-b-3xl`, `shadow-float`.
- Title left-aligned in RTL flow (i.e., start-aligned), progress text as a small translucent white pill (`bg-white/20`, `rounded-full`, `px-2 py-0.5`, `text-xs`).
- Thin progress bar (`h-1.5 rounded-full bg-white/25`) under the title, fill = white, width = checked/total %.

### 5.2 Tab Bar
- Segmented pill control: container `bg-white/70` (or `bg-primary-light` on light bg) `rounded-full p-1`, two tabs.
- Active tab: white pill with `shadow-card` and `text-primary-dark font-semibold` **or** filled with `--gradient-brand` + white text (pick one and stay consistent — recommend gradient fill for the "playful" direction).
- Inactive tab: transparent, `text-text-secondary`.
- Touch target ≥ 44px tall.

### 5.3 Category Chip (sticky group header)
- `inline-flex items-center gap-1.5`, `rounded-full`, `px-3 py-1`, background = category background color, text = category text color, `text-sm font-bold`.
- Icon (emoji) first in visual order (right-most in RTL), then name, then item count in parentheses (`text-xs font-normal opacity-70`).
- Sticky under the tab bar (`sticky top-[…] z-10`) while its group is in view.

### 5.4 List Item Card
- `bg-surface rounded-xl shadow-card`, `border-s-4` colored with the item's category accent (omit border, or use neutral border, for "אחר").
- Layout (RTL, right→left visual order): checkbox circle → product name → quantity stepper → delete icon.
- Checkbox: 24px circle, `border-2 border-gray-300` unchecked → `bg-success border-success` checked with white check icon, **scale-pop animation** on check (120ms ease-out).
- Checked state: card `opacity-60`, text `line-through text-text-secondary` — never color alone (a11y).
- Checked items animate to the bottom of the list (existing sort rule) with a short slide transition (150–200ms).
- Quantity stepper: pill container `bg-bg rounded-lg`, `−` / `+` buttons 36×44px, value centered, disable `−` at quantity 1.
- Delete icon: ghost, `text-text-disabled` → `text-danger` on hover/focus, 44×44px tap target.

### 5.5 Add Item Bar (bottom, fixed)
- Floating bar: `bg-surface rounded-full shadow-float`, margin `m-4`, input fills most of the width, submit button is a circular gradient FAB (`--gradient-brand`, `shadow-glow-primary`, white "+"/arrow icon), 48px.
- Optional category selector: small chip/select to the start of the input, not blocking submission if skipped (per PRD).

### 5.6 Favorites
- Favorite product row: same card style, star button at the start (RTL), filled `--color-accent` star when favorited, outline `text-text-disabled` when not.
- Already-in-list indicator: small `✓ ברשימה` badge in `--color-primary-light` background, `--color-primary-dark` text, `rounded-full text-xs px-2 py-0.5`.
- One-tap add: tapping the row (not the star) adds to list with a brief success pulse (scale 1 → 1.03 → 1, 150ms) on the badge appearing.

### 5.7 Buttons (generic)

| Variant | Style |
|---|---|
| Primary | `--gradient-brand` fill, white text, `rounded-full`, `shadow-glow-primary`, min-height 44px |
| Secondary | `bg-transparent border-2 border-primary text-primary-dark`, `rounded-full` |
| Danger / destructive | `text-danger`, ghost (no fill) until confirm step, used for "נקה מסומנים" and delete confirmations |
| Disabled | `opacity-40 cursor-not-allowed`, no hover/active changes |

### 5.8 Empty State
- Centered icon (large emoji, e.g. 🛒), friendly short Hebrew copy ("הרשימה ריקה — בואו נתחיל לקנות!"), optional secondary line pointing at the add bar.

### 5.9 Loading Skeleton
- Pulsing (`animate-pulse`) card shapes matching the List Item Card geometry, `bg-border` tone, no sharp color — keep neutral so it doesn't visually compete with real content.

---

## 6. Motion

- Default transition: `150ms ease-out` for color/opacity/transform changes.
- Checkbox check: `120ms` scale-pop (0.9 → 1.05 → 1).
- Item check → move to bottom: `200ms` ease, slight fade during reorder.
- New item added: fade+slide in from the add bar (`200ms`).
- Respect `prefers-reduced-motion`: fall back to opacity-only transitions, no transform/slide.

---

## 7. Core UX Principles

1. **One thumb, one hand.** Every primary action (add, check, adjust quantity) must be reachable and tappable (≥44px) in the bottom two-thirds of the screen.
2. **Color + icon + shape, never color alone.** Category color-coding and checked/unchecked states always pair with an icon, strikethrough, or shape change — never rely on hue alone (WCAG + colorblind users).
3. **Instant, optimistic, reversible.** Every mutation updates the UI immediately and rolls back silently on failure (existing architecture decision); destructive actions (delete, clear checked) get a brief undo window where feasible.
4. **Scan, don't read.** The list should be understandable at a glance via category chips + icons while someone is mid-aisle in a supermarket, not require reading every line of text.
5. **Calm by default, delightful at completion.** Keep everyday interactions quick and unobtrusive; reserve the most playful motion/color (gradient glow, pop animations) for moments of positive feedback — adding, checking off, finishing the whole list.

---

## 8. Accessibility

- Contrast: all text/background pairs in §2 meet WCAG AA (verify any new pairing with a contrast checker before shipping).
- All interactive elements: Hebrew `aria-label`, visible focus ring (`ring-2 ring-primary ring-offset-2`), full keyboard navigation.
- Checked state always shown via strikethrough + reduced opacity, not color alone.
- Lighthouse Accessibility target: > 90 on mobile (existing project requirement).

---

## 9. Tailwind Config Reference

Add these to `tailwind.config.js` under `theme.extend` so the tokens above are usable as utility classes (`bg-primary`, `text-primary-dark`, `shadow-card`, etc.) instead of hardcoded hex values in components:

```js
theme: {
  extend: {
    fontFamily: {
      heebo: ['Heebo', 'sans-serif'],
    },
    colors: {
      primary: {
        DEFAULT: '#A855F7',
        dark: '#7E22CE',
        light: '#F3E8FF',
      },
      accent: '#F472B6',
      bg: '#FAF9FC',
      surface: '#FFFFFF',
      border: '#E9E5F0',
      success: '#22C55E',
      warning: '#F59E0B',
      danger: '#EF4444',
      info: '#3B82F6',
    },
    boxShadow: {
      card: '0 1px 2px rgba(31,27,45,0.06)',
      float: '0 8px 24px rgba(31,27,45,0.12)',
      'glow-primary': '0 4px 14px rgba(168,85,247,0.35)',
    },
    backgroundImage: {
      'gradient-brand': 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
    },
  },
},
```

Category colors stay as a JS map (not Tailwind theme tokens) since they're looked up dynamically by `category.name` — keep them in a single `src/lib/categoryStyles.js` constant mirroring the table in §2.4.
