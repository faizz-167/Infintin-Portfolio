"use client";

import { type ReactNode, useRef } from "react";
import { duration } from "@/design/tokens";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Draws an inline SVG once as it enters view: `data-draw="line"` strokes
 * first, then `data-draw="tick"`. Same markup as DrawPath, but on GSAP,
 * which the home page already loads; DrawPath's anime.js would add ~14 KB
 * gz to `/` (Phase 24). Without JavaScript, or under reduced motion, the
 * SVG is simply drawn.
 */
export function DrawIn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Strokes are non-scaling, so dashes are measured in screen pixels:
      // scale the path's own length by the drawing's on-screen scale.
      const length = (s: SVGGeometryElement) =>
        s.getTotalLength() * (s.getScreenCTM()?.a ?? 1);

      const tl = gsap.timeline({ paused: true });
      for (const [kind, time, gap] of [
        ["line", duration.base, 0.06],
        ["tick", duration.quick, 0.03],
      ] as const) {
        const strokes = gsap.utils.toArray<SVGGeometryElement>(
          `[data-draw="${kind}"]`,
          el,
        );
        if (strokes.length === 0) continue;
        tl.fromTo(
          strokes,
          {
            strokeDasharray: (_: number, s: SVGGeometryElement) =>
              `0 ${length(s)}`,
          },
          {
            strokeDasharray: (_: number, s: SVGGeometryElement) =>
              `${length(s)} 0`,
            duration: time,
            ease: "draw",
            stagger: gap,
            clearProps: "strokeDasharray",
          },
        );
      }

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => tl.play(),
      });
      // Loaded or jumped (#engineering) past the drawing: it is simply drawn.
      if (trigger.progress === 1) tl.progress(1);
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
