# Volt — design system

## Atmosphere

A poster on the wall of a designer's studio at 1am. Near-black everything,
one electric chartreuse voice, and display type set so large it becomes the
imagery. The page reads like a printed exhibition poster that happens to
scroll: giant condensed uppercase names and numerals, tiny disciplined
labels, hairline rules, photography kept dark and moody. Confident, loud in
exactly one way, silent everywhere else.

## Colors

One fixed palette, defined once in `src/css/site.css` `@theme`. The
template is dark by design — there is no light mode and no runtime toggle.
Markup only ever uses the token utilities.

| Role | Token | Value |
|---|---|---|
| Page ground | `canvas` | `#121212` |
| Cards / wells | `surface` | `#1a1a1c` |
| Headings, body strong | `ink` | `#f0f0f0` |
| Long-form article body | `body` | `rgb(240 240 240 / 0.72)` |
| Secondary text | `muted` | `rgb(240 240 240 / 0.55)` |
| Hairlines | `line` | `rgb(240 240 240 / 0.12)` |
| Softest hairline (scrolled nav) | `line-soft` | `rgb(255 255 255 / 0.06)` |
| The electric voice | `accent` | `#e0f11f` |
| Text on accent | `accent-ink` | `#121212` |

The accent is the identity but it is applied as TYPE and flat blocks, never
as washes or gradients: the hero name, section labels, giant numerals, the
marquee, tags, hover states, the tool cards, and the one solid CTA. Body
copy is never accent. Do not introduce a second hue when editing this
template — emphasis comes from the chartreuse, scale, and space.

## Typography

- **Display — Big Shoulders** (`font-display`): weight 700–900, always
  uppercase, tracking `-0.02em`, line-height ~0.9. Used for the hero name,
  section headings, stats, the marquee, prose h2/h3, and the 404.
- **Text — DM Sans** (`font-sans`): body, UI, meta, nav. Weight 400–600.
- Scale: hero name `clamp(4.5rem → 15rem)` (viewport-driven); page titles
  `clamp(3.5rem → 7rem)`; stat numerals `clamp(3.5rem → 5.5rem)`; marquee
  `clamp(4rem → 8rem)`; entry titles DM Sans 600 `1.25–1.5rem`; body
  `1rem / 1.7`; section labels DM Sans 600 uppercase `0.875rem` tracked
  `0.2em` in accent, paired with a hairline rule.
- Dates and numerals are `tabular-nums`.

## Spacing & Radius

- Section rhythm `py-16` mobile → `py-28` desktop; container `max-w-6xl`
  with `px-6`; one grid gap (`gap-8`) across all multi-column sections.
- Radius: the portrait medallion is `rounded-full`; images and cards are
  square — the poster grid stays sharp. No shadows anywhere; depth is
  hairlines.
- Hairlines sit on the content edge, never on the container's padding box: a
  section rule goes on an inner wrapper inside `max-w-6xl px-6`, so it starts
  and ends exactly where the text does. The footer's full-bleed rule is the
  one deliberate exception.

## Components

- **Nav**: transparent over the canvas, mark left, text links + a small
  accent-outline CTA right; hamburger dialog below `md`. Once scrolled it
  shrinks 80px → 60px (animated), picks up a translucent canvas blur and the
  `line-soft` hairline, and relaxes back at the top.
- **Hero (the signature)**: two stacked display lines in accent, spread
  apart by `0.72em` (`0.5em` from `md`), with a `rounded-full` portrait
  medallion centred on the seam — it clears the upper line entirely and tucks
  BEHIND the lower one, so both words stay fully legible at every width;
  kicker line above, short centered intro and a scroll cue below.
- **Section header**: accent uppercase label + flexed hairline rule — every
  section opens this way; it is the template's wayfinding system.
- **Tool cards**: solid accent blocks — name + one-liner left, giant
  outlined percentage right, `accent-ink` text.
- **Project cards**: square dark images, title + category in the card foot,
  image scales slightly on hover with an accent arrow appearing.
- **Writing ledger**: hairline-divided rows — title, date, accent category
  tag; the title turns accent on hover.
- **Stats band**: divider-separated giant accent numerals over muted labels.
- **Marquee**: full-bleed rows of scrolling display words separated by
  four-point sparks; static and fully visible under reduced motion.
- **Prose**: DM Sans in `body` (not `muted` — sustained reading gets the
  brighter tone) on a ~68ch measure, Big Shoulders uppercase subheadings,
  accent links, surface-well code and blockquotes.

## Voice

First person, short, declarative, concrete. "I design and build digital
products people remember." Never "passionate", never platform-brochure copy.
Section labels are single words: ABOUT, PROJECTS, WRITING, CONTACT.

## Anti-patterns

- No gradients, no glassmorphism, no glow, no drop shadows.
- No second accent hue; no accent body copy; no accent washes.
- No lowercase display type; Big Shoulders is always uppercase.
- No rounded cards or buttons (the portrait medallion and round icon buttons
  are the only curves).
- No light mode — the tokens are the design.

## Tokens

```css
@theme {
    --color-canvas: #121212;
    --color-surface: #1a1a1c;
    --color-line: rgb(240 240 240 / 0.12);
    --color-line-soft: rgb(255 255 255 / 0.06);
    --color-ink: #f0f0f0;
    --color-body: rgb(240 240 240 / 0.72);
    --color-muted: rgb(240 240 240 / 0.55);
    --color-accent: #e0f11f;
    --color-accent-ink: #121212;
    --font-display: "Big Shoulders", "Arial Narrow", sans-serif;
    --font-sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;
}
```
