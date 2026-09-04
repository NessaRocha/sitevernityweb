export const NEED_INTEREST_STORAGE_KEY = "vernity.needInterest";
export const NEED_INTEREST_EVENT = "vernity:needInterest";
export const NEED_INTEREST_PARAM = "need";

export const needInterestIds = [
  "found",
  "contacts",
  "automate",
  "schedule",
  "results",
  "complete",
  "unsure",
] as const;

export type NeedInterestId = (typeof needInterestIds)[number];

export const needInterestToProduct: Record<NeedInterestId, string> = {
  found: "seo-start",
  contacts: "landing",
  automate: "automate",
  schedule: "agenda",
  results: "growth",
  complete: "presence",
  unsure: "diagnostic",
};

export function isNeedInterestId(value: string | null | undefined): value is NeedInterestId {
  return !!value && (needInterestIds as readonly string[]).includes(value);
}

export function readNeedInterestFromLocation(): NeedInterestId | null {
  if (typeof window === "undefined") return null;
  const fromQuery = new URLSearchParams(window.location.search).get(NEED_INTEREST_PARAM);
  if (isNeedInterestId(fromQuery)) return fromQuery;
  try {
    const stored = sessionStorage.getItem(NEED_INTEREST_STORAGE_KEY);
    if (isNeedInterestId(stored)) return stored;
  } catch {
    return null;
  }
  return null;
}

export function persistNeedInterest(id: NeedInterestId): void {
  try {
    sessionStorage.setItem(NEED_INTEREST_STORAGE_KEY, id);
  } catch {
    /* private mode */
  }

  const url = new URL(window.location.href);
  url.searchParams.set(NEED_INTEREST_PARAM, id);
  url.hash = "diagnostico";
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new CustomEvent(NEED_INTEREST_EVENT, { detail: { id } }));
}

export function diagnosticoMessage(needLabel?: string): string {
  const base = "Olá. Gostaria de solicitar um diagnóstico da Vernity Web.";
  if (!needLabel) return base;
  return `${base} Necessidade: ${needLabel}.`;
}
