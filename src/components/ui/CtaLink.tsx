import { ReactNode } from "react";

type CtaEventName =
  | "click_cta"
  | "click_whatsapp"
  | "scheduling_interest"
  | "schedule_google_open"
  | "whatsapp_from_schedule_click";

interface CtaLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  placement: string;
  eventName?: CtaEventName;
  needId?: string;
  journeyId?: string;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export default function CtaLink({
  href,
  children,
  variant = "primary",
  placement,
  eventName = "click_cta",
  needId,
  journeyId,
  className = "",
  external = false,
  ariaLabel,
}: CtaLinkProps) {
  const base =
    "inline-flex items-center justify-center min-h-11 px-6 py-3 text-base font-semibold rounded-md vernity-focus transition-colors";
  const styles =
    variant === "primary"
      ? "bg-red-700 text-white hover:bg-red-800"
      : "border border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/5";

  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      data-event={eventName}
      data-placement={placement}
      data-need={needId}
      data-journey={journeyId}
      aria-label={ariaLabel}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
    >
      {children}
    </a>
  );
}
