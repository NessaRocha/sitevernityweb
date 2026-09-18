"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./HomeHero.module.css";

/** Quina da massa escura: sobe a aresta, vértice, dissipa à esquerda. */
const LINE_D =
  "M1004 798 C1002 640 1001 420 1000 156 C1000 104 992 76 930 70 C820 62 700 68 548 92";

export default function HeroMotionVisual({ children }: { children: ReactNode }) {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = visualRef.current;
    if (!node) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !desktop || reduce) return;

    const onMove = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      node.style.setProperty("--hero-shift-x", `${(x * 4).toFixed(2)}px`);
      node.style.setProperty("--hero-shift-y", `${(y * 3).toFixed(2)}px`);
    };

    const onLeave = () => {
      node.style.setProperty("--hero-shift-x", "0px");
      node.style.setProperty("--hero-shift-y", "0px");
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={visualRef} className={styles.visual} data-hero-visual>
      <div className={styles.frame}>
        <div className={`${styles.photoFallback} hero-motion`} aria-hidden="true" />
        {children}
        <div className={`${styles.wake} hero-motion`} aria-hidden="true" />
        <svg
          className={styles.trace}
          viewBox="0 0 1536 1024"
          width={1536}
          height={1024}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <radialGradient id="hero-opening-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f4e4d4" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#e8b089" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#110909" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id="hero-energy-fade"
              gradientUnits="userSpaceOnUse"
              x1="1000"
              y1="80"
              x2="540"
              y2="92"
            >
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="0.48" stopColor="#fff" stopOpacity="0.72" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="hero-energy-mask" maskUnits="userSpaceOnUse">
              <rect width="1536" height="1024" fill="url(#hero-energy-fade)" />
            </mask>
          </defs>
          <g mask="url(#hero-energy-mask)">
            <path
              className={`${styles.halo} hero-motion`}
              d={LINE_D}
              pathLength={1000}
            />
            <path
              className={`${styles.core} hero-motion`}
              d={LINE_D}
              pathLength={1000}
            />
            <circle
              className={`${styles.sparkGlow} hero-motion`}
              r="10"
              cx="0"
              cy="0"
              style={{ offsetPath: `path('${LINE_D}')` }}
            />
            <circle
              className={`${styles.spark} hero-motion`}
              r="3.2"
              cx="0"
              cy="0"
              style={{ offsetPath: `path('${LINE_D}')` }}
            />
          </g>
          <ellipse
            className={`${styles.opening} hero-motion`}
            cx="1256"
            cy="286"
            rx="78"
            ry="110"
            fill="url(#hero-opening-glow)"
          />
        </svg>
      </div>
      <div className={styles.mask} aria-hidden="true" />
    </div>
  );
}
