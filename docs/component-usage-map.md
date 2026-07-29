# MSC OI Component Usage Map

## Polite Chaos

- `HomeHeroSection`: landing hero.
- `Showreel`: landing visual intro.
- `Spotlight`: landing game preview visual section.
- `CTACard`: landing CTA and game CTA.
- `Footer`: global footer on public pages.
- `Button`, `Copy`, `Menu`: shared interaction and navigation primitives.

## Juno Watts

- `ServicesSection` via `JunoOfferingsSection`: landing offerings cards for courses, game, and events.
- Source kept under `src/vendors/juno`.
- CSS is scoped under `.msc-vendor-juno` to preserve the Juno design without leaking global selectors.

## Otis Valen

- `StatsSection` via `OtisStatsSection`: landing platform stats for component sets, game tracks, and ranks.
- Source kept under `src/vendors/otis`.
- CSS is scoped under `.msc-vendor-otis` to preserve the Otis design without leaking global selectors.

## Architecture Notes

- Platform data is separated under `src/features/*/mock.ts` and accessed through `src/lib/api.ts`.
- React Query uses the mock API boundary now and can be replaced with backend fetchers later.
- Locale routes live under `src/app/[locale]`; English and Arabic messages live under `messages/`.
- The visual component structures and class names are preserved; MSC-specific content is injected through existing props or wrapper `html` props.
