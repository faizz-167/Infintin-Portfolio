# Phase 23 — Footer with the brand mark

**Status:** BUILT (awaiting review)
**Depends on:** Phase 22
**Source:** owner request, 25 Nov 2026, with a reference footer (a large
tone-on-tone brand mark on the left, link columns on the right, a rule, and
a closing strip). "Don't copy exactly, do it according to our theme."

## Objective

The Phase 22 footer is a ruled title block: correct, but every cell weighs
the same, so nothing reads first. The owner wants the reference's structure,
with one large quiet brand element and the links set calmly beside it, in
our own materials.

## Behaviour

- **Panel:** light page, dark panel, light mark (owner, 25 Nov 2026). The
  footer sits on the paper ground; inside the page margin, one graphite
  panel (Lab) with square corners, since our sheet has none.
- **Mark:** the round Infintin glyph from the logo, large, in paper at 25%,
  a soft light grey on the panel. Flat silhouette: the logo is a
  raster, so it can't be outlined. It is decorative (hidden from assistive
  tech; the company name is in the strip).
- **Links:** two columns beside the mark, each with a small label: Pages
  (Product, Engineering, Talk to engineering) and Contact (email, phone,
  address, LinkedIn). LinkedIn sits under Contact, and footer links have no
  underline until hovered (owner, 1 Dec 2026).
- **Closing strip:** under a hairline, the copyright on the left and the
  registrations (DPIIT recognition and Udyam numbers) on the right.
- **Vision line:** the approved vision line sits under the mark, in the
  muted lede style (owner asked for it back, 25 Nov 2026).
- **Phones:** the mark comes first at a smaller size, the columns stack, and the strip stacks.

## Out of scope

- Contact page, header, closing bands. No new package. The vision claim
  stays in the content layer.

## Acceptance check

1. At 1440 × 900 the footer shows the mark on the left with the vision line
   under it, two link columns
   on the right, and a strip with the copyright and both registration numbers.
2. The page around the footer is paper, the panel graphite, the mark a soft light grey, with no glow or gradient.
3. At 390 px it stacks with no horizontal overflow.
4. Typecheck, lint on touched files and claims:check pass.
