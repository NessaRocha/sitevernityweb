"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./HomeHero.module.css";

const HERO_IMAGE = "/assets/images/hero-motion.png";
const LINE_D =
  "M1536 856 C1450 832 1360 812 1260 787 C1160 762 1088 746 1028 732 C1008 726 1000 720 999 700 C998 560 999 280 999 12";

export default function HeroMotionVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const [showPhoto, setShowPhoto] = useState(true);

  useEffect(() => {
    const node = visualRef.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.dataset.state = "settled";
      return;
    }

    node.dataset.state = "play";
    const settle = window.setTimeout(() => {
      node.dataset.state = "settled";
    }, 2800);

    return () => window.clearTimeout(settle);
  }, []);

  useEffect(() => {
    const node = visualRef.current;
    if (!node) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !desktop || reduce) return;

    const onMove = (event: PointerEvent) => {
      if (node.dataset.state !== "settled") return;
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
        {showPhoto ? (
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 58vw"
            className={`${styles.photo} hero-motion`}
            onError={() => setShowPhoto(false)}
          />
        ) : null}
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
          </defs>
          <path className={`${styles.halo} hero-motion`} d={LINE_D} pathLength={1} />
          <path className={`${styles.core} hero-motion`} d={LINE_D} pathLength={1} />
          <circle
            className={`${styles.spark} hero-motion`}
            r="5"
            cx="0"
            cy="0"
            style={{ offsetPath: `path('${LINE_D}')` }}
          />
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
