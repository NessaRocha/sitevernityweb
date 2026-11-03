import { hasAnalyticsConsent } from "@/lib/analyticsConsent";

export const GA_MEASUREMENT_ENV = "NEXT_PUBLIC_GA_ID";

export type WhatsAppOrigin = "hero" | "contato" | "rodape";

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

type GaCall = () => void;

let lastPageKey = "";
let lastWhatsAppKey = "";
let lastWhatsAppAt = 0;
let lastIntentAt = 0;
let lastLeadAt = 0;
let gaReady = false;
const queue: GaCall[] = [];

export function readGaMeasurementId(): string {
  const value = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
  return GA_ID_PATTERN.test(value) ? value : "";
}

function gtagFn(): ((...args: unknown[]) => void) | undefined {
  if (typeof window === "undefined") return undefined;
  return typeof window.gtag === "function" ? window.gtag : undefined;
}

function redactWhatsAppUrls(params: Record<string, unknown>): void {
  for (const key of ["link_url", "page_location", "page_referrer"]) {
    const value = params[key];
    if (typeof value !== "string" || !isWhatsAppHref(value)) continue;
    try {
      const url = new URL(value);
      params[key] = `${url.origin}${url.pathname}`;
    } catch {
      delete params[key];
    }
  }
}

let gtagGuardInstalled = false;

function installGtagUrlGuard(): void {
  const original = gtagFn();
  if (!original || gtagGuardInstalled) return;
  gtagGuardInstalled = true;
  window.gtag = (...args: unknown[]) => {
    const payload = args[2];
    if (payload && typeof payload === "object" && !Array.isArray(payload)) {
      redactWhatsAppUrls(payload as Record<string, unknown>);
    }
    original(...args);
  };
}

function runWhenReady(call: GaCall): void {
  if (!readGaMeasurementId() || !hasAnalyticsConsent() || typeof window === "undefined") return;
  if (!gaReady || !gtagFn()) {
    queue.push(call);
    return;
  }
  call();
}

export function discardPendingGaEvents(): void {
  queue.length = 0;
  gaReady = false;
  lastPageKey = "";
  lastWhatsAppKey = "";
  lastWhatsAppAt = 0;
  lastIntentAt = 0;
  lastLeadAt = 0;
}

export function markGa4Ready(): void {
  if (!readGaMeasurementId() || !hasAnalyticsConsent()) {
    discardPendingGaEvents();
    return;
  }
  gaReady = true;
  installGtagUrlGuard();
  while (queue.length > 0) {
    const next = queue.shift();
    next?.();
  }
}

function sendEvent(name: string, params: Record<string, string>): void {
  if (!hasAnalyticsConsent()) return;
  runWhenReady(() => {
    gtagFn()?.("event", name, params);
  });
}

function publicPagePath(): string {
  return window.location.pathname;
}

function publicPageLocation(): string {
  return `${window.location.origin}${window.location.pathname}`;
}

function publicPageTitle(): string {
  return document.title.replace(/[?#].*$/, "").trim();
}

export function sendGaPageView(): void {
  if (!readGaMeasurementId() || !hasAnalyticsConsent() || typeof window === "undefined") return;
  const key = publicPagePath();
  if (key === lastPageKey) return;
  lastPageKey = key;
  sendEvent("page_view", {
    page_title: publicPageTitle(),
    page_path: key,
    page_location: publicPageLocation(),
  });
}

export function resolveWhatsAppOrigin(
  placement: string | null | undefined,
  pathname: string = typeof window !== "undefined" ? window.location.pathname : "",
): WhatsAppOrigin {
  const value = (placement ?? "").toLowerCase();
  if (
    value.includes("footer") ||
    value.includes("rodape") ||
    value.includes("rodapé")
  ) {
    return "rodape";
  }
  if (
    value.includes("contato") ||
    value.includes("contact") ||
    value.includes("schedule") ||
    value.includes("agendar") ||
    value.includes("sticky") ||
    value.includes("nap")
  ) {
    return "contato";
  }
  if (
    value.includes("hero") ||
    value.includes("home") ||
    value.includes("nav") ||
    value.includes("start")
  ) {
    return "hero";
  }
  if (pathname.includes("/contato") || pathname.includes("/agendar")) {
    return "contato";
  }
  return "hero";
}

export function sendWhatsAppClick(origin: WhatsAppOrigin): void {
  if (!hasAnalyticsConsent()) return;
  const now = Date.now();
  const key = origin;
  if (key === lastWhatsAppKey && now - lastWhatsAppAt < 800) return;
  lastWhatsAppKey = key;
  lastWhatsAppAt = now;
  sendEvent("whatsapp_click", { origin });
}

export function sendGenerateLead(): void {
  if (!hasAnalyticsConsent()) return;
  const now = Date.now();
  if (now - lastLeadAt < 2000) return;
  lastLeadAt = now;
  sendEvent("generate_lead", { method: "whatsapp" });
}

export function sendContactIntent(origin: WhatsAppOrigin): void {
  if (!hasAnalyticsConsent()) return;
  const now = Date.now();
  if (now - lastIntentAt < 2000) return;
  lastIntentAt = now;
  sendEvent("contact_intent", { origin });
}

export function isWhatsAppHref(href: string): boolean {
  return /wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(href);
}
