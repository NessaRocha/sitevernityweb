export const ANALYTICS_CONSENT_KEY = "vernity_analytics_consent";
export const ANALYTICS_CONSENT_VERSION = 1;
export const ANALYTICS_PREFERENCES_EVENT = "vernity-analytics-preferences";
export const ANALYTICS_CONSENT_CHANGE_EVENT = "vernity-analytics-consent";

export type AnalyticsConsentChoice = "granted" | "denied";

type StoredConsent = {
  v: number;
  choice: AnalyticsConsentChoice;
  at: string;
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readAnalyticsConsent(): AnalyticsConsentChoice | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed.v !== ANALYTICS_CONSENT_VERSION) return null;
    if (parsed.choice !== "granted" && parsed.choice !== "denied") return null;
    return parsed.choice;
  } catch {
    return null;
  }
}

export function writeAnalyticsConsent(choice: AnalyticsConsentChoice): void {
  if (!canUseStorage()) return;
  const record: StoredConsent = {
    v: ANALYTICS_CONSENT_VERSION,
    choice,
    at: new Date().toISOString(),
  };
  window.localStorage.setItem(ANALYTICS_CONSENT_KEY, JSON.stringify(record));
  window.dispatchEvent(
    new CustomEvent(ANALYTICS_CONSENT_CHANGE_EVENT, { detail: { choice } }),
  );
}

export function hasAnalyticsConsent(): boolean {
  return readAnalyticsConsent() === "granted";
}

export function openAnalyticsPreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT));
}

export function clearGa4Cookies(): void {
  if (typeof document === "undefined") return;
  const names = document.cookie
    .split(";")
    .map((part) => part.trim().split("=")[0])
    .filter((name) => name === "_ga" || name === "_gid" || name === "_gat" || name.startsWith("_ga_"));
  const hostname = window.location.hostname;
  const domains = ["", hostname, `.${hostname}`];
  for (const name of names) {
    for (const domain of domains) {
      const domainPart = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
    }
  }
}
