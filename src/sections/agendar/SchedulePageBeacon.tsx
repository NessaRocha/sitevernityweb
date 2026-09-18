"use client";

import { useEffect } from "react";

type GtagFn = (...args: unknown[]) => void;

/**
 * Dispara schedule_page_view só se gtag já existir (GA4/GTM).
 * Não inventa conversão de reserva.
 */
export default function SchedulePageBeacon() {
  useEffect(() => {
    const gtag = (window as Window & { gtag?: GtagFn }).gtag;
    if (typeof gtag !== "function") return;
    gtag("event", "schedule_page_view", { page_path: "/agendar/" });
  }, []);

  return null;
}
