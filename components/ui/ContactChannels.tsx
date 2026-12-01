import { ClaimText } from "@/components/ui/ClaimText";
import { TextLink } from "@/components/ui/TextLink";
import { getClaim } from "@/data/claims";
import { contactChannels } from "@/data/contact";
import type { ContactChannel } from "@/data/types";

// Server component: contact details are claims, and the register must stay
// out of client bundles.

/** `mailto:`/`tel:` built from the approved text; addresses aren't links. */
function channelHref(channel: ContactChannel): string | null {
  const { text } = getClaim(channel.value);
  if (channel.kind === "email") return `mailto:${text}`;
  if (channel.kind === "phone") return `tel:${text.replace(/[^\d+]/g, "")}`;
  return null;
}

/**
 * The channels that may show: approved ones in production; in development
 * pending ones too, marked through ClaimText, so layouts can be judged with
 * real copy.
 */
export function shownChannels(
  only?: readonly ContactChannel["kind"][],
): ContactChannel[] {
  return contactChannels.filter(
    (channel) =>
      (!only || only.includes(channel.kind)) &&
      (getClaim(channel.value).status === "approved" ||
        process.env.NODE_ENV === "development"),
  );
}

// Drawn here rather than adding an icon package for three shapes.
const ICON_PATHS: Record<ContactChannel["kind"], string> = {
  email: "M3 5h18v14H3zM3 6l9 7 9-7",
  phone:
    "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z",
  address:
    "M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
};

/**
 * One channel's value behind its icon: a link for email and phone once
 * approved. The icon is decorative; the value itself says what it is.
 */
export function ChannelValue({
  channel,
  underline,
}: {
  channel: ContactChannel;
  underline?: boolean;
}) {
  const approved = getClaim(channel.value).status === "approved";
  const href = approved ? channelHref(channel) : null;
  const value = <ClaimText id={channel.value} />;
  return (
    <span className="flex items-start gap-1">
      {/* One line tall, so the icon centres on the first line of a wrap. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="h-[1lh] w-[1em] shrink-0"
      >
        <path d={ICON_PATHS[channel.kind]} />
      </svg>
      <span className="min-w-0 wrap-anywhere">
        {href ? (
          <TextLink href={href} external={false} underline={underline}>
            {value}
          </TextLink>
        ) : (
          value
        )}
      </span>
    </span>
  );
}

/**
 * Channels as a definition list (nothing at all when none can show).
 * `only` picks some of them; `size="lede"` sets the values large, for a
 * place where they are the main way in.
 */
export function ContactChannels({
  only,
  size = "body",
  className,
}: {
  only?: readonly ContactChannel["kind"][];
  size?: "body" | "lede";
  className?: string;
}) {
  const channels = shownChannels(only);
  if (channels.length === 0) return null;

  return (
    <dl className={`flex flex-col gap-2 ${className ?? ""}`}>
      {channels.map((channel) => (
        <div key={channel.kind}>
          <dt className="type-annotation text-ink-muted">{channel.label}</dt>
          <dd className={size === "lede" ? "type-lede" : "type-body"}>
            <ChannelValue channel={channel} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
