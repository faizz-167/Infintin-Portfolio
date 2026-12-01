import type { CtaLink, NavItem, ProductSlug } from "./types";

// Spelled out, not read from `products`: the header is a client component and
// would ship the whole product record. The type fails if the slug changes.
const productHref =
  "/products/fcu-double-shaft" satisfies `/products/${ProductSlug}`;

// Two destinations plus one action. Contact isn't a destination of its own:
// the action already opens the enquiry form, and a "Contact" item beside
// "Talk to engineering" was two names for one place. Home section anchors are
// fixed here so the scenes in Phase 09 use the same ids.
export const navigation = [
  { label: "Product", href: productHref },
  { label: "Engineering", href: "/#engineering" },
] as const satisfies readonly NavItem[];

export const primaryAction = {
  label: "Talk to engineering",
  href: "/contact",
} as const satisfies CtaLink;
