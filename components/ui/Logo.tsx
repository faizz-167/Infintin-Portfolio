import Image from "next/image";
import { company } from "@/data/company";

type LogoProps = {
  /** Static height class; the width follows the lockup's 1400 × 392 ratio. */
  className?: string;
};

/**
 * The symbol keeps its brand colours; the wordmark is inked in the current
 * colour so it stays readable as the header passes over light and dark
 * sections. The wordmark is the lockup used as a mask, with its left 30%
 * (where the symbol sits, ending ~28%) cut away by a second mask layer.
 */
export function Logo({ className }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={company.name}
      className={`relative block aspect-[1400/392] ${className ?? ""}`}
    >
      <span
        className="absolute inset-0 bg-current"
        style={{
          // design-ok: hard-stop gradient used only to clip the mask, never painted
          maskImage:
            "url(/brand/infintin-logo.png), linear-gradient(to right, transparent 30%, #000 30%)",
          maskSize: "contain, 100% 100%",
          maskRepeat: "no-repeat",
          maskPosition: "left center",
          maskComposite: "intersect",
        }}
      />
      <Image
        src="/brand/infintin-glyph.png"
        alt=""
        width={396}
        height={396}
        priority
        className="absolute inset-y-0 left-0 h-full w-auto"
      />
    </span>
  );
}
