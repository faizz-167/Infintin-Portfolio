# Infintin Redesign — Status

**Last updated:** 2026-12-01
**Current phase:** 11 in progress (built; blocked on the JS budget / first-load LCP decision, client copy, and device, screen-reader and browser passes). Phases 13–17 (client requests, run before 11) are built and committed; 13–16 still have open checks, as do 05 and 06.
**Overall:** 11 / 23 active phases completed (Phase 12 deferred)

## Rules

- Status values: `NOT_STARTED`, `IN_PROGRESS`, `COMPLETED`, `BLOCKED`, `DEFERRED`.
- Before starting a subtask, mark it `IN_PROGRESS` in its phase file and here.
- After finishing, mark it `COMPLETED`.
- A phase becomes `COMPLETED` only when all its subtasks are `COMPLETED` **and** every validation criterion in the phase file is ticked.
- Update this file after any progress (subtask state, decision, blocker).

## Phases

| # | Phase | File | Depends on | Status | Subtasks done |
| --- | --- | --- | --- | --- | --- |
| 00 | Discovery, reference study & asset audit | [phase-00-discovery.md](phase-00-discovery.md) | — | COMPLETED | 5 / 5 |
| 01 | Project foundation | [phase-01-foundation.md](phase-01-foundation.md) | 00.3 | COMPLETED | 6 / 6 |
| 02 | Global design system | [phase-02-design-system.md](phase-02-design-system.md) | 00, 01 | COMPLETED | 10 / 10 |
| 03 | Static content layer & claim gating | [phase-03-content-layer.md](phase-03-content-layer.md) | 00.2, 01 | COMPLETED | 8 / 8 |
| 04 | 3D asset pipeline, materials & lighting | [phase-04-3d-pipeline.md](phase-04-3d-pipeline.md) | 00.4, 01 | COMPLETED | 7 / 7 (04.7 moved to 05) |
| 05 | 3D core: canvas, stage, model, quality | [phase-05-3d-core.md](phase-05-3d-core.md) | 02, 04 | IN_PROGRESS | 8 / 8 (device checks open) |
| 06 | Product explorer | [phase-06-product-explorer.md](phase-06-product-explorer.md) | 03.5, 05 | IN_PROGRESS | 9 / 9 (screen-reader check open) |
| 07 | Site shell & motion primitives | [phase-07-shell-motion.md](phase-07-shell-motion.md) | 02, 03 | COMPLETED | 9 / 9 |
| 08 | Home: Hero & Blueprint | [phase-08-home-hero.md](phase-08-home-hero.md) | 05, 06.2, 07 | COMPLETED | 6 / 6 |
| 09 | Home: remaining scenes | [phase-09-home-scenes.md](phase-09-home-scenes.md) | 06, 08 | COMPLETED | 9 / 9 |
| 10 | Product route & contact page (UI) | [phase-10-product-contact.md](phase-10-product-contact.md) | 03, 06, 07 | COMPLETED | 7 / 7 |
| 11 | A11y, responsive, performance, SEO, launch QA | [phase-11-quality-launch.md](phase-11-quality-launch.md) | 08, 09, 10 | IN_PROGRESS | 3 / 8 |
| 12 | Enquiry delivery integration | [phase-12-enquiry-delivery.md](phase-12-enquiry-delivery.md) | 10.7 + client | DEFERRED | 0 / 5 |
| 13 | Type motion & preloader | [phase-13-type-and-preloader.md](phase-13-type-and-preloader.md) | 07, 08, 10 | IN_PROGRESS | 4 / 4 (reload / reduced-motion / no-JS check open) |
| 14 | Isometric Process board | [phase-14-process-isometric.md](phase-14-process-isometric.md) | 07, 09 | IN_PROGRESS | — (fps, screen reader, reduced motion, no-JS open) |
| 15 | Portfolio elevation teaser | [phase-15-portfolio-teaser.md](phase-15-portfolio-teaser.md) | 09, 10, 14 | IN_PROGRESS | — (awaiting client review; screen reader open) |
| 16 | Micro-interactions | [phase-16-micro-interactions.md](phase-16-micro-interactions.md) | 15 | IN_PROGRESS | — (reduced motion, touch, CLS open) |
| 17 | Direction-aware button hover | [phase-17-button-hover.md](phase-17-button-hover.md) | 16 | COMPLETED | — |
| 20 | Client photography and logo | [phase-20-photography-and-brand.md](phase-20-photography-and-brand.md) | 19 | IN_PROGRESS | — (awaiting review) |
| 21 | Recognition redesign | [phase-21-recognition-redesign.md](phase-21-recognition-redesign.md) | 20 | IN_PROGRESS | — (awaiting review) |
| 22 | Contact page and footer redesign | [phase-22-contact-and-footer.md](phase-22-contact-and-footer.md) | 21 | IN_PROGRESS | — (awaiting review) |
| 23 | Footer with the brand mark | [phase-23-footer-mark.md](phase-23-footer-mark.md) | 22 | IN_PROGRESS | — (awaiting review) |
| 24 | Capability drawings | [phase-24-capability-drawings.md](phase-24-capability-drawings.md) | 19 | IN_PROGRESS | — (awaiting review) |
| 25 | Production cleanup | [phase-25-production-cleanup.md](phase-25-production-cleanup.md) | 24 | COMPLETED | — |

Phases 13–17 are client requests inserted before 11. Most of their open checks are real-browser or real-device passes that fold naturally into Phase 11.

Parallelisable after Phase 01: 02, 03 and 04 can run side by side; 07 can start once 02 and 03 are done, in parallel with 05–06.

## In progress

Phase 05 — 3D core. All subtasks built; open validation: fps on a mid-range Android phone, touch/pen drag on a real device, laptop rotate fps ≈53 (target 60).

Phase 06 — Product explorer. All subtasks built and checked on `/system/explorer`; open: NVDA or VoiceOver pass over the parts list and announcements.

Phase 13 — type motion & preloader. Built; open: reload in the same session, reduced motion and JavaScript disabled, not checked in a browser.

Phase 14 — Process board. Built; open: ≈60 fps through the scrub, screen-reader order, reduced motion and no-JS in a browser.

Phase 15 — Portfolio teaser. Built; awaiting client review. Open: real screen-reader pass (DOM order checked). Known: 1 px seam at the edges of live views at fractional offsets.

Phase 16 — micro-interactions. Built; open: reduced motion, touch emulation and CLS in a browser.

Phase 11 — launch QA. Findings in `spec/qa-report.md`. Open: initial JS on `/` 230.5 KB gz vs 230 KB budget (product 226.9, contact 221.3); first-load LCP 5.5 s (preloader holds the H1) vs 2.5 s; R3F `THREE.Clock` warning; Lighthouse Performance score not measurable here; NVDA/VoiceOver, real devices, Firefox/Safari, Search Console; three copy items with the client.

Phase 17 — completed by script on the production build; not tried with a real mouse or touch device. Known: leaving mid-grow through a different edge snaps the transform origin.

## Blockers

None for Phases 00–11. Several claims and content items are pending client approval (see `spec/content-guardrails.md` §3); they do not block building because pending content is gated, but they block launch.

## Decision log

| Date | Decision | Source |
| --- | --- | --- |
| 2026-10-13 | PRD wins over the original brief: HVAC/FCU-first, prototype status shown, unverified claims gated. | Client |
| 2026-10-13 | Routes: cinematic single-scroll home + `/products/[slug]` + `/contact`. | Client |
| 2026-10-13 | Contact form delivery deferred; form UI built behind `EnquiryTransport`, never shows false success. | Client |
| 2026-10-13 | 3D source is `final_assembly-v1/final_assembly.gltf` (15 separate named meshes, 51,794 tris, 2.3 MB, no textures, no UVs, envelope ≈124 × 156 × 705 mm) — explode/isolate feasible; CAD materials replaced by presets. | Asset audit |
| 2026-10-13 | Design concept "The Drawing Set"; Archivo (wdth/wght) + Source Serif 4 (opsz); single copper accent; Sheet/Lab environments. Subject to Phase 00 refinement. | Proposal (`spec/design-direction.md`) |
| 2026-10-13 | One persistent R3F canvas with drei `View`s; meshopt-compressed GLB + LOD1; Lightformer environment (no HDR download). | Proposal (`spec/architecture.md`) |
| 2026-10-13 | Motion library ownership: Lenis = scroll input, GSAP = scroll choreography + headlines, Framer Motion = UI state, anime.js = SVG drawings, R3F/maath = per-frame 3D. | Proposal |
| 2026-10-13 | Use gltfjsx for model codegen (typed R3F component, `--types --keepnames --keepgroups`) on the gltf-transform/meshopt output. Never gltfjsx `--transform`: it joins meshes and uses Draco. Generated file is untouched build output; a hand-written wrapper maps parts data to nodes. | Client + plan |
| 2026-10-13 | Route transitions use React `<ViewTransition>` (built into React 19.3 + App Router) instead of Framer Motion; Framer Motion stays for in-page UI state. | Next 16 docs |
| 2026-10-13 | Reference-study additions: object crosses the hero H1 (shared depth); dashed inspection frame on isolate; motor staged on its stand with centre line and scale; horizontal travel for process timeline and axial explode; preloader is the motor's elevation drawing; live 3D kept on mobile. | Phase 00.1 (`spec/reference-study.md`) |
| 2026-10-13 | Assembly envelope ≈124 × 156 × 705 mm (corrected); no UVs in source, so finishes are procedural first. | Phase 00.4 (`spec/model-audit.md`) |
| 2026-10-13 | PRD is the source of truth over current-site content for all conflicts C1–C6. FCU power range confirmed 50 W to 250 W (`product.power-range` approved). Recognition list = PRD list (Startup TN, MSME dropped). | Client |
| 2026-10-13 | Phase 01 installed versions: next 16.4.0, react 19.3.0, three 0.186.1, @react-three/fiber 9.8.1 (peer react >=19 <19.4, OK), @react-three/drei 10.7.9, @react-three/postprocessing 3.2.0, maath 0.10.8, zustand 5.0.15, gsap 3.15.0, @gsap/react 2.1.2, lenis 1.3.26, motion 14.2.0, animejs 4.5.0; dev: @types/three 0.186.0, @gltf-transform/* 4.5.1, meshoptimizer 1.3.0, gltfjsx 6.5.3. | Phase 01.1 |
| 2026-10-13 | Model source lives at `assets-src/fcu-double-shaft/` and is committed (no LFS). | Client |
| 2026-10-13 | Apple-design principles folded into the Drawing Set: instant press response, interruptible critically damped springs for UI state, per-size tracking/leading, rem-based type, reduced-motion cross-fades, increased-contrast mode. No translucency, no system font, no bounce anywhere (including flicks). Phase 02 spec approved. | Client |
| 2026-10-13 | Palette tuned for AA: lead `#5E5F5D`, copper `#9C4522`, sheet status `#8A6A0C`; new `lead-lit` `#A3A4A0` for lab. Tailwind defaults cleared so tokens are the only styling path. | Phase 02 |
| 2026-10-13 | Sheet ground changed from cream vellum to cool paper `#EDF4FE`, graphite to `#14151A`; secondary inks re-tinted blue-grey (`lead` `#5A6170`, `lead-lit` `#A2A9B6`). Token `vellum` renamed `paper`. `reference-study.md` keeps the original values as a historical record. | Client |
| 2026-10-13 | Tailwind compiles via `@tailwindcss/postcss` (`postcss.config.mjs`); the `@tailwindcss/turbopack` loader rule is removed because Turbopack does not support CSS-transforming loaders (stale `globals.css` in dev). | Client |
| 2026-10-13 | Sheet ground changed to `#FAFAFA` (from `#EDF4FE`). `paper-deep` and the blue-grey secondary inks unchanged; all pairs still pass AA. | Client |
| 2026-10-13 | Light palette made neutral: `paper-deep` `#EDEDED`, `lead` `#5C5C5C`, increased-contrast `lead-strong` `#404040`. All 20 contrast pairs pass on `/system`. Lab-side inks unchanged. | Client |

| 2026-10-13 | Claim gating check searches rendered output and client chunks only, against a production-built noindex page `/system/claims`; server bundles hold the register by design. | Client |
| 2026-10-13 | Phase 04: 04.7 posters deferred to the end of Phase 05 (captured from the real `LabStage`, no headless renderer package). Model checks run on a dev-only `/system/model` page until Phase 05 replaces it. | Client |
| 2026-10-13 | Generated model component narrows `useGLTF` output with a runtime guard (`components/three/models/checkFcuModel.ts`: every part slug must be a Mesh) instead of `as GLTFResult`, which fails TS2352. No casts. | Client |
| 2026-10-13 | Part node names and material preset ids are literal unions in `data/types.ts` until Phase 04/05 generate them; winding meshes named `winding-slot`, `winding-end-front`, `winding-end-rear`. | Client |
| 2026-10-13 | Phase 05: initial tier from device hints only (no `detect-gpu`, which fetches benchmark tables from a CDN); runtime step-down via our own frame monitor, since drei `PerformanceMonitor` misreads `frameloop="demand"` idle time as low fps. | Client + Phase 05 |
| 2026-10-13 | Phase 05: explorer/explode/section store state deferred to Phase 06; zoom is a `SceneView` opt-in used only on the dev bench. Posters (04.7) captured from the live stage on `/system/model`. | Client |
| 2026-10-13 | Tier data lives in `design/quality-tiers.ts` (re-exported from `three-presets.ts`) so the root layout never bundles three.js. | Phase 05 |
| 2026-10-13 | Explorer state: explode and isolate are independent flags (isolate works assembled; clearing returns to the explode state). §5.4 updated. | Client |
| 2026-10-13 | Reducer tests run on `node --test` (no test runner package); `tsconfig` allows `.ts` import extensions. | Client |
| 2026-10-13 | Unapproved part names show as "Item N" in production. | Client |
| 2026-10-13 | `ProductExplorer` is a standalone component on dev-only `/system/explorer`; Phase 10 mounts it on the product route. | Client |
| 2026-10-13 | Section uses one shared stencil cap and per-material clipping; picking is our own raycast from DOM events. | Phase 06 |
| 2026-10-14 | Phase 07 tested on dev-only `/system/motion` and `/system/motion/b`; no stub product/contact routes. | Client |
| 2026-10-14 | Title block data comes from `ScrollScene` registration (name per scene, N = scenes on the page); no scenes data file until Phase 09. | Client |
| 2026-10-14 | Socials: empty typed list in `data/contact.ts`, footer hides it until the client supplies profiles. | Client |
| 2026-10-14 | `SectionSweep` drives a view's 3D section (`viewId`) as well as the 2D clip; Phase 09 tunes timing. | Client |
| 2026-10-14 | All internal links go through `RouteLink`, which derives `nav-forward`/`nav-back` from the route order home → product → contact. | Phase 07 |
| 2026-10-14 | Hero H1 copy is claim `home.headline`, approved as a placeholder; client supplies final copy. | Client |
| 2026-10-14 | Elevation drawing generated from the GLB (`npm run drawings:elevation`, hidden-line removal, no new package); typecheck ties it to the `elevation` shot. | Client |
| 2026-10-14 | Hero CTAs link to `/contact` and `/products/fcu-double-shaft`, which 404 until Phase 10. | Client |
| 2026-10-14 | Lab scenes with a live view set `data-ground="canvas"` so `[data-env]` stops painting over the canvas; the stage paints the ground. | Client |
| 2026-10-14 | The model never occludes the H1 (one fixed canvas under the page); the shaft passes behind the last lines. | Client |
| 2026-10-14 | Timelines drive explode progress directly via `lib/explodeDrive` (assembly lock, peek); `SceneView` gains `ownLoading` and `fixedShot`. | Phase 08 |
| 2026-10-14 | Home hero gets its own `home` shot: desktop as `hero`, phones roll the camera so the whole motor runs corner to corner. `hero.mobile` unchanged. Shots gain an optional `roll`. | Client |
| 2026-10-14 | Hero H1 is `display-l` from `lg` up so the headline sets in two lines at 1440; phones keep `display-xl`. | Client |
| 2026-10-14 | Explorer deep links: URL kept in sync with `replaceState` on every change, not only read on load. | Client |
| 2026-10-14 | While `contact.email` is pending, the not-connected form message offers copy only, no address. | Client |
| 2026-10-14 | Spec row label "Shaft" renamed "Output shafts" (collided with pending claim text in `claims:check`). | Phase 10 |
| 2026-10-14 | Claims approved per PRD: all except energy saving, payback, rare-earth wording, dimensions, converter efficiency and IP67 (pending), and "100% indigenously designed" (withheld; PRD §5 forbids absolute claims). 76 approved, 6 pending, 1 withheld. | Client |
| 2026-11-05 | Initial JS budget raised to 230 KB gz (from 150). R3F bumped to 9.8.2. | Client |
| 2026-11-05 | Title block yields: fades out while text or a control is under it, back when the corner is clear. | Client |
| 2026-11-05 | Share card is a static JPEG in `public/og/` spread through `siteOpenGraph` (`ImageResponse` can't decode WebP; a page's own `openGraph` drops an inherited `opengraph-image` file). | Phase 11 |
| 2026-11-05 | No Product JSON-LD while the motor is a prototype with no offer; Organization only. | Phase 11 |
| 2026-11-05 | Contact shadow is our own `StageShadow` (drei `ContactShadows` leaks its render targets). | Phase 11 |
| 2026-12-01 | `infintin.in` is the launch domain; page copy stays in components; unused `@react-three/postprocessing` removed. | Client |
| 2026-12-01 | Unused `@gltf-transform/cli` removed and `npm audit fix` applied; `npm audit` reports 0. | Client |
| 2026-10-14 | Menu uses springs (§7.2) rather than `ease-settle` tweens; headline width machining ends at the style's own width, not a fixed 112. | Phase 07 |

## Open questions (client)

See `spec/content-guardrails.md` §3. Highest priority before Phase 03 content entry: rare-earth wording (model contains a magnet part; site uses three different terms), approved specs/dimensions, public part names, team degrees, recognition wording/logo permissions, AHU product status, legacy EV decision.

## Spec documents

- [spec/design-direction.md](spec/design-direction.md) — concept, colour, type, layout, motion, 3D look
- [spec/architecture.md](spec/architecture.md) — stack, structure, 3D/scroll architecture, tiers, gating
- [spec/content-guardrails.md](spec/content-guardrails.md) — brief vs PRD reconciliation, claims register, open questions
- [spec/reference-study.md](spec/reference-study.md) — principles from the four reference sites
- [spec/content-inventory.md](spec/content-inventory.md) — current infintin.in content, decisions, conflicts C1–C6
- [spec/model-audit.md](spec/model-audit.md) — CAD model parts, envelope, nesting, build implications

## Progress log

- 2026-10-13 — Implementation plan created (phases 00–12, three spec documents).
- 2026-10-13 — Plan updated: gltfjsx codegen added (architecture §5.2a, subtask 04.8, 05.4 reworded, Phase 01 dev dependency).
- 2026-10-13 — 00.4 completed: `spec/model-audit.md`. Corrected envelope to ≈124 × 156 × 705 mm (earlier figure ignored blower-wheel offsets); front/rear slug mapping fixed; clips renamed `retaining-clip-*`; no UVs in source.
- 2026-10-13 — 00.3 completed: findings in `spec/architecture.md` §2.1. Routes stay mounted under `<Activity>` (affects ScrollTrigger, Views, transient UI); route transitions move from Framer Motion to React `<ViewTransition>`; `ensureStatic = "navigation"` on all routes; `useSearchParams` readers wrapped in `Suspense`. Phase 05, 07, 10 plans updated.
- 2026-10-13 — 00.1 completed: `spec/reference-study.md` (4 sites at 1440 px, Mind Robotics also at 390 px; Lighthouse and 1024 px passes skipped as low value for principle extraction). 13 principles mapped to phases.
- 2026-10-13 — 00.2 completed: `spec/content-inventory.md`. Current site is a single anchor page (no legacy URLs to redirect). Six conflicts logged (C1–C6), incl. FCU power range 50–120 W on site vs 50–250 W in PRD. 17 new claim ids and 5 new client questions added to `content-guardrails.md`.
- 2026-10-13 — 00.5 completed: design direction §7.1 added; phases 06.3, 08.1, 08.2, 09.4, 11.7 updated with findings. **Phase 00 COMPLETED** — all 5 subtasks done, all validation criteria met.
- 2026-10-13 — Client decisions applied: conflicts C1–C6 resolved in favour of the PRD; `content-inventory.md`, `content-guardrails.md` updated.
- 2026-10-13 — Phase 01: 01.1, 01.3, 01.4, 01.5 completed; all validation checks pass. 01.2 (model move) and 01.6 (starter SVG deletion) blocked by the agent permission guard, need manual action.
- 2026-10-13 — **Phase 01 COMPLETED**: model renamed to `assets-src/fcu-double-shaft/`, starter SVGs removed. Phase 02 spec rewritten with Apple-design principles and approved; Phase 02 started.
- 2026-10-13 — **Phase 02 COMPLETED**: tokens, primitives, `/system` specimen with contrast table and motion bench; design-direction §3, §4, §7.2 updated.
- 2026-10-13 — Palette changed to cool paper `#EDF4FE` / graphite `#14151A`; secondary inks re-tuned; design-direction §1, §3, §6, §8 and phases 04/06 updated.
- 2026-10-13 — Dev CSS bug fixed: switched Tailwind to `@tailwindcss/postcss`, removed the `turbopack.rules` CSS loader; `globals.css` edits now hot-update in dev.
- 2026-10-13 — Light palette neutral: paper `#FAFAFA`, paper-deep `#EDEDED`, lead `#5C5C5C`, lead-strong `#404040`; contrast verified on `/system`.
- 2026-10-13 — **Phase 03 COMPLETED**: typed content in `data/`, 70-claim register (2 approved), `ClaimText`, `claims:report` and `claims:check`. Leak check not negatively tested (forcing a leak was blocked); typo ids fail typecheck.
- 2026-10-13 — Phase 04: 04.1–04.6 completed. High GLB 263 KB / 51,794 tris, LOD1 117 KB / 19,022 tris, deterministic, parity (names + transforms) checked. Presets in `design/three-presets.ts`; dev-only `/system/model` loads both GLBs with no console errors (only R3F's `THREE.Clock` deprecation warning). Lamination shader compiles but is hidden inside the housing until explode exists (Phase 06), so not yet judged by eye.
- 2026-10-13 — 04.8 completed: runtime guard replaces the cast; models:optimize deterministic, typecheck, lint, build and claims:check pass.
- 2026-10-13 — Phase 05: 05.1–05.8 built, plus 04.7 posters. One canvas with 4 views, 0 idle frames, no-WebGL posters, mouse drag with inertia, wheel zoom clamp, `<Activity>` hide/show all verified on `/system/model`. Rotate ≈53 fps on Intel Raptor Lake-P iGPU (1440×900, 1×). Android fps and real touch/pen drag not yet measured. Phase 04 marked COMPLETED.
- 2026-10-13 — Phase 06: 06.1–06.9 built. Verified on `/system/explorer`: reducer tests (7), explode/assemble with smooth interrupted reversal, isolate with ghosting, camera and inspection frame, shaded/drawing/X-ray with no shader relinks after first use, section with hatched cap at 5 cut positions and a draggable handle, occlusion-aware balloons on a rail, parts list linked both ways, keyboard shortcuts, reduced motion, phone layout. Screen-reader check pending (client). Found a pre-existing `Button` hydration mismatch for reduced-motion users (not fixed).
- 2026-10-14 — **Phase 07 COMPLETED**: header + menu, sheet frame with live title block, footer, `ScrollScene`, `SplitHeadline`, `DrawPath`, `Reveal`, `SectionSweep`, route wipe + product-name morph. Verified on `/system/motion`: stable trigger counts over 5 round trips, menu closed after back/forward, reduced-motion end states, CLS 0.00. Build, typecheck, lint, tests and claims:check pass. Found: scene views are hidden under `[data-env]` backgrounds (Phase 09 decision).
- 2026-10-14 — Phase 08: 08.1–08.5 built on `/`: assembly lock out of the generated elevation drawing, drag/hold/E peek, pinned elevation + section sweep into the Sheet with the drawing aligned to the 3D (≈1 px), Blueprint text. LCP = H1 (476 ms, Fast 4G + 4× CPU); sequence 1.51 s after model ready; poster and reduced-motion variants checked. Build, typecheck, lint, tests and claims:check pass. 08.6 open: phone framing.
- 2026-10-14 — **Phase 08 COMPLETED**: phone `home` shot (whole motor on a diagonal), "Drag to rotate" hint on phones, H1 two lines at 1440 (`display-l` from `lg`). Build, typecheck, lint, tests and claims:check pass. Real-device touch drag still unchecked.
- 2026-10-14 — Phase 09: 09.1–09.9 built on `/`: Portfolio (pinned scroll explode on desktop), Engineering (approach isolates, comparison, capabilities), Process (pinned horizontal travel), Project, Leadership, Recognition, Inquiry. Scenes without approved content are dropped in production (today: Project, Leadership, Recognition). Sweep reworked so live views show in Lab scenes. ≈59 fps full scroll, CLS 0. Build, typecheck, lint, tests and claims:check pass. Open: CTA targets (`/contact`, product route) arrive in Phase 10.
- 2026-10-14 — **Phase 10 COMPLETED**: `/products/fcu-double-shaft` (static, full-height explorer with URL-synced deep links, overview, spec sheet, controller, FAQ, CTAs) and `/contact` (channels, topics, enquiry form behind `EnquiryTransport`, not-connected transport). Unknown slug 404s. Keyboard-only form completion, error summary focus, preserved values and not-connected state checked on the production build; Lighthouse a11y 100 on both pages. Phase 09 CTA targets now resolve. Build, typecheck, lint, tests (11) and claims:check pass.
- 2026-10-14 — Phase 13 (inserted before 11, client request): letter swap on buttons and header links, cursor-proximity weight on the hero H1, stairs preloader on the first load of a session (lifts on model ready, held 0.8 s to 4 s, skipped for reduced motion). The hero elevation drawing is no longer the loading state; design-direction §7.1 revised. Build, typecheck, lint, tests (11) and claims:check pass. Reduced motion and no-JS were not checked in a browser.
- 2026-10-17 — Phase 14 (client request, before 11): Process scene rebuilt as an isometric board after `assets-src/prcess3d.mp4`, on the paper ground. Scroll scrubs one copper trace through 11 raised tiles (complete in ink, current in copper with a floor bloom, upcoming dashed); labels in a flat layer over the board. Phones and reduced motion keep the vertical list. Checked at 1440 × 900: fits the pinned viewport, no horizontal overflow, mid-scrub and end states correct. Build, typecheck, lint, tests (11) and claims:check pass. fps, screen reader, reduced motion and no-JS not yet checked in a browser.
- 2026-10-17 — Phase 14 revised (client): board is now a wide left-to-right zigzag (tiles alternate along the two floor axes, 22-unit steps) that travels horizontally while the trace draws; pin lengthened to +=350%. All board tweens are fromTo because the resize invalidate broke `from` tweens. Checked at 1440 × 900: start, middle and end states, no page overflow. Build, typecheck, lint, tests (11) and claims:check pass.
- 2026-10-17 — Phase 15 (client request, before 11): home Portfolio scene rebuilt as an elevation teaser. Side-on, full-bleed motor with the shaft centreline; on desktop the pinned scroll drives the camera along the shaft from the front wheel to the rear, then pulls back to the whole assembly. Three callouts (application, power range, retrofit) draw on leaders as their parts come into view, and the close (name, status, overview, "Open the product sheet") comes in at the end. Explorer, toggles, balloons, parts list and spec table removed from home; product page unchanged. Checked at 1440 × 900 (start, middle, end), 390 px, reduced motion, poster tier, and with power range withheld (callout dropped). ≈57 fps through the scrub in dev, no layout shifts recorded. Build, typecheck, lint, tests (11) and claims:check pass. No real screen-reader pass (DOM reading order checked). Seen, not fixed: a 1 px seam at the edges of live views placed at fractional pixel offsets (also on the product page). The poster caption is turned off in this scene (the close shows the status tag; it sat under the button).
- 2026-10-17 — Phase 16 (client request, before 11): micro-interactions. One 1 px press on every link, button and summary (`translate`, so it stacks on Button's spring scale); focus rule draws along text fields and selects; select chevron turns on `:open`; checkbox tick draws as a stroke; disclosure marker's upright stroke turns flat and the content fades/slides 4 px in (via `@starting-style`) and out; contact channels gained an arrow that nudges 2 px; reached process tiles lift and mark their label on hover (hover-capable pointers only). Focus outline was already global; parts-list ↔ balloon highlighting already existed, balloons stay non-interactive. Copy-email control dropped by the client. Checked at 1440 × 900 by script (computed styles mid-transition). Build, typecheck, lint, tests (11) and claims:check pass. Reduced motion, touch emulation and CLS not yet checked in a browser. Also in this tree: Process board now starts with tile 01 centred.
- 2026-10-18 — Phase 17 (client request, before 11): button ink fill is direction-aware. It grows in from the edge the pointer entered by (nearest edge relative to the button size) and shrinks out through the edge it left by; letter roll and arrow unchanged. Touch keeps the instant press fill; reduced motion cross-fades with no direction. Checked by script on the production build at 1440 × 900: all four entry and exit edges, reduced motion, touch pointer ignored. Build, typecheck, lint, tests (11) and claims:check pass. Not checked with a real mouse or on a touch device. Known: leaving mid-grow through a different edge snaps the transform origin.
- 2026-10-25 — Next.js bumped to 16.4.3 with a `sharp` override (commit 4e9cd11). Not logged at the time.
- 2026-11-05 — Status check: table and header brought up to date with phases 13–17. `node_modules` was missing; restored with `npm ci` (lockfile only, no new packages; npm reports 4 moderate audit findings, not acted on). On Next 16.4.3: build, typecheck, lint, tests (11) and claims:check pass. Typecheck needs a build (or `next typegen`) first on a fresh clone: `LayoutProps`/`PageProps` are generated into `.next/types`.
- 2026-11-05 — Design review (unslop audit) of `/`, product page and `/contact` at 1440 × 900: no slop; the Drawing Set direction holds. Six known issues added to the Phase 11 spec (title block covering content, captions outside their frame, three copy repeats/case items that need the client, npm audit findings).
- 2026-11-05 — Phase 11 built on the production build: title block yields to content; hero poster caption off; SEO (titles, descriptions, canonicals, OG/Twitter card, sitemap, robots, Organization JSON-LD); 404, error and global-error pages; focus moves to the new page's h1 after client-side navigation (Tab used to land in the footer); contact-shadow GPU leak fixed (+14 render targets per explorer cycle, now flat). Lighthouse a11y/BP/SEO 100 on every route, mobile and desktop; INP 112 ms; CLS 0.047; repeat-load LCP 1.56 s. Fails: initial JS 267 KB gz (budget 150), first-load LCP 5.5 s (preloader), one R3F deprecation warning. Build, typecheck, lint, tests (11) and claims:check pass.
- 2026-11-05 — JS budget raised to 230 KB; R3F 9.8.2 installed (still raises the `THREE.Clock` warning). Framer Motion moved to `m` + `LazyMotion`, but `motion/react` keeps the whole library in the bundle: no saving (267 KB). Importing `framer-motion` directly measured 235 / 247 / 244 KB on `/`, product, `/contact`; not kept, as it would be a new declared dependency.
- 2026-11-05 — `framer-motion` 14.6.0 added (Client OK) and imported directly; `Disclosure` off `useAnimate`; mobile menu sheet lazy-loaded on first intent. Initial JS: `/` 233, product 229, `/contact` 224 KB gz. `motion` package removed (unused).
- 2026-11-05 — Client: "Contact" removed from the nav (header, menu, footer); the "Talk to engineering" action already opens the form. Product hero and "Next steps" cut to one button each, "Discuss technical fit" ("Request a pilot" and "Contact engineering" opened the same form); product data now has one `cta`.
- 2026-11-05 — GSAP CustomEase replaced by our own cubic-bezier eases (same curves, tested against CustomEase). Initial JS: `/` 230.5, product 226.9, `/contact` 221.3 KB gz.
- 2026-11-05 — Client answers applied to the claims register: approved rare-earth wording (both versions, to requirement), 230 V AC single phase, 300–1200 RPM, foot mount, field trials by Dec 2026, paid PoCs and pilots open; IP67 and converter efficiency withheld; payback, torque, dimensions, shaft, noise level and temperature held with follow-up questions (`content-guardrails.md` §3, 16–23).
- 2026-11-17 — Phase 18 (client request): home Questions sheet before Inquiry, reusing the product FAQ (approved items only). Also: route wipe now carries the 3D canvas (old frame holds, new wipes in), LinkedIn added to footer, contact page and Organization JSON-LD. Typecheck passes; build and browser check of the FAQ not run.
- 2026-11-17 — Phase 19 (client request, ref turnoev.com via Inspo): Capabilities as framed cells (heading cell widens so the last row is full), Project with a title-block status frame beside the title (stage strip dropped: it repeated Process), Questions with a framed, hatched, sticky left block and lede-size questions. New `hatch-rule` utility. Checked at 1688 px and 390 px (no overflow) in dev; typecheck and claims:check pass; production build not run.
- 2026-11-17 — Phase 19 fix: SectionSweep takes an optional `hold` (pins the incoming scene after the cut); Questions holds 0.6 vh. Checked in dev at 1688 px: section sits at the top for the hold, then scrolls on.
- 2026-11-17 — Questions hold removed at client request (SectionSweep back to no `hold`).
- 2026-11-17 — Phase 19: Blueprint sheet redesigned as two framed panels (problem → approach) with an arrow on the shared edge. Checked in dev at 1688 px; typecheck and lint pass.
- 2026-11-17 — Header ink over the hero's swept paper fixed: `.hero-sheet` was pointer-events: none, so the header's hit-test read the Lab through it. Checked in dev: lab at the top, sheet once swept.
- 2026-11-17 — Project spotlight: status panel removed; Objective/Challenges/Approach now on a copper centre line with marks, leaders and an arrowhead (vertical on phones). `CentreLine` gained `accent`. Capabilities heading cell inverted. Checked in dev at 1688 and 390 px; typecheck and lint pass.
- 2026-11-17 — Inquiry: two buttons (same form) merged into one "Talk to engineering" → /contact.
- 2026-11-19 — Phase 20: client logo (header, footer, favicon), founder portraits, event photos in Recognition (4 new event claims, approved from the client's list), prototype photo on the home Project sheet and a Photographs sheet on the product page. Originals kept out of git in `assets-src/photos/`; `scripts/photos.sh` makes web versions (EXIF stripped). Also fixed a pre-existing Blueprint SVG lint error. Build, typecheck, lint, tests, claims:check pass; checked in production build at 1688 and 390 px.
- 2026-11-19 — Consultants removed from Leadership at client request (team data, claims and the `consultant` kind deleted); only the three founders remain.
- 2026-11-19 — Client: Engineering approach view (live 3D isolate) replaced by the Three-quarter prototype photo; the approach list is static text now (`part` dropped from approach data; scene no longer leaves its ground to the canvas). Project sheet photo removed. Build, lint, tests, claims:check pass; checked at 1440 px.
- 2026-11-19 — Leadership redesigned (client): founders as three framed title-block cells (number strip, 4:3 portrait, copper discipline, name, focus) with an intro line beside the headline; `team.*.role` split into discipline + new `team.*.focus` claims. Founder photos now kept at their own 4:3 frame. Checked at 1440 and 390 px (no overflow); build, lint, typecheck, claims:check pass.
- 2026-11-29 — Client: footer and contact channels get icons (no arrows), LinkedIn is icon only, address is city and state only, application is 1 to 4 TR. For speed: pinned scroll holds halved (hero, portfolio, process), headlines and reveals start earlier. Typecheck, tests, build, claims:check pass; scroll feel not checked in a browser.
- 2026-11-29 — Client: trailing → arrows removed from every button and link (the `arrow` prop is gone); the ↗ new-tab mark on external links stays.
- 2026-11-29 — Client: tablets show the laptop Process board (`board:` variant, 48rem wide and 36rem tall). Checked headless at 820, 844×390, 390 and 1440 px.
- 2026-11-30 — Phase 24 (client: "redesign this section more attractive"): each Capabilities cell gets a hairline pictogram of its discipline (ink only, no numbers or text), drawn in once as the cell enters; name at lede size under it; copper top line wipes in on hover. Manufacturing shows a hand-off between two parties, not a factory. Grid and span rule unchanged. Drawn with GSAP (new `DrawIn`), not DrawPath: anime.js put `/` at 243.3 KB gz; with GSAP it is 229.3 KB (229.1 before the phase), within the 230 KB budget. Checked on the production build: 1440 (all 31 strokes undrawn just below the fold, drawn on entry; hover lights only the hovered cell), 820 via `/#engineering` and a reload past the section (all drawn), 390 normal motion (cells draw one by one) and reduced motion (drawn from the start); no overflow. Build, typecheck, tests (19) and claims:check pass. Lint fails on 7 issues in files this phase did not touch. Not rendered: the grid without the manufacturing claim (span logic unchanged).
- 2026-11-30 — Lint cleared (client OK): import order, formatting, two unused imports and one extra hook dependency in the 3D materials, left over from removing the old render modes. No behaviour change intended. Lint, build, typecheck, tests and claims:check pass; not re-checked in a browser.
