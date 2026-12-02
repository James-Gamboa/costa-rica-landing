# DESIGN.md — Costa Rica Landing

Source of truth: the design canvas *Costa Rica — Sistema de diseño y landing*
(https://claude.ai/artifact/GLfjj9DzzPKtxCJDexFQAg), files `project/tokens.css`
and `project/Landing.dc.html`. Every value below is copied from `tokens.css`.
Anything the design does not define is marked **TBD**. Do not fill a TBD with a
guess; ask or leave it.

The system was reverse-engineered from the home page of es.visitcostarica.com
(Drupal 10 theme, `--c-*` CSS variables). The original variable names are kept
next to each primitive for traceability.

---

## 1. Overview

**Purpose.** This is a short landing page (6 sections) that invites travelers
to explore Costa Rica's regions, choose a travel style, read one editorial story
and take the traveler quiz. Other screens built from this file must reuse the
same tokens and components.

**Brand tone.** Warm, relaxed, nature-first ("Pura Vida"). Copy is short and
inviting, written in Spanish with **voseo** ("Explorá", "Descubrí", "Suscribite").
The source site mixed tú, vos and usted; this system standardizes on voseo.

- Headlines: 2–5 words, a noun or an invitation, no final period ("Destinos destacados", "Viajá a tu ritmo").
- CTAs: verb + object, 2–4 words ("Empezá tu viaje", "Hacer el test", "Leer la historia").
- Descriptions: 1–3 warm, sensory sentences in second person.
- Eyebrows: a category name in uppercase ("REGIONES DE COSTA RICA").

**Design principles**

1. **Photography leads.** Full-bleed nature photography takes up about half of the page. Color and type frame it; they never compete with it.
2. **Color comes in flat blocks.** Each section is one solid background from the palette. The change of background color is the section divider. There are no shadows, no decorative gradients and no gutters between sections.
3. **One family, contrast through scale.** Poppins only. Hierarchy comes from size (a 200 px display word against 16 px body), not from mixing typefaces.
4. **Fluid, not boxed.** Margins and gutters are percentages of the container. There is no maximum content width.
5. **Accessible as drawn.** Every text and background pair meets WCAG AA. Text over photos always gets a token overlay.

---

## 2. Token collections

The three layers in `tokens.css` are:

- **Primitives** (`--cr-*`, `--space-*`, `--radius-*`, `--fs-*`, …) hold raw values.
- **Semantic** tokens (`--bg-*`, `--text-*`, `--action-*`, `--border-*`, `--feedback-*`) reference primitives.
- **Component** tokens (`--btn-*`, `--card-*`, …) reference semantic tokens or size primitives.

Components consume semantic or component tokens, never primitives.

### 2.1 Primitives

#### Color

| Token | Value | Source variable (site) | Use |
|---|---|---|---|
| `--cr-green-900` | `#005240` | `--c-primary`, `--c-text`, `--c-bg-green-dark` | Brand green: body text, secondary action, editorial background |
| `--cr-green-200` | `#c4dcc4` | `--c-bg-green`, `--c-text-green` | Mint: headings on dark, pillar background |
| `--cr-yellow-300` | `#fedd74` | `--c-bg-yellow-dark`, `--c-highlight-yellow` | Primary action, CTA band |
| `--cr-yellow-100` | `#ffe89e` | `--c-bg-yellow`, `--c-warning` | Soft yellow surfaces, button icon box |
| `--cr-pink-100` | `#ffc6de` | `--c-bg-pink` | Pink surfaces (editorial band, pillar) |
| `--cr-pink-300` | `#fa97f1` | `--c-bg-pink-med`, `--c-highlight-pink` | Decorative repeated type only |
| `--cr-pink-500` | `#e458d7` | `--c-bg-pink-dark` | Focus ring |
| `--cr-blue-100` | `#b6e0e0` | `--c-bg-blue` | Accent surface (not used in the landing) |
| `--cr-blue-500` | `#49a2a2` | `--c-bg-blue-dark` | Not used in the landing; never under sand text |
| `--cr-orange-500` | `#ff6e2e` | `--c-bg-orange` | Not used in the landing; never under sand text |
| `--cr-red-300` | `#ff6867` | `--c-bg-red` | Not used in the landing |
| `--cr-red-500` | `#f74c4b` | `--c-bg-red-dark`, `--c-error` | Not used in the landing |
| `--cr-red-700` | `#de3535` | `--c-bg-xdark` | Error border |
| `--cr-ink` | `#0c0f0f` | `--c-text-dark`, `--c-bg-black` | Dark surfaces, text on yellow |
| `--cr-sand` | `#fcfaf2` | `--c-bg-sand`, `--c-text-light` | Warm light surface, text on dark/photo |
| `--cr-white` | `#ffffff` | `--c-background` | Page background, card background |
| `--cr-black-a25` | `rgba(0,0,0,0.25)` | — | Overlay stop |
| `--cr-black-a45` | `rgba(0,0,0,0.45)` | — | Overlay stop |
| `--cr-black-a50` | `rgba(0,0,0,0.5)` | Site image overlay | Reference only (fails AA, see §9) |
| `--cr-black-a60` | `rgba(0,0,0,0.6)` | — | Default overlay |
| `--cr-black-a70` | `rgba(0,0,0,0.7)` | — | Overlay stop |
| `--cr-black-a75` | `rgba(0,0,0,0.75)` | — | Overlay stop |
| `--cr-ink-a00` | `rgba(12,15,15,0)` | — | Transparent gradient stop |
| `--cr-ink-a80` | `rgba(12,15,15,0.8)` | — | Placeholder hatch |
| `--cr-sand-a20` | `rgba(252,250,242,0.2)` | — | Dividers on dark |

#### Typography primitives

| Token | Value |
|---|---|
| `--font-family` | `'Poppins', Helvetica, Arial, sans-serif` |
| `--fw-regular` / `--fw-medium` / `--fw-semibold` / `--fw-bold` | 400 / 500 / 600 / 700 |
| `--rem` | 10px (`html { font-size: 62.5% }` on the source site) |

The type scale is in §3. It is defined responsively on `.ds-scope > *`.

#### Spacing (base 10 px)

| Token | Value | Typical use |
|---|---|---|
| `--space-0` | 0px | Reset |
| `--space-1` | 5px | Tight gaps, focus offset |
| `--space-2` | 10px | Icon–label gap, chip padding-y |
| `--space-3` | 15px | Card inner gap, mobile gutter |
| `--space-4` | 20px | Button icon gap, field padding-x |
| `--space-5` | 30px | Card padding, button padding-x, row gap |
| `--space-6` | 40px | Block gap |
| `--space-7` | 50px | Social button size |
| `--space-8` | 60px | Section rhythm (mobile), stack-8 |
| `--space-9` | 80px | Section rhythm (tablet/desktop) |
| `--space-10` | 120px | Large section rhythm |
| `--space-11` | 160px | Largest spacer |

#### Radius, borders, sizes, motion

| Token | Value | Use |
|---|---|---|
| `--radius-none` | 0px | Photo tiles (experiences) |
| `--radius-sm` | 5px | Buttons, cards, fields, images |
| `--radius-pill` | 10em | Chips |
| `--border-1` / `--border-2` | 1px / 2px | Dividers / error and focus |
| `--size-control` | 50px | Button height, icon box, icon button, field height |
| `--size-icon` | 20px | Icons (estimated; the source value is TBD) |
| `--size-icon-sm` | 16px | Arrow inside links |
| `--dur-fast` | 150ms | Hover and press feedback |
| `--dur-base` | 300ms | Small state changes; Sheet open/close |
| `--dur-slow` | 600ms | Entrances (reveal, hero) and photo zoom |
| `--ease-standard` | `cubic-bezier(.2, 0, 0, 1)` | Hover, press, zoom |
| `--ease-entrance` | `cubic-bezier(.16, 1, .3, 1)` | Reveal and hero entrance |
| `--stagger` | 80ms | Delay step between siblings, multiplied by an integer |
| `--zoom-scale` | 1.05 | Photo scale on card hover |

The source site's motion values were never defined; these are the landing's decisions. All motion follows the rule in §9 Motion.

#### Shadows

None. The system is flat. If a shadow is needed, it is **TBD** and must be added as a token first.

#### Breakpoints

The system resolves breakpoints with **container queries** on `.ds-scope`
(`container-name: scope`), so a component responds to its own container width.

| Name | Container width | Notes |
|---|---|---|
| Mobile | `< 740px` | `@container scope (max-width: 739px)` |
| Tablet | `740px – 1199px` | `@container scope (max-width: 1199px)` |
| Tablet (small) | `740px – 959px` | Only changes `--fs-display` |
| Desktop | `≥ 1200px` | Base values |

Reference artboards: desktop 1440, tablet 768, mobile 375.

### 2.2 Semantic

| Token | References | Use |
|---|---|---|
| **Surface** | | |
| `--bg-page` | `--cr-white` | Default page background |
| `--bg-surface` | `--cr-sand` | Warm surfaces: destinations section, footer |
| `--bg-inverse` | `--cr-ink` | Dark section (experiences) |
| `--bg-brand` | `--cr-green-900` | Editorial panel |
| `--bg-accent-yellow` | `--cr-yellow-300` | CTA band |
| `--bg-accent-yellow-soft` | `--cr-yellow-100` | Pillar "Biodiversidad" |
| `--bg-accent-pink` | `--cr-pink-100` | Editorial repeat band, pillar "Cultura" |
| `--bg-accent-mint` | `--cr-green-200` | Pillar "Sostenibilidad", inverse button icon box |
| `--bg-accent-blue` | `--cr-blue-100` | Available; not used in the landing |
| **Overlay** | | |
| `--bg-overlay` | `--cr-black-a60` | Flat veil over photos |
| **Text** | | |
| `--text-primary` | `--cr-green-900` | Default text and headings on light surfaces |
| `--text-strong` | `--cr-ink` | Text on yellow and medium pink |
| `--text-on-dark` | `--cr-sand` | Text on ink, green or photo |
| `--text-on-brand` | `--cr-green-200` | Headings on ink or green |
| `--text-highlight` | `--cr-pink-300` | Decorative display type only |
| `--text-on-image` | `--cr-sand` | Hero text |
| **Action** | | |
| `--action-primary-bg` / `-fg` / `-icon-bg` | `--cr-yellow-300` / `--cr-ink` / `--cr-yellow-100` | Primary button |
| `--action-secondary-bg` / `-fg` / `-icon-bg` | `--cr-green-900` / `--cr-green-200` / `--cr-ink` | Secondary button, search button |
| `--action-inverse-bg` / `-fg` | `--cr-sand` / `--cr-green-900` | Button on dark or green, filled icon button |
| `--action-link` | `--cr-green-900` | Links on light |
| `--focus-ring` | `--cr-pink-500` | Focus outline (defined by this system; the source site has none) |
| **Border** | | |
| `--border-default` | `--cr-green-900` | Field border, list and footer dividers |
| `--border-subtle` | `--cr-green-200` | Panels, disabled button |
| `--border-on-dark` | `--cr-sand-a20` | Dividers on ink (category cards) |
| **Feedback** | | |
| `--feedback-error` | `--cr-red-700` | Error border (never the only signal) |
| `--feedback-error-text` | `--cr-ink` | Error message text |
| `--feedback-warning-bg` | `--cr-yellow-100` | Warning surface |
| `--feedback-success-bg` | `--cr-green-200` | Success surface |

### 2.3 Component

| Token | References | Use |
|---|---|---|
| `--btn-height` | `--size-control` | Button height |
| `--btn-radius` | `--radius-sm` | Button corners |
| `--btn-pad-x` | `--space-5` | Right padding of button label |
| `--btn-icon-box` | `--size-control` | Square icon box at the left of the button |
| `--btn-gap` | `--space-4` | Gap between icon box and label |
| `--chip-radius` | `--radius-pill` | Chip |
| `--chip-pad-y` / `--chip-pad-x` | `--space-2` / `--space-4` | Chip padding |
| `--field-height` | `--size-control` | Input height |
| `--field-radius` | `--radius-sm` | Input corners |
| `--field-border` | `--border-default` | Input border color |
| `--card-radius` | `--radius-sm` | Card and image corners |
| `--card-pad` | `--space-5` | Floating card padding |
| `--card-bg` | `--cr-white` ⚠ | Floating card background. It references a primitive; it should reference `--bg-page`. Fix it when you touch this token. |
| `--nav-height` | `105px` ⚠ | Header min-height (raw value, taken from the site's `--header-height` at ≥740). Below 740 it becomes `--space-9` (80px): the compact header holds only the logo and two icon buttons. |
| `--per-view-photo` | `4` / `2` / `1.2` | Experiences carousel slides visible (desktop / tablet / mobile). The 1.2 shows a peek of the next slide. Set in the responsive scale, not on `:root`. |
| `--hero-overlay` | `linear-gradient(180deg, --cr-ink-a00 30%, --cr-black-a60 100%)` | Bottom veil for generic photos |
| `--hero-overlay-strong` | `linear-gradient(180deg, --cr-black-a70 0%, --cr-black-a25 20%, --cr-black-a45 40%, --cr-black-a75 100%)` | Veil for the current hero photo. It protects the nav at the top and the headline at the bottom. |

#### Layout tokens (defined on `.ds-scope > *`, vary by breakpoint)

| Token | Desktop | Tablet | Mobile |
|---|---|---|---|
| `--grid-cols` | 12 | 8 | 4 |
| `--page-margin` | 5.2cqi | 5.2cqi | 5.5cqi |
| `--col-gap` | 2.5cqi | 2.5cqi | `--space-3` |
| `--row-gap` | `--space-5` | `--space-5` | `--space-5` |
| `--row-spacing` | `--space-9` | `--space-9` | `--space-8` |
| `--row-spacing-large` | `--space-10` | `--space-10` | `--space-8` |
| `--hero-min-h` | 880px | 960px | 680px |
| `--span-a` / `--span-b` / `--span-even` | 5 / 6 / 6 | 8 / 8 / 8 | 4 / 4 / 4 |
| `--cols-dest` | 4 | 2 | 2 |
| `--cols-cat` | 3 | 2 | 1 |
| `--cols-photo` | 4 | 2 | 2 |
| `--cols-pillar` | 3 | 3 | 1 |
| `--cols-foot` | 4 | 4 | 2 |
| `--nav-links` / `--nav-menu` | flex / none | none / inline-flex | none / inline-flex |

#### Output-format tokens (social and banner, at real canvas size)

| Token | Value |
|---|---|
| `--fmt-margin-social` | `--space-9` (80px on 1080) |
| `--fmt-margin-banner` | `--space-8` (60px on 1200×630) |
| `--fmt-safe-top-story` / `--fmt-safe-bottom-story` | 250px / 340px |
| `--fs-fmt-display` / `--fs-fmt-title` / `--fs-fmt-title-banner` | 160px / 96px / 72px |
| `--fs-fmt-body` | 40px |
| `--fs-fmt-min-social` / `--fs-fmt-min-banner` | 36px / 28px (minimum type size) |
| `--fmt-btn-height` | 100px |

---

## 3. Typography

**Family:** Poppins (Google Fonts, the only family). Load weights 400, 500, 600,
700 and italic 500:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,500&display=swap" rel="stylesheet">
```

| Weight | Role |
|---|---|
| 400 Regular | Body, descriptions, captions |
| 500 Medium | Lead, eyebrows, logo script (italic) |
| 600 SemiBold | All headings h1–h4, buttons, nav links, labels |
| 700 Bold | Display word in the hero only; logo wordmark |

**Scale** (px; classes in `tokens.css`):

| Style / class | Desktop ≥1200 | Tablet 740–1199 | Mobile <740 | Line height | Letter spacing | Weight | When to use |
|---|---|---|---|---|---|---|---|
| Display `.t-display` | 200 | 160 (120 at <960) | 80 | 1.1 | 0.1em | 700 | One per page: the hero word ("Pura Vida") |
| H1 `.t-h1` | 80 | 60 | 40 | 1 | 0 | 600 | Page title when there is no display hero |
| H2 large `.t-h2l` | 44 | 28 | 28 | 1 | 0 | 600 | Section titles |
| H2 `.t-h2` | 30 | 24 | 24 | 1 | 0 | 600 | Sub-section titles, card titles in floating cards |
| H3 `.t-h3` | 20 | 16 | 16 | 1 | 0 | 600 | Card titles, footer headline |
| H4 `.t-h4` | 15 | 15 | 15 | 1 | 0 | 600 | Small headings |
| Lead `.t-lead` | 22 | 20 | 18 | 1.4 | 0.5px | 500 | Hero intro (one per page). Tablet and mobile sizes are TBD on the source site. |
| Body `.t-body` | 16 | 15 | 15 | 1.4 | 0 | 400 | Paragraphs |
| Body strong `.t-body-strong` | 16 | 15 | 15 | 1.4 | 0 | 600 | Footer column headings |
| Button | 16 | 15 | 15 | 1.1 | 0.16px | 600 | Button labels, arrow links |
| Eyebrow `.t-eyebrow` | 14 | 14 | 14 | 1.15 | 2px, uppercase | 500 | Category above a section title |
| Caption `.t-caption` | 12 | 12 | 12 | 1.4 | 0 | 400 | Legal, credits, labels. 12px is the minimum size on web. |

Rules:

- Left-aligned text only.
- Keep paragraphs to 45–75 characters.
- Headlines run 3 lines at most.
- Use no more than two weights in one block.
- Use italics only in the logo.

---

## 4. Grid and layout

The grid is fluid with no `max-width`: `.container` applies
`margin-inline: var(--page-margin)`, and `.grid` / `.lp-split` use
`repeat(var(--grid-cols), minmax(0, 1fr))` with `column-gap: var(--col-gap)`.

| | Desktop (1440 artboard) | Tablet (768) | Mobile (375) |
|---|---|---|---|
| Columns | 12 | 8 (TBD on the source site) | 4 (TBD on the source site) |
| Margin | 5.2% → 75px | 5.2% → 40px | 5.5% → ~21px |
| Gutter | 2.5% of container → ~32px | 2.5% → ~19px | 15px (`--space-3`) |
| Max content width | none | none | none |

**Split pattern (`.lp-split`)**
- Desktop: the title block `.lp-split__a` spans columns 1–5, and the text or action block `.lp-split__b` spans the last 6 columns.
- Tablet and mobile: both blocks span every column, so they stack.
- `.lp-split--even` gives 6 + 6 columns on desktop and stacks below that.

**Vertical rhythm**
- Sections touch with no gap between them; the background color is the separator.
- `.section` uses `padding-block: var(--row-spacing)`: 80px on desktop and tablet, 60px on mobile.
- `.section--lg` uses `--row-spacing-large`: 120px, or 60px on mobile. It is used for the editorial panel and the CTA.
- Inside a section:
  - title → text: `--space-3`–`--space-5`;
  - text → action: `--space-5`;
  - header → content: `--space-8` (`.stack-8`).
- Full-bleed photo blocks have no padding.

**Stacks:** `.stack-1…8` use flex columns with gaps `--space-1…8`. `.row-2`, `.row-4` and `.row-5` are wrapping rows.

---

## 5. Components

All components are classes in `tokens.css` and use tokens only. The list
below covers what exists in the landing.

### Atoms

**Button `.btn`**
- **Anatomy:** a 50×50 icon box (`.btn__icon`, inline stroke SVG 20px) on the left, then the label. Height 50, radius 5, Poppins 600.
- **Variants:**
  - `--primary`: yellow-300 with ink text and a yellow-100 icon box.
  - `--secondary`: green-900 with mint text and an ink icon box.
  - `--inverse`: sand with green text and a mint icon box (on green or ink).
- **States:**
  - default;
  - hover: `filter: brightness(0.94)`;
  - focus-visible: 2px `--focus-ring` outline with offset `--space-1`;
  - active: moves down `--border-1`;
  - disabled (also the loading state): `--bg-surface` background, `--text-primary` text, icon box transparent, 1px inset `--border-subtle` outline (drawn as an inward outline, not a shadow), no hover or press.
- **Tokens:** `--btn-*`, `--action-*`, `--focus-ring`, `--fs-btn`, `--ls-btn`, `--dur-fast`.
- **A11y:**
  - Use a real `<a href>` for navigation and `<button>` for actions.
  - The icon is `aria-hidden="true"`.
  - The 50px height meets the touch target.

**Icon button `.icon-btn`**
- **Anatomy:** a 50×50 square, 1px `currentColor` border, radius 5, 20px icon.
- **Variants:** outline (inherits the text color) or `--filled` (inverse action colors).
- **Tokens:** `--size-control`, `--radius-sm`, `--size-icon`, `--action-inverse-*`.
- **A11y:** an `aria-label` is required ("Buscar", "Abrir menú", "Anterior", "Siguiente").

**Arrow link `.link-arrow`**
- **Anatomy:** label + 16px arrow, weight 600.
- **States:** hover underlines the label and moves the arrow by `--space-1`.
- **Inside `.card-cat`:** it uses the H3 size.
- **Tokens:** `--fs-btn`, `--size-icon-sm`, `--dur-fast`.
- **A11y:** the label must make sense on its own.

**Text styles:** `.t-display`, `.t-h1`, `.t-h2l`, `.t-h2`, `.t-h3`, `.t-h4`, `.t-lead`, `.t-body`, `.t-body-strong`, `.t-eyebrow`, `.t-caption` (see §3).
- Color utilities: `.c-primary`, `.c-strong`, `.c-on-dark`, `.c-on-brand`, `.c-highlight`.
- Background utilities: `.bg-page`, `.bg-surface`, `.bg-inverse`, `.bg-brand`, `.bg-yellow`, `.bg-yellow-soft`, `.bg-pink`, `.bg-mint`, `.bg-blue`.

**Field `.field`**
- **Anatomy:** `.field__label` (caption, 600) above `.field__input` (50px tall, 1px `--field-border`, radius 5, white background, body size), with an optional `.field__msg`.
- **States:**
  - default;
  - focus: 2px `--focus-ring` outline;
  - error (`.is-error`): 2px `--feedback-error` border, plus an icon and an ink message.
- **A11y:**
  - Every input has a `<label for>`.
  - On error, set `aria-invalid="true"` and `aria-describedby` pointing to the message.
  - Red is never the only signal.

**Checkbox `.check`**
- A native checkbox (20px, `accent-color: --cr-green-900`) with a caption label wrapping it.

**Icon `.ico`**
- Line icons on a 24 grid, 1.5 stroke, round caps, `currentColor`, 20px.
- The set: arrow, plus, search, globe, map, home, menu, alert, Instagram, Facebook, YouTube.
- Decorative icons get `aria-hidden="true"`.

**Image `.media`**
- An `<img>` with `width: 100%`, `object-fit: cover` and `object-position: var(--focus, 50% 50%)`.
- Set `--focus` inline to keep the subject in the crop.
- Fixed-ratio classes (`.card-dest__media`, `.card-photo`, `.card-pillar__media`, `.lp-photo-43`, `.lp-media-band__photo`) switch to `height: auto` and take their height from `aspect-ratio`.

**Logo `.logo`**
- A script line (`.logo__script`, "pura vida", italic 500, caption size) above the wordmark (`.logo__word`, "COSTA RICA", 700, H3 size, 2px tracking).
- The official brand logo is TBD; do not recreate it.

**Image placeholder `.ph`** (working atom)
- Reserves space and documents the file until a real image exists.
- Variants: default (green), `--sea`, `--sand`, `--mint`, `--pink`, `--ink`.
- No longer used in the landing.

### Molecules

**Destination card `.card-dest`**
- **Anatomy:** an `<a>` wrapping:
  1. the image (4:5, radius 5);
  2. a meta row (`.card-dest__meta`) with the H3 title and an arrow icon;
  3. a body line.
- **Tokens:** `--card-radius`, `--space-3`, `--text-primary`.
- **A11y:** the whole card is one link with an H3 title inside it.

**Category card `.card-cat`**
- **Anatomy:** an `<a>` with a 1px `--border-on-dark` top border and `--space-4` vertical padding. Inside: an arrow link in `--text-on-brand` at H3 size, then a body line.
- Used on `--bg-inverse`.

**Photo tile `.card-photo`**
- A 3:4 image with no radius, used in the experiences strip.

**Pillar card `.card-pillar`**
- **Anatomy:** a colored block (padding `--space-6` `--space-5`) holding a 1:1 image with radius 5, an H3 and a body line.
- **Variants** (one background per pillar): `.bg-yellow-soft`, `.bg-pink` or `.bg-mint`.
- Rendered as `<article>`.

**Pager `.pager`**
- An "n / total" caption (live region) plus two `.icon-btn`s (previous outline, next filled on dark). Driven by the experiences carousel; see Organisms.

**Subscription form**
- A `<form noValidate>` holding `.field` (email, `autocomplete="email"`), `.check` (consent) and `.btn--secondary` "Suscribite".
- The source site used a red-500 button with sand text, which fails AA; this system uses the secondary button.
- **Validation (on submit):** email is required and must match a simple `name@domain.tld` shape; consent is required. Copy (voseo): "Ingresá tu correo electrónico.", "Revisá el formato del correo, por ejemplo nombre@correo.com.", "Aceptá recibir correos para suscribirte."
- **Error state:** `.is-error` on the input = 2px `--feedback-error` border. Below the field, `.field__error`: a 16px alert icon (`--feedback-error`) plus the message in `--feedback-error-text` (ink), so color is never the only signal. The control gets `aria-invalid="true"` and `aria-describedby` pointing to the message. On submit, focus moves to the first invalid field.
- **Sending:** the button becomes disabled (see Button) with the label "Enviando…" and `aria-busy`. There is no backend, so the request is simulated (600ms, nothing leaves the browser).
- **Success:** a `role="status"` region shows `.form-success` (`--feedback-success-bg`, `--text-primary`): "¡Listo! Ya estás suscrito a las novedades de Costa Rica." The form resets. The real endpoint is still TBD.

**Social links `.social`**
- 50×50 bordered squares, each with an `aria-label` naming the network.

**Nav `.nav`**
- **Anatomy:** logo, links (`.nav__links`: uppercase caption, 600), then a search icon button and a menu icon button.
- Links show on desktop (`--nav-links: flex`). Below 1200 they hide and the menu button shows (`--nav-menu`).
- Link states: hover underlines (offset `--space-1`); focus-visible uses the global `--focus-ring` outline.
- **Mobile menu panel:** a Sheet from the right, `--bg-brand` with `--text-on-brand` text (width 75%, max 384px). Top row: the logo and a 50px outline close button (`aria-label="Cerrar menú"`). Below, the four links at H2 size (`.t-h2`) in a `.stack-5`. The overlay is `--bg-overlay`; open/close runs on `--dur-base`. Focus is trapped inside while open (Radix); Esc, the close button, the overlay and any link dismiss it. The dialog title "Menú" and its description are `sr-only`.

### Organisms

**Hero `.hero.lp-hero`**
- **Anatomy:** a `<header>` with min-height `--hero-min-h`, stacking four layers:
  1. the full-bleed image (`.hero__media.media`);
  2. the veil (`.hero__veil.hero__veil--strong`);
  3. the content (`.hero__content.container`), which holds the nav at the top;
  4. at the bottom, an `.lp-split` with the eyebrow, the display H1 (full width), the lead and the primary button.
- Text uses `--text-on-image`.
- The image is the LCP: it carries `loading="eager"` and `fetchpriority="high"`.

**Destinations grid**
- `.section.bg-surface` → `.container.stack-8` → `.lp-split` header, then `.lp-cols--dest` with 4 `.card-dest`.

**Experiences carousel**
- `.section.bg-inverse.c-on-dark`. Inside, in order:
  1. `.lp-split` header (the title uses `.c-on-brand`);
  2. `.lp-cols--cat` with 6 `.card-cat`;
  3. the photo carousel with 6 `.card-photo` slides;
  4. a footer row with `.btn--primary` and `.pager`.
- **Carousel behavior:**
  - Embla, horizontal, `align: start`, `slidesToScroll: "auto"` (it pages by view). Slide basis is `100% / --per-view-photo` with a `--col-gap` gutter: 4 per view on desktop, 2 on tablet, 1.2 on mobile.
  - Swipe and drag work natively. Keyboard: the region is focusable and handles ←/→.
  - The pager counts pages, not slides: "n / total" comes from Embla's snaps (a live region, `aria-live="polite"`). Previous and next scroll one page and are disabled at the ends.
  - Disabled icon buttons use the surface background, primary text and subtle border (same recipe as the disabled button).
  - A11y: the container is `role="region"` with `aria-roledescription="carrusel"` and `aria-label`; each slide is `role="group"` with `aria-roledescription="diapositiva"` and `aria-label="n de total"`.

**Editorial band**
- An `.lp-split--even` with no gaps. Left: the `.bg-brand` panel (`.section--lg`) with eyebrow, H2 large, body, and `.btn--inverse`. Right: `.lp-media-band.bg-pink`, where the `.repeat-band` (6 lines of "bosque nuboso" in `--text-highlight`, H1 size) sits behind a 3:4 photo at 60% width.
- Below the split, `.lp-cols--pillar` holds 3 `.card-pillar`.
- The repeat band is decorative (`aria-hidden="true"`).

**CTA band**
- `.section--lg.bg-yellow.c-primary`, holding an `.lp-split` with eyebrow, H2 large, body and `.btn--secondary` on the left, and a 4:3 image on the right.

**Footer `.footer`**
- `bg-surface`. Contents, top to bottom:
  1. an `.lp-split`: logo plus the H3 newsletter headline on the left, the subscription form on the right;
  2. `.lp-cols--foot` with 4 `<nav>` link columns, separated from the split by a 1px `--border-default` top border;
  3. a bottom row: `.social` on one side; on the other, two caption lines (copyright and photo credits).

---

## 6. Art direction

**Photography style**
- **Framing:** three scales.
  - Wide landscapes: bays, volcanoes, valleys.
  - Medium shots of people doing something: yoga, hammock.
  - Close-ups of wildlife: the red-eyed tree frog.
- **Subject placement:** keep the subject off-center to leave room for text and cards. Set `--focus` toward the subject when cropping.
- **Light:** natural daylight only.
  - Coast: warm sun or sunset.
  - Cloud forest: diffuse light, mist, deep greens.
  - No flash, studio lighting or night scenes.
- **Themes:**
  - nature (beach, volcano, waterfall, cloud forest);
  - wildlife;
  - wellness and slow travel;
  - culture (traditional dance and dress);
  - sustainability (wind energy).
- **People:** they appear in about half the photos. Show diverse people interacting with the place, rarely posing to camera, and never hiding the landscape.

**Color treatment:** natural, fairly high saturation in greens and blues, medium contrast, clean whites. No vintage filters, duotones or color grading.

**Overlays on images:**
- Text over a photo always needs a token veil:
  - `--hero-overlay` for generic photos with text at the bottom;
  - `--hero-overlay-strong` for bright photos, or when there is text at the top (nav) as well.
- The alternative is to place the text on a solid card (`.card-float`) or next to the image.
- Images without text need no veil.

**Illustration, icons, textures**
- No figurative illustration.
- Line icons only (§5).
- The only "texture" is repeated type (`.repeat-band`).
- Shapes are flat rectangles with radius 5. No shadows.

**Photos to avoid**
- Aerial shots described as something else. Alt text must match what is visible.
- Night, flash, studio or heavily filtered photos.
- Photos with important text or logos inside the image.
- Photos that do not show the promised subject. For example, the "Romance" tile and the CTA image currently show landscapes with no people; replace them when better photos are available.
- People posing stiffly, or crowds hiding the landscape.

---

## 7. Image guidelines (team rules — mandatory)

| Type | Max width | Max weight | Notes |
|---|---|---|---|
| Hero | 1920px | 200KB | LCP: no lazy loading, `fetchpriority="high"` |
| Content | 1200–1600px | 150KB | `loading="lazy"`, `decoding="async"` |
| Cards / thumbnails | 400–640px | 30KB | `loading="lazy"`, `decoding="async"` |
| Logos and icons | — | SVG < 10KB | Inline SVG for icons that use `currentColor` |
| `og:image` | 1200×630 | 300KB | JPG |

- **Format:** AVIF first, then WebP, then JPG as fallback (`<picture>`).
  - WebP quality 75–85 (standard 80).
  - AVIF quality 50–65.
  - Strip all EXIF metadata.
- **Naming:** lowercase, hyphenated, descriptive. Pattern: `type-topic-place`, for example `destino-caribe-sendero-costero.webp`. No accents or ñ.
- **Responsive:**
  - `srcset` with 3–5 widths and a matching `sizes`.
  - The hero uses widths 768, 1440 and 1920.
  - `sizes` per component (derived from the grid: margins 5.2cqi, gaps 2.5cqi; breakpoints 1200 and 740):

    | Component | `sizes` |
    |---|---|
    | Hero | `100vw` |
    | Destination card | `(min-width: 1200px) 23vw, 45vw` |
    | Photo tile (carousel) | `(min-width: 1200px) 21vw, (min-width: 740px) 44vw, 80vw` |
    | Pillar card | `(min-width: 740px) 30vw, 90vw` |
    | Editorial photo | `(min-width: 1200px) 30vw, 60vw` |
    | CTA photo | `(min-width: 1200px) 45vw, 90vw` |

    Each value rounds up slightly so the browser never picks a source that is too small. `Photo` requires the prop, so a new image cannot ship without one.
- **Layout stability:** always set `width`/`height` attributes or a CSS `aspect-ratio`. The landing's ratios are:

  | Image | Ratio |
  |---|---|
  | Hero | covers the hero area |
  | Destination card | 4:5 |
  | Photo tile | 3:4 |
  | Pillar | 1:1 |
  | Editorial | 3:4 |
  | CTA | 4:3 |

- **Alt text:** required on every content image, and it must describe what is visible. Decorative images use `alt=""`.
- **No important text inside images.**
- **Current files that break these rules** (replace them):
  - `editorial-puente-colgante-monteverde.webp` is 1120px wide (content minimum 1200px). Kept on purpose: it is the only photo that shows the real Monteverde bridge, and the Unsplash alternatives exceeded 150KB.
  - `srcset` and AVIF variants do not exist yet: every image is a single WebP.

---

## 8. Page anatomy (landing, in order)

| # | Section | Goal | Components | Images (file · ratio · loading) |
|---|---|---|---|---|
| 1 | Hero | Set the "Pura Vida" mood and start the journey | `.nav`, `.logo`, `.icon-btn`, `.hero`, `.hero__veil--strong`, `.t-eyebrow`, `.t-display`, `.t-lead`, `.btn--primary` ("Empezá tu viaje" → `#cta`) | `hero-bahia-guanacaste-aerea.webp` · cover · eager, `fetchpriority="high"` |
| 2 | Featured destinations (`bg-surface`) | Show 4 of the 7 regions | `.lp-split`, `.t-eyebrow`, `.t-h2l`, `.link-arrow` ("Ver las 7 regiones"), `.lp-cols--dest`, 4 × `.card-dest` | `destino-guanacaste-playa-atardecer.webp`, `destino-caribe-sendero-costero.webp`, `destino-llanuras-norte-volcan.webp`, `destino-pacifico-sur-selva-playa.webp` · 4:5 · lazy |
| 3 | Experiences (`bg-inverse`) | Let visitors choose a travel style | `.lp-split`, `.lp-cols--cat`, 6 × `.card-cat` (De Lujo, Amante de las aventuras, Ritmo más lento, Bienestar, Romance, Viajero en solitario), `.lp-cols--photo`, 4 × `.card-photo`, `.btn--primary`, `.pager` | `experiencia-bienestar-yoga-bosque.webp`, `experiencia-aventura-cascada-poza.webp`, `experiencia-ritmo-lento-hamacas.webp`, `experiencia-romance-pareja-mirador-valle.webp`, `experiencia-solitario-mochilera-bosque.webp`, `experiencia-aventura-rapel-cascada.webp`, `experiencia-aventura-surf-tablas.webp`, `experiencia-lujo-piscina-palmeras.webp`, `experiencia-bienestar-aguas-termales.webp` (9 tiles) · 3:4 · lazy |
| 4 | Editorial + pillars | Inspire with one story (Monteverde) and three reasons to visit | `.lp-split--even`, `.bg-brand` panel, `.btn--inverse`, `.lp-media-band`, `.repeat-band`, `.lp-cols--pillar`, 3 × `.card-pillar` | `editorial-puente-colgante-monteverde.webp` · 3:4 · lazy; `pilar-biodiversidad-rana-ojos-rojos.webp`, `pilar-cultura-baile-tradicional.webp`, `pilar-sostenibilidad-energia-eolica.webp` · 1:1 · lazy |
| 5 | Final CTA (`bg-yellow`, `#cta`) | Convert: take the traveler quiz | `.lp-split`, `.t-eyebrow`, `.t-h2l`, `.btn--secondary` ("Hacer el test") | `cta-viajera-acantilado-valle.webp` · 4:3 · lazy |
| 6 | Footer (`bg-surface`) | Newsletter, utility links and credits | `.logo`, subscription form, `.lp-cols--foot` (Planificá tu viaje, Recursos de viaje, Ayuda y comunidad, Más), `.social`, `.t-caption` | none |

The landing uses `<header>` for the hero, `<main>` for sections 2–5 (each a
`<section aria-labelledby>` pointing at its heading) and `<footer>` for the footer.

---

## 9. Accessibility

**Contrast (WCAG 2.2 AA, measured)**

| Text / background | Ratio | Result |
|---|---|---|
| green-900 / white | 9.21 | Pass |
| green-900 / sand | 8.81 | Pass |
| green-900 / yellow-300 | 6.93 | Pass |
| green-900 / yellow-100 | 7.58 | Pass |
| green-900 / pink-100 | 6.31 | Pass |
| green-900 / green-200 | 6.31 | Pass |
| green-200 / green-900 | 6.31 | Pass |
| green-200 / ink | 13.18 | Pass |
| sand / ink | 18.42 | Pass |
| ink / yellow-300 | 14.49 | Pass |
| ink / red-500 | 5.58 | Pass |
| sand / red-500 | 3.30 | Large text only — don't use |
| sand / orange-500 | 2.67 | Fail |
| sand / blue-500 | 2.88 | Fail |
| green-900 / pink-500 | 2.93 | Fail |
| pink-300 / pink-100 | 1.34 | Fail — decorative only (`aria-hidden`) |
| sand / photo + 50% veil (worst case) | 3.78 | Large text only |
| sand / photo + 60% veil (worst case) | 5.49 | Pass |
| Hero photo + `--hero-overlay-strong` (nav / display / lead, at 1440, 768 and 375) | ≥4.97 / ≥4.01 / ≥7.53 | Pass |

- **Thresholds:** body text 4.5:1. Large text (≥24px, or ≥18.66px bold) 3:1.
- **New photos:** measure contrast again for every new hero photo, because each photo needs its own veil check.

**Focus**
- Every interactive element shows a 2px `--focus-ring` outline with an offset.
- Never remove an outline without a replacement.

**Reading order**
- DOM order equals visual order: header/nav, hero H1, then sections 2–5 in `<main>`, then the footer.
- Use one H1 per page (the display word).
- Each section's title is an H2; cards use H3.
- Decorative SVGs and the repeat band are `aria-hidden="true"`.

**Touch targets**
- Minimum 44×44px. In the system, buttons, icon buttons, fields and social links are 50px.

**Forms**
- Visible labels, `autocomplete` where it applies, and errors marked with border + icon + text.

**Motion**
- **Rule:** every animation and transition is gated by `prefers-reduced-motion`. Entrances and zoom only exist inside `@media (prefers-reduced-motion: no-preference)`; under `reduce` a global rule collapses all animation and transition durations to 1ms (this also covers the Sheet).
- **Content is visible without motion.** Hidden-until-revealed styles apply only after JS marks an element `data-reveal="pending"`, and only when `IntersectionObserver` exists. With no JS, no observer or reduced motion, nothing is hidden.
- **Scroll reveal (`Reveal`):** fade plus a `--space-5` upward move over `--dur-slow` with `--ease-entrance`, once per element. Used on section headers, card grids (stagger = index × `--stagger`), pillar cards, the CTA and the footer.
- **Hero entrance:** eyebrow, display, lead and button rise in on load, staggered by `--stagger` (CSS only).
- **Hover and press:** photos scale to `--zoom-scale` inside an `overflow: hidden` frame (hover-capable devices only); the destination arrow nudges `--space-1`; buttons move down `--border-1` while pressed; links underline on hover.
- Nothing autoplays or loops.

---

## 10. Credits

All photos come from Wikimedia Commons. Authors and licenses as provided. The
file-to-author mapping was not supplied in the design, so the **File** column is
**TBD**. Confirm it before publishing, then fill it in.

| File | Author | License |
|---|---|---|
| TBD | Federico Mata | CC BY 3.0 |
| TBD | PoeXinia | CC0 |
| TBD | Haakon S. Krohn | CC BY-SA 3.0 |
| TBD | Rhododendrites | CC BY-SA 4.0 |
| TBD | Alfarjores | CC BY 4.0 |
| TBD | Bravodelnorte | CC BY-SA 4.0 |
| TBD | Vuemobi Media | CC BY-SA 2.0 |
| TBD | Joanne and Matt | CC BY 2.0 |
| TBD | Beate Schröder-Wettwer | CC BY-SA 4.0 |
| TBD | Unidancom | CC0 |
| TBD | Carey James Balboa | Public domain |
| TBD | Simon King | CC BY-SA 4.0 |
| TBD | Sbeebe | CC BY 2.0 |
| TBD | Cephas | CC BY-SA 4.0 |
| `experiencia-romance-pareja-mirador-valle.webp` | Paul Bill (Unsplash, photo `eMCAR1B7cDk`) | Unsplash License |
| `experiencia-aventura-cascada-poza.webp` | Kevin Calvo (Unsplash, photo `i-KEh7qzvfo`) | Unsplash License |
| `cta-viajera-acantilado-valle.webp` | Alexiz Mora (Unsplash, photo `nS1kSoPSC_8`) | Unsplash License |
| `experiencia-solitario-mochilera-bosque.webp` | Sushanta Rokka (Unsplash, photo `_2YebBjx3hM`) | Unsplash License |
| `experiencia-aventura-rapel-cascada.webp` | Outward Bound Costa Rica (Unsplash, photo `4fxSWTXSBV4`) | Unsplash License |
| `experiencia-aventura-surf-tablas.webp` | Luis Desiro (Unsplash, photo `ETpRDkTI9tY`) | Unsplash License |
| `experiencia-lujo-piscina-palmeras.webp` | The Anam (Unsplash, photo `jetnF4Xv4h8`) | Unsplash License |
| `experiencia-bienestar-aguas-termales.webp` | tatonomusic (Unsplash, photo `EXAv35A0nPw`) | Unsplash License |

Three photos were replaced with Unsplash photos (rows above). Two Wikimedia
authors in the list now belong to the removed files, but the mapping is
unknown, so the Wikimedia rows stay until the mapping is confirmed.

The landing footer shows these credits in one caption line.

---

## 11. Do and don't (rules for agents)

**Do**
- Use a semantic token (`--bg-*`, `--text-*`, `--action-*`, `--border-*`) for every color.
- Use `--space-*` and the layout tokens for every gap, padding and margin.
- Reuse the existing classes (`.btn`, `.card-*`, `.lp-split`, `.lp-cols--*`, `.section`) before you create anything new.
- Add a missing component to `tokens.css` first, built only from tokens, then use it.
- Put text over photos only with `--hero-overlay` or `--hero-overlay-strong`, and measure contrast on the real photo.
- Keep one flat background color per section and let sections touch.
- Write copy in Spanish with voseo: short headlines, verb + object CTAs.
- Mark anything undefined as TBD.

**Don't**
- Never hardcode a hex, rgba, px or font size in markup or components.
- Never point a component at a primitive (`--cr-*`). Go through a semantic token.
- Never put sand text on red, orange, blue-500 or pink-500.
- Never use `--text-highlight` (pink-300) for readable text.
- Never add shadows, gradients (other than the overlay tokens), extra font families or italics outside the logo.
- Never lazy-load the hero, and never ship an image without dimensions or alt text.
- Never recreate the official Visit Costa Rica logo.
- Never invent statistics or facts in copy.
