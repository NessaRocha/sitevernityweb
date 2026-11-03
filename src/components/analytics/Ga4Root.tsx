"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CookieNotice from "@/components/analytics/CookieNotice";
import {
  clearGa4Cookies,
  hasAnalyticsConsent,
  type AnalyticsConsentChoice,
} from "@/lib/analyticsConsent";
import {
  discardPendingGaEvents,
  isWhatsAppHref,
  markGa4Ready,
  readGaMeasurementId,
  resolveWhatsAppOrigin,
  sendGaPageView,
  sendWhatsAppClick,
} from "@/lib/ga4";

function originFromTarget(target: EventTarget | null): ReturnType<typeof resolveWhatsAppOrigin> {
  const node = target instanceof Element ? target : null;
  const host = node?.closest("a, button");
  const placement = host?.getAttribute("data-placement");
  return resolveWhatsAppOrigin(placement);
}

function isFormSubmitControl(node: Element): boolean {
  const submit = node.closest("button, input");
  if (!submit) return false;
  const type = (submit.getAttribute("type") || "").toLowerCase();
  if (submit instanceof HTMLButtonElement && submit.type === "submit") return true;
  if (type === "submit") return true;
  return Boolean(submit.closest("form") && submit.tagName === "BUTTON" && type !== "button");
}

function isOutboundWhatsApp(href: string): boolean {
  return isWhatsAppHref(href);
}

export default function Ga4Root() {
  const measurementId = readGaMeasurementId();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(hasAnalyticsConsent());
  }, []);

  useEffect(() => {
    if (!allowed) return;
    sendGaPageView();
  }, [allowed, pathname]);

  useEffect(() => {
    if (!measurementId) return undefined;

    const onClick = (event: MouseEvent) => {
      const node = event.target instanceof Element ? event.target : null;
      if (!node) return;
      if (isFormSubmitControl(node)) return;

      const host = node.closest("a, button");
      if (!host) return;

      const href = host.getAttribute("href") ?? "";
      const dataEvent = host.getAttribute("data-event");
      const isWhatsAppControl =
        isOutboundWhatsApp(href) ||
        dataEvent === "click_whatsapp" ||
        dataEvent === "whatsapp_from_schedule_click";

      if (!isWhatsAppControl) return;
      sendWhatsAppClick(originFromTarget(event.target));
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [measurementId]);

  const onChoice = (choice: AnalyticsConsentChoice) => {
    if (choice === "granted") {
      discardPendingGaEvents();
      setAllowed(true);
      return;
    }
    discardPendingGaEvents();
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }
    clearGa4Cookies();
    if (allowed) {
      window.location.reload();
      return;
    }
    setAllowed(false);
  };

  if (!measurementId) return null;

  return (
    <>
      <CookieNotice onChoice={onChoice} />
      {allowed ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga4-config"
            strategy="afterInteractive"
            onReady={() => {
              markGa4Ready();
              sendGaPageView();
            }}
          >
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('consent','update',{analytics_storage:'granted'});gtag('js',new Date());gtag('config','${measurementId}',{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
        </>
      ) : null}
    </>
  );
}
