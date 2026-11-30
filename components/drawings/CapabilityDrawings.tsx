import type { ReactNode } from "react";
import type { capabilities } from "@/data/capabilities";

type CapabilityId = (typeof capabilities)[number]["id"];

// Schematic only: no numbers, labels or text, and no count or curve that
// could read as a real design value (IP guardrail). Marked for DrawPath:
// outlines are "line", small marks are "tick".
const line = {
  "data-draw": "line",
  vectorEffect: "non-scaling-stroke",
  strokeWidth: 1.25,
} as const;
const tick = {
  "data-draw": "tick",
  vectorEffect: "non-scaling-stroke",
} as const;

/** Short radial strokes around (cx, cy), from r1 to r2, at the given angles (deg, y up). */
const radials = (
  cx: number,
  cy: number,
  r1: number,
  r2: number,
  angles: number[],
) =>
  angles
    .map((a) => {
      const c = Math.cos((a * Math.PI) / 180);
      const s = -Math.sin((a * Math.PI) / 180);
      return `M${cx + r1 * c} ${cy + r1 * s}L${cx + r2 * c} ${cy + r2 * s}`;
    })
    .join("");

/**
 * One pictogram per capability; a capability without one fails to compile.
 * `box` is cropped to the drawing's width so its left edge sits on the text.
 */
export const capabilityDrawings: Record<
  CapabilityId,
  { box: string; art: ReactNode }
> = {
  "motor-design": {
    box: "19 0 58 64",
    art: (
      <>
        <circle cx={48} cy={32} r={28} {...line} />
        <circle cx={48} cy={32} r={14} {...line} />
        <path
          d={radials(48, 32, 14, 22, [0, 45, 90, 135, 180, 225, 270, 315])}
          {...tick}
        />
        <path d="M44 32H52M48 28V36" {...tick} className="text-ink-muted" />
      </>
    ),
  },
  "motor-control": {
    box: "13 0 74 64",
    art: (
      <>
        <path d="M14 8V56H86" {...line} />
        <path d="M18 52C40 50 62 36 82 12" {...line} />
        <path d="M57 36V56M14 36H57" {...tick} className="text-ink-muted" />
        <circle cx={57} cy={36} r={2.5} {...tick} />
      </>
    ),
  },
  "power-electronics": {
    box: "9 0 78 64",
    art: (
      <>
        <rect x={10} y={8} width={76} height={48} {...line} />
        <path d="M24 20H46V30H72M24 44H56V38H72" {...line} />
        <path
          d="M22 18h4v4h-4zM70 28h4v4h-4zM22 42h4v4h-4zM70 36h4v4h-4z"
          {...tick}
        />
      </>
    ),
  },
  "embedded-systems": {
    box: "23 0 50 64",
    art: (
      <>
        <rect x={32} y={16} width={32} height={32} {...line} />
        <path
          d="M24 20H32M24 28H32M24 36H32M24 44H32M64 20H72M64 28H72M64 36H72M64 44H72M36 8V16M44 8V16M52 8V16M60 8V16M36 48V56M44 48V56M52 48V56M60 48V56"
          {...tick}
        />
        <circle cx={37} cy={21} r={1.5} {...tick} />
      </>
    ),
  },
  "testing-validation": {
    box: "23 0 50 64",
    art: (
      <>
        <path d="M27.2 52A24 24 0 1 1 68.8 52" {...line} />
        <path
          d={radials(48, 40, 20, 24, [210, 170, 130, 90, 50, 10, -30])}
          {...tick}
          className="text-ink-muted"
        />
        <path d="M48 40L57 24.4" {...tick} />
        <circle cx={48} cy={40} r={2} {...tick} />
      </>
    ),
  },
  "custom-engineering": {
    box: "23 0 50 64",
    art: (
      <>
        <circle cx={48} cy={32} r={24} {...line} />
        <circle cx={48} cy={32} r={6} {...line} />
        <path d="M46.5 26.2V23.5H49.5V26.2" {...tick} />
        {[
          [36, 20],
          [60, 20],
          [36, 44],
          [60, 44],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={3} {...tick} />
        ))}
      </>
    ),
  },
  // Design in-house, production with partners: two parties and a hand-off,
  // not a factory of our own (company.manufacturing-model).
  manufacturing: {
    box: "7 0 82 64",
    art: (
      <>
        <rect x={8} y={18} width={28} height={28} {...line} />
        <rect x={60} y={18} width={28} height={28} {...line} />
        <path d="M40 32H56" {...line} />
        <path d="M52 28L56 32L52 36" {...tick} />
        <path
          d="M14 26H30M14 32H26M14 38H28"
          {...tick}
          className="text-ink-muted"
        />
        <circle cx={74} cy={32} r={7} {...tick} />
      </>
    ),
  },
};

/** The pictogram's frame: ink hairlines, decorative. */
export function CapabilityDrawing({ id }: { id: CapabilityId }) {
  return (
    <svg
      viewBox={capabilityDrawings[id].box}
      preserveAspectRatio="xMinYMid meet"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-6 w-auto overflow-visible text-ink lg:h-7"
    >
      {capabilityDrawings[id].art}
    </svg>
  );
}
