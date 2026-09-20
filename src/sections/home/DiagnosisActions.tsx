"use client";

import { useEffect, useState } from "react";
import CtaLink from "@/components/ui/CtaLink";
import { homepageContent } from "@/views/homepage/data";
import { SCHEDULE_PATH } from "@/data/scheduling";
import { siteConfig } from "@/data/site";
import {
  diagnosticoMessage,
  isNeedInterestId,
  readNeedInterestFromLocation,
  type NeedInterestId,
  NEED_INTEREST_EVENT,
} from "@/lib/needInterest";

export default function DiagnosisActions() {
  const { needs } = homepageContent.solutions;
  const { primaryCta } = homepageContent.diagnosis;
  const [needId, setNeedId] = useState<NeedInterestId | null>(null);

  useEffect(() => {
    setNeedId(readNeedInterestFromLocation());
    const onChange = (event: Event) => {
      const id = (event as CustomEvent<{ id: string }>).detail?.id;
      if (isNeedInterestId(id)) setNeedId(id);
    };
    window.addEventListener(NEED_INTEREST_EVENT, onChange);
    return () => window.removeEventListener(NEED_INTEREST_EVENT, onChange);
  }, []);

  const need = needs.find((item) => item.id === needId);
  const href = need
    ? `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
        diagnosticoMessage(need.label)
      )}`
    : primaryCta.href;

  return (
    <div>
      {need ? (
        <p className="text-sm text-zinc-400 mb-4">
          Você indicou: <span className="text-zinc-100">{need.label}</span>
        </p>
      ) : null}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <CtaLink
          href={href}
          placement={primaryCta.placement}
          eventName="click_whatsapp"
          needId={needId ?? undefined}
          external={primaryCta.external}
          className="w-full sm:w-auto min-h-14 px-6 sm:px-10 text-lg sm:text-xl"
        >
          {primaryCta.label}
        </CtaLink>
        <CtaLink
          href={SCHEDULE_PATH}
          variant="secondary"
          placement="home_end"
          eventName="scheduling_interest"
          needId={needId ?? undefined}
          className="w-full sm:w-auto min-h-11 px-5 text-sm font-medium text-zinc-300 border-white/15"
        >
          Agendar conversa
        </CtaLink>
        <CtaLink
          href="/contato/"
          variant="secondary"
          placement="home_end"
          className="w-full sm:w-auto min-h-11 px-5 text-sm font-medium text-zinc-300 border-white/15"
        >
          Prefiro o formulário
        </CtaLink>
      </div>
    </div>
  );
}
