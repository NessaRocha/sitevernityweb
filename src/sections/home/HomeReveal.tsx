"use client";

import {
  useEffect,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";

const pending = new Map<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function observeReveal(el: HTMLElement, onView: () => void) {
  pending.set(el, onView);
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          pending.get(entry.target)?.();
          pending.delete(entry.target);
          sharedObserver?.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
    );
  }
  sharedObserver.observe(el);
  return () => {
    pending.delete(el);
    sharedObserver?.unobserve(el);
  };
}

export default function HomeReveal({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.inview = "true";
      return;
    }

    return observeReveal(el, () => {
      el.dataset.inview = "true";
    });
  }, []);

  const Comp = Tag as ElementType;

  return (
    <Comp ref={ref} className={className} data-home-reveal="">
      {children}
    </Comp>
  );
}
