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
      <p id="need-interest-label" className="text-sm text-zinc-400 mb-2">
        Por onde começar
      </p>
      <p className="text-white text-lg font-medium mb-6">
        Escolha a necessidade. Em seguida, seguimos para o diagnóstico.
      </p>
      <ol
        aria-labelledby="need-interest-label"
        className="flex flex-col gap-2"
      >
        {needs.map((need, index) => {
          const isSelected = selected === need.id;
          return (
            <li key={need.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                data-event="product_interest"
                data-need={need.id}
                data-product={needInterestToProduct[need.id]}
                data-placement="solutions"
                onClick={() => selectNeed(need.id)}
                className={
                  isSelected
                    ? "w-full text-left inline-flex min-h-12 items-center gap-4 border border-red-700 bg-red-700 px-4 py-3 text-sm sm:text-base text-white vernity-focus"
                    : "w-full text-left inline-flex min-h-12 items-center gap-4 border border-white/20 bg-transparent px-4 py-3 text-sm sm:text-base text-zinc-100 hover:border-red-600 hover:bg-white/5 vernity-focus"
                }
              >
                <span className="font-mono text-xs tracking-widest text-red-300 w-8 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{need.label}</span>
                {isSelected ? (
                  <span className="ml-auto text-xs uppercase tracking-widest">
                    Seguindo
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
