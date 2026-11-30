# Phase 24 — Capability drawings

**Status:** BUILT (awaiting review)
**Depends on:** Phase 19
**Source:** owner request, 30 Nov 2026: "redesign this section more
attractive" (screenshot of the Capabilities grid). Direction chosen from
three options: drawn pictograms in the existing grid.

## Objective

The Phase 19 cells are mostly empty: a small label at the top, the sentence
pinned to the bottom, nothing between. Give each cell something to look at
and a clear reading order, without changing the grid.

## Behaviour

- **Grid unchanged:** same framed cells, same inverted heading cell, same
  rule that the heading widens so the last row is full.
- **A drawing per capability:** a small hairline line drawing of the
  discipline, in ink, at the top of the cell. Motor design: a stator
  section. Motor control: a load curve on two axes. Power electronics: a
  board with traces. Embedded systems: a chip with pins. Testing and
  validation: a gauge. Custom engineering: a mounting face with bolt holes
  and a keyed shaft. Manufacturing coordination: two parties joined by a
  hand-off, since production is done with partners (not a factory).
- The drawings are schematic and carry no numbers, labels or text, so they
  imply no slot count, curve or spec (IP guardrail). Decorative: hidden
  from assistive tech. No copper in them (copper is for state).
- **Drawing in:** each drawing draws itself once as its cell comes into
  view (lines first, then small marks). Reduced motion and no-JS: simply
  drawn.
- **Type:** the capability name moves up to lede size under the drawing,
  the sentence follows it directly (no gap pinned to the bottom).
- **Hover** (hover-capable pointers only): a 2 px copper line wipes in
  along the cell's top edge and retracts on leave. Reduced motion: a fade.

## Out of scope

- New copy or claims; the comparison cards and the approach figure.
- No new package. Drawn with GSAP, already on the page, so the home
  page stays inside the 230 KB JS budget.

## Acceptance check

1. At 1440 × 900, 820 px and 390 px every capability cell shows its
   drawing, name and sentence; the grid's last row is full with and
   without the manufacturing claim; no horizontal overflow.
2. Scrolling down the home page, each drawing draws as its cell enters
   the view; after a reload already past the section, and via
   `/#engineering`, the drawings end up fully drawn.
3. Under reduced motion the drawings are drawn from the start.
4. Hovering a cell draws the copper top line; leaving retracts it.
5. Build, typecheck, lint, tests and claims:check pass.
