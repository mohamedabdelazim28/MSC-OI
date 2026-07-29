# Microsoft Student Clubs OI Platform

Production-ready frontend architecture for Microsoft Student Clubs OI (MSC OI), using reusable components from all three extracted projects: Polite Chaos, Juno Watts, and Otis Valen.

## Folder Structure

```text
/src/app/[locale]
  page.tsx
  courses/
  game/
  dashboard/
  auth/
/src/components
  reused visual components
  vendor-sections/
/src/vendors
  juno/
  otis/
/src/features
  courses/
  game/
  dashboard/
  auth/
/src/lib
  api.ts
  queryKeys.ts
/messages
  en.json
  ar.json
```

## Routes

- `/en` and `/ar`: landing page.
- `/en/courses`: courses catalog.
- `/en/courses/[slug]`: course detail with chapters and lecture types.
- `/en/courses/[slug]/chapters/[chapterId]/lectures/[lectureId]`: lecture shell.
- `/en/game`: game overview, tracks, modes, ranks, leaderboards, and play flow.
- `/en/dashboard`: authenticated dashboard shell.
- `/en/auth`: login/register shell.

## Component Sources

- Polite Chaos powers the primary shell: hero, showreel, CTA, footer, menu, button, copy.
- Juno Watts powers the offerings cards through `JunoOfferingsSection`.
- Otis Valen powers the platform stats through `OtisStatsSection`.

See `docs/component-usage-map.md` for the full mapping.

## Data

Mock data lives in:

- `src/features/courses/mock.ts`
- `src/features/game/mock.ts`
- `src/features/dashboard/mock.ts`

The future backend boundary is `src/lib/api.ts`.

## Verification

```bash
npm install
npm run build
```
# MSC-OI
# MSC-OI
