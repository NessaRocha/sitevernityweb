"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { navigationItems, primaryCta } from "@/data/navigation";
import { siteLogoPath } from "@/lib/entity-schema";
import styles from "./Navigation.module.css";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  const barClass = [
    styles.bar,
    isMobileMenuOpen ? styles.barOpen : scrolled ? styles.barScrolled : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={barClass}>
      <Container>
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className={`${styles.brand} vernity-focus`}
            onClick={closeMobileMenu}
          >
            <Image
              src={siteLogoPath}
              alt=""
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <span className="text-white font-semibold text-lg tracking-wide">
              Vernity Web
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={`${styles.navLink} vernity-focus`}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={primaryCta.href}
                  data-event="click_cta"
                  data-placement="nav"
                  className={`${styles.cta} inline-flex min-h-11 items-center bg-red-700 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-800 vernity-focus`}
                >
                  {primaryCta.label}
                </a>
              </li>
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="lg:hidden text-white p-2 min-h-11 min-w-11 rounded-md vernity-focus"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMobileMenuOpen ? (
          <div id="mobile-menu" className="lg:hidden pb-4">
            <ul className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block text-white py-3 px-1 vernity-focus rounded-md"
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={primaryCta.href}
                  data-event="click_cta"
                  data-placement="nav-mobile"
                  className="mt-2 flex min-h-11 items-center justify-center bg-red-700 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-800 vernity-focus"
                  onClick={closeMobileMenu}
                >
                  {primaryCta.label}
                </a>
              </li>
            </ul>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
