# Phase 25 — Production cleanup

Owner request, 1 Dec 2026. No visible or behavioural change.

## Behaviour

- Unused code and the unused post-processing package are gone.
- Values that were typed in more than one place (brand name, locale, product
  and contact links, fallback-page colours) come from one source.
- infintin.in is the confirmed launch domain.
- The contact-form key is documented for whoever deploys.
- Page copy stays where it is. Dev-only check pages stay.

## Acceptance

Build, typecheck, lint, tests and the claims check pass, and the pages look and
read as before.

Not covered: the open items of phase 11 (JS budget, first-load LCP, device and
screen-reader passes).
