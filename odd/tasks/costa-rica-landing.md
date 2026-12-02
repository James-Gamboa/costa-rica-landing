# Feature: costa-rica-landing

## Objective
Implement the 6-section Costa Rica landing page defined in `DESIGN.md` as a Next.js app, using shadcn/ui primitives wherever they fit.

## Problem / Why
The design exists only as a canvas (claude.ai artifact) and `DESIGN.md`. We need production code that follows the token system exactly.

## Scope
- Next.js 16 (App Router, `src/`), Tailwind v4, shadcn/ui (radix-nova preset).
- Port `tokens.css` (primitives → semantic → component tokens) into `src/app/globals.css`, and map shadcn theme variables to the semantic tokens.
- Sections: Hero (+nav), Destinos, Experiencias, Editorial + pilares, CTA, Footer.
- shadcn components used: Button (variants primary/secondary/inverse via cva), Input, Label, Checkbox, Sheet (mobile menu).

## Constraints
- DESIGN.md is the source of truth; TBD items stay TBD (no guessing).
- No hardcoded colors/px in components; tokens only.
- Copy in Spanish with voseo, taken verbatim from `Landing.dc.html`.
- Carousel paging is TBD → pager is static.
- Mobile menu panel is TBD → provisional shadcn Sheet with the same 4 nav links (flagged).

## TDD
- Mode: strict (source: user global config "Strict TDD Mode: enabled").
- Runner: Vitest + Testing Library (`pnpm test`).

## Tasks
- [x] T1 Scaffold Next.js + Tailwind v4 + shadcn; add input/label/checkbox/sheet; copy 14 images to `public/images`.
- [x] T2 Test setup (vitest config, jsdom, jest-dom) + RED tests for page structure and a11y contract.
- [x] T3 Port tokens + shadcn theme mapping into `globals.css`; Poppins via `next/font`.
- [x] T4 Atoms/molecules: Button variants, IconButton, ArrowLink, Logo, icons, cards.
- [x] T5 Organisms/sections + page composition; tests GREEN.
- [x] T6 Verify: `pnpm test`, `pnpm lint`, `pnpm build`.

## Acceptance criteria
- One H1 ("Pura Vida"); each section is `<section aria-labelledby>` with an H2; cards use H3.
- Hero image eager + high priority; all other images lazy, with width/height and alt.
- Subscription form: labeled email (autocomplete=email), consent checkbox, secondary button.
- All icon buttons have aria-label; decorative SVGs and repeat band are aria-hidden.
- Build, lint and tests pass.

## Progress / Evidence
- T1: scaffold done, `pnpm install` OK, shadcn init OK, 14 images copied.
- T2: `vitest.config.mts` (jsdom, react, tsconfig paths), `vitest.setup.ts` (jest-dom, cleanup, ResizeObserver stub), `"test": "vitest run"`. RED observed: `pnpm test` -> 20 failed / 20 (default create-next-app page). Tests in `src/app/page.test.tsx`.
- T3: tokens ported into `src/app/globals.css` (primitives/semantic/component, container-query scale, shadcn vars mapped, `@theme inline` brand colors, no dark theme). Poppins via next/font (400-700 + italic 500), `<html lang="es">`, Spanish metadata.
- T4: atoms (icons, logo, icon-button, arrow-link, cta-button, photo), molecules (destination/category/pillar cards, photo-tile, pager, subscribe-form, site-nav), content in `src/content/landing.ts`. shadcn Button extended (primary/secondary/inverse, size brand); stock `secondary` replaced by the design's secondary.
- T5: organisms hero, destinations, experiences, editorial, cta-band, site-footer composed in `src/app/page.tsx` under `.ds-scope`. `pnpm test` GREEN: 20 passed / 20.
- T6: `pnpm test` 20 passed; `pnpm lint` no output (clean); `pnpm build` compiled, TypeScript OK, static pages 4/4.
- TBD kept: mobile menu panel (provisional Sheet), carousel paging (static pager), form backend (no-op submit), image `sizes` strings, reduced-motion, photo-to-author credit mapping, official logo.

## Iteration 2 — motion, interactions, TBD closure (user request 2026-11-30)
User approved the visual result and asked to add animations/interactions and resolve every TBD.
Not resolvable without inventing facts (kept, reported): official logo (DESIGN.md forbids recreating it), photo-to-author credit mapping.

- [ ] T7 Motion foundation: `--dur-*`/easing tokens, scroll-reveal (IntersectionObserver, client), hero entrance, hover micro-interactions (photo zoom, card arrow nudge, button press). Full `prefers-reduced-motion` support (closes reduced-motion TBD).
- [ ] T8 Experiences carousel: shadcn Carousel (embla) on photo tiles, pager wired (live "n / total", prev/next, disabled at ends, keyboard, swipe, aria-live).
- [ ] T9 Mobile menu final: Sheet panel styled with tokens (green brand panel, big links, logo, close), closes on link click; `--nav-height` mobile value; nav links active/hover states.
- [ ] T10 Subscribe form: client validation (required/email format, consent required), error state per DESIGN.md §5 Field (2px error border + icon + ink text, aria-invalid/aria-describedby), success state, disabled/loading state of button per DESIGN.md (surface bg, primary text, subtle inset border).
- [ ] T11 Image `sizes` strings per component from layout tokens.
- [ ] T12 Update DESIGN.md: replace closed TBDs with the decisions taken; tests for T7–T10; `pnpm test`, `pnpm lint`, `pnpm build`.

### Iteration 2 evidence
- RED: `pnpm test` -> 5 files failed / 6 failed tests (reveal, pager, photo-carousel: modules missing; site-nav: no "Cerrar menú"/logo in panel; subscribe-form: no validation messages, success flow timed out).
- T7: motion tokens in `globals.css` (`--dur-base/slow`, `--ease-entrance`, `--stagger`, `--zoom-scale`), `Reveal` client component (IO, once, visible without IO/JS), hero CSS entrance, `.zoom-frame` photo zoom, arrow nudge, button/icon-button press; all gated by `prefers-reduced-motion` (+ global collapse rule).
- T8: shadcn `carousel.tsx` (embla) + `PhotoCarousel`, `Pager` (props-driven, aria-live), `useCarouselProgress`; basis from new `--per-view-photo` (4/2/1.2). Tests use a mocked embla api.
- T9: Sheet panel on `--bg-brand`, H2 links, logo, 50px "Cerrar menú", closes on link; mobile `--nav-height: var(--space-9)`; link hover underline.
- T10: `SubscribeForm` validation/error/loading/success; brand Button + IconButton disabled styles.
- T11: `sizes` required on `Photo`, set per component.
- T12: DESIGN.md updated (§2 motion tokens, §2.3 nav-height/per-view, §5 button/pager/form/nav/carousel, §7 sizes, §9 motion).
- Setup: `vitest.setup.ts` gains `matchMedia` and `IntersectionObserver` stubs (embla needs them); the Reveal fallback test stubs IO to undefined.
- GREEN: `pnpm test` 36 passed (20 original untouched + 16 new); `pnpm lint` clean; `pnpm build` OK.
- Still TBD on purpose: official logo, photo-to-author credit mapping, real subscribe endpoint.

## Iteration 3 — Unsplash photos + favicon (user request 2026-11-30)
- [x] T13 Replace flagged photos with Unsplash: Romance (Paul Bill), Aventura cascada (Kevin Calvo, 29KB), CTA (Alexiz Mora, 117KB). Alt texts written from the actual images; credits added to footer and DESIGN.md §10; old files removed. Editorial kept (real Monteverde photo; Unsplash options >150KB).
- [x] T14 Favicon: original "CR" monogram `src/app/icon.svg` (brand green + mint). User asked to recreate the official Visit Costa Rica logo; declined (real organization's trademark). Default `favicon.ico` removed.
- Evidence: `pnpm test` 36 passed; `pnpm lint` clean; `pnpm build` OK, `/icon.svg` route generated.

## Iteration 4 — mobile bugs (user report 2026-11-30)
- [x] T15 Horizontal overflow on mobile (+21px): Tailwind v4 `container` utility (width:100% + breakpoint max-widths) collided with the design `.container`. Reset with `width: auto; max-width: none`. Also fixed desktop, where content was capped at 1280px.
- [x] T16 Editorial pink band: desktop min-height (640px) left large empty areas on mobile; mobile now uses `--row-spacing` padding.
- Evidence (browser, prod build): 375px → scrollWidth 375, 0 overflowing elements; 1440px → container 1290px (= 1440 − 2×75). `pnpm test` 36 passed, build OK.

- [x] T17 1px white edge at 320px: brand Button inherited shadcn `shrink-0 whitespace-nowrap`; "Descubrí más actividades" (303px) overflowed the 285px column. Brand size now `min-h`, `max-w-full`, `shrink`, wraps; icon box stretches. Verified 320/340/360/375/390/414 → 0 overflow.
- [x] T18 Carousel photos 4 → 7 (Unsplash): solo traveler (Sushanta Rokka), waterfall rappel (Outward Bound Costa Rica), surfers (Luis Desiro, 31KB — 1KB over the card budget, accepted). Rejected: coffee (out of focus), wave without surfer; no free usable photo for "De Lujo" or hot springs. RED→GREEN on image count test (14→17). Credits in footer + DESIGN.md §10.

- [x] T19 Carousel 7 → 9: "De Lujo" pool with palms and sea (The Anam, 30KB) and "Bienestar" steaming hot-spring terraces in rainforest (tatonomusic, Tabacón-tagged, 24KB). Rejected: overcast villa, man posing with phone. RED→GREEN (image count 17→19). Browser: 9 slides, counter "1 / 3", no overflow. Every category now has at least one photo.

- [x] T20 Social links hover/focus-visible: fill with the secondary action pair (green-900 bg, green-200 icon, 6.31:1) + small icon lift gated by reduced motion. Browser: hovered Instagram → bg rgb(0,82,64), color rgb(196,220,196).

- [x] T21 Flatten layout: `src/{app,components,content,hooks,lib}` moved to the repo root (user request). Updated `tsconfig.json` alias (`@/*` → `./*`), `components.json` css path, `vitest.config.mts` include. Paths above in this doc that start with `src/` now live at the root. Evidence: 36 tests pass, lint clean, build OK, utilities present in built CSS.

## Next step
Visual review with `pnpm dev` (motion, carousel, sheet, form, favicon never seen in a browser). Open: official logo (won't be recreated), Wikimedia file-to-author mapping, real subscribe endpoint, pager counts pages not slides.
