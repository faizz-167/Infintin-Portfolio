import Image from "next/image";
import { company } from "@/data/company";

type LogoProps = {
  /** Static height class; the width follows the lockup's 1400 × 392 ratio. */
  className?: string;
};

/** The client's lockup in its original brand colours, as the client asked. */
export function Logo({ className }: LogoProps) {
  return (
    <Image
      src="/brand/infintin-logo.png"
      alt={company.name}
      width={1400}
      height={392}
      priority
      className={`block w-auto ${className ?? ""}`}
    />
  );
}
