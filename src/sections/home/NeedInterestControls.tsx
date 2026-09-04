"use client";

import { useEffect, useState } from "react";
import { homepageContent } from "@/views/homepage/data";
import {
  isNeedInterestId,
  needInterestToProduct,
  persistNeedInterest,
  readNeedInterestFromLocation,
  type NeedInterestId,
  NEED_INTEREST_EVENT,
} from "@/lib/needInterest";

export default function NeedInterestControls() {
  const { needs } = homepageContent.solutions;
  const [selected, setSelected] = useState<NeedInterestId | null>(null);

  useEffect(() => {
    setSelected(readNeedInterestFromLocation());
    const onChange = (event: Event) => {
      const id = (event as CustomEvent<{ id: string }>).detail?.id;
      if (isNeedInterestId(id)) setSelected(id);
    };
    window.addEventListener(NEED_INTEREST_EVENT, onChange);
    return () => window.removeEventListener(NEED_INTEREST_EVENT, onChange);
  }, []);

  const selectNeed = (id: NeedInterestId) => {
    setSelected(id);
    persistNeedInterest(id);
    const destination = document.getElementById("diagnostico");
    const heading = document.getElementById("home-diagnosis-heading");
    destination?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    heading?.focus({ preventScroll: true });
  };

  return (
    <div>
      <p id="need-interest-label" className="text-sm text-zinc-400 mb-4">
        Por onde começar — escolha uma necessidade
      </p>
      <div
        role="group"
        aria-labelledby="need-interest-label"
        className="flex flex-col sm:flex-row sm:flex-wrap gap-2"
      >
        {needs.map((need) => {
          const isSelected = selected === need.id;
          return (
            <button
              key={need.id}
              type="button"
              aria-pressed={isSelected}
              data-event="product_interest"
              data-need={need.id}
              data-product={needInterestToProduct[need.id]}
              data-placement="solutions"
              onClick={() => selectNeed(need.id)}
              className={
                isSelected
                  ? "inline-flex min-h-11 items-center rounded-md border border-red-700 bg-red-700 px-4 py-2 text-sm text-white vernity-focus"
                  : "inline-flex min-h-11 items-center rounded-md border border-white/25 bg-transparent px-4 py-2 text-sm text-zinc-100 hover:border-red-600 hover:text-white vernity-focus"
              }
            >
              {need.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
