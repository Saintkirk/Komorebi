# Design Brief

## Direction

Komorebi Aireado — a sun-dappled botanical patisserie editorial: warm paper, forest-green ink, serif whispers of light through leaves.

## Tone

Warm botanical minimalism executed with editorial conviction — calm, tactile, and deliberately airy, never rustic or sugary.

## Differentiation

The "komorebi" motif: layered dappled-light gradients and a single italic serif accent word in each headline make the page feel lit by leaves rather than merely styled beige.

## Color Palette

| Token      | OKLCH            | Role                                              |
| ---------- | ---------------- | ------------------------------------------------- |
| background | 0.972 0.011 88   | Warm off-white paper ground                        |
| foreground | 0.255 0.026 145  | Deep botanical ink for text                        |
| card       | 0.988 0.007 90   | Brighter cream surfaces for products/cards         |
| primary    | 0.335 0.055 152  | Forest-green pill buttons and primary marks        |
| accent     | 0.762 0.045 138  | Sage green for highlights, dividers, active states |
| muted      | 0.938 0.016 90   | Warm beige section fills and quiet panels          |

## Typography

- Display: Fraunces — hero and section headings, optical sizing, occasional italic accent word
- Body: General Sans — navigation, paragraphs, labels, buttons
- Scale: hero `text-5xl md:text-7xl font-light tracking-tight leading-[0.95]`, h2 `text-3xl md:text-5xl font-light tracking-tight`, label `text-xs uppercase tracking-[0.22em] text-muted-foreground`, body `text-base md:text-lg text-muted-foreground leading-relaxed`

## Elevation & Depth

Flat paper base with only two shadow tiers (`shadow-subtle`, `shadow-elevated`) tinted green; depth comes from dappled-light gradients and hairline rules, not heavy cards.

## Structural Zones

| Zone    | Background                        | Border      | Notes                                                        |
| ------- | --------------------------------- | ----------- | ------------------------------------------------------------ |
| Header  | bg-background with backdrop-blur  | border-b    | Sticky, slim, logo left + centered nav + pill CTA right      |
| Content | bg-background / alternating muted | —           | Alternate `bg-muted/40` and `texture-dappled` sections       |
| Footer  | bg-muted/50 with texture-dappled  | border-t    | Logo, link columns, social line icons, legal row             |

## Spacing & Rhythm

Generous vertical rhythm: `py-20 md:py-28` between sections, `gap-8 md:gap-12` in grids, `space-y-4` micro-spacing inside text blocks; content max-width `max-w-6xl`.

## Component Patterns

- Buttons: full pill (`rounded-full`), primary forest-green with cream text and thin WhatsApp/arrow icon; secondary is a text link with a right arrow and hairline underline on hover.
- Cards: product cards on `bg-card` with `rounded-2xl`, no border, `shadow-subtle` on hover lift only; image sits on cream with generous padding.
- Badges: small uppercase pill in `bg-accent/25 text-foreground` for "90 g" and category tags.

## Motion

- Entrance: `animate-fade-up` staggered for hero copy and grid items, 0.7s ease-out.
- Hover: images scale 1.03 and cards lift with `shadow-elevated` over 0.4s; links fade underline in.
- Decorative: slow `animate-sway` on botanical accents, dappled gradients static.

## Constraints

- Spanish-language interface throughout; no cart or checkout UI.
- Thin line icons only (1.25–1.5 stroke), never filled or multicolor.
- Tokens only — no raw hex, no arbitrary color classes; keep 3 core hues (paper, forest, sage) plus warm beige.

## Signature Detail

An oversized italic Fraunces accent word inside each serif headline, paired with a soft dappled-leaf light wash behind the hero image — the komorebi signature.
