"use client";

import { openAnalyticsPreferences } from "@/lib/analyticsConsent";
import { readGaMeasurementId } from "@/lib/ga4";

type CookiePreferencesButtonProps = {
  className?: string;
};

export default function CookiePreferencesButton({ className = "" }: CookiePreferencesButtonProps) {
  if (!readGaMeasurementId()) return null;

  return (
    <button type="button" className={className} onClick={openAnalyticsPreferences}>
      Preferências de cookies
    </button>
  );
}
