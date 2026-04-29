# VibeFurnish

React web app that helps users furnish a living room by building around
an anchor furniture piece. Users upload a photo, describe their vibe
(via tags or free text), and get a mood board with color-matched product
recommendations.

## Tech Stack

- React 18 + Vite
- Tailwind CSS (via @tailwindcss/vite plugin)
- Client-side only, no backend
- Mock product catalog (real retailer APIs later)

## Commands

- `npm run dev` — Dev server on port 5173
- `npm run build` — Production build
- `npm run lint` — ESLint

## Architecture

- `src/components/` — Reusable UI (ProductCard, MoodBoard, PaletteStrip, TagSelector)
- `src/pages/` — Step pages (UploadStep, VibeStep, ResultsStep)
- `src/data/` — Mock catalog and vibe-to-palette mappings
- `src/utils/` — Recommendation scoring, color helpers
- `src/hooks/` — Custom hooks (useImageUpload)

## App Flow (3 steps)

1. Upload: User uploads anchor piece photo + optional name
2. Vibe: User selects style tags (up to 4) and/or types free description
3. Results: Mood board (user's image as centerpiece + vibe-colored tiles)
   plus 6 product recommendations color-matched to the palette

## Design

- Fonts: "DM Sans" (body), "Instrument Serif" (headings) — load from Google Fonts
- Warm, earthy color scheme. Accent color: #C67B4F
- Background: #FAFAF7
- Cards have hover lift animations
- Mood board: 5-tile asymmetric grid layout

## Code Style

- Functional components only
- Named exports from component files
- Tailwind for styling; inline styles OK for dynamic values only
- Keep components under 150 lines

## Important

- Product catalog lives in src/data/catalog.js — single source of truth
- Mood board complementary tiles are gradient placeholders for now
  (will be AI-generated room vignettes in production)
- Product matching scores by style tag overlap, not by color extraction yet
- Never hardcode product data in components — always import from catalog

## Agent skills

### Issue tracker

Issues live in GitHub Issues (`yanayuan0/vibe-furnish`). See `docs/agents/issue-tracker.md`.

### Triage labels

Default label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout — one `CONTEXT.md` at the repo root plus `docs/adr/`. See `docs/agents/domain.md`.