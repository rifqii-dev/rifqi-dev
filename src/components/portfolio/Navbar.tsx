"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navLinks, portfolioIdentity } from "@/data/skills";
import { EDITORIAL_EASE } from "@/lib/motion";

export default function Navbar() {
  const shouldReduce = useReducedMotion();
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeRef = useRef<string | null>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const sections = navLinks
      .map((item) => ({
        href: item.href,
        el: document.getElementById(item.href.slice(1)),
      }))
      .filter(
        (entry): entry is { href: string; el: HTMLElement } =>
          entry.el !== null
      );

    if (sections.length === 0) return;

    let rafId: number | null = null;
    let needsMeasure = true;
    let offsets: { href: string; top: number }[] = [];

    const measure = () => {
      offsets = sections.map((s) => ({
        href: s.href,
        top: s.el.offsetTop,
      }));
      needsMeasure = false;
    };

    const evaluate = () => {
      rafId = null;
      if (needsMeasure) {
        measure();
      }
      const scrollY = window.scrollY;
      const scrolledNow = scrollY > 12;
      if (scrolledNow !== scrolledRef.current) {
        scrolledRef.current = scrolledNow;
        setIsScrolled(scrolledNow);
      }
      const viewportHeight = window.innerHeight;
      const liveDocHeight = document.documentElement.scrollHeight;
      let next: string | null = null;

      if (scrollY < 160) {
        next = null;
      } else if (scrollY + viewportHeight >= liveDocHeight - 60) {
        next = "#kontak";
      } else {
        const probe = scrollY + viewportHeight * 0.36;
        for (const entry of offsets) {
          if (entry.top <= probe) {
            next = entry.href;
          }
        }
      }

      if (next !== activeRef.current) {
        activeRef.current = next;
        setActiveHref(next);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluate);
      }
    };

    const onResize = () => {
      needsMeasure = true;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluate);
      }
    };

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      const target = document.querySelector("main") ?? document.body;
      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(target);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled
          ? "border-ink/15 bg-canvas/90 backdrop-blur-md shadow-[0_1px_0_rgba(20,20,20,0.06)]"
          : "border-hairline bg-canvas"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 sm:py-2 lg:px-8">
        <Link
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-[44px] items-center font-mono text-[13px] font-medium tracking-tight text-ink transition-colors hover:text-terracotta sm:text-sm"
        >
          {portfolioIdentity.monogram}
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-2 sm:flex"
        >
          {navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative flex min-h-[44px] items-center px-3 font-mono text-[11px] uppercase tracking-wide transition-colors ${
                  isActive ? "text-ink" : "text-slate hover:text-ink"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden
                  className={`absolute bottom-1.5 left-3 right-3 h-[2px] origin-left bg-terracotta transition-transform duration-200 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            aria-label="Tersedia untuk proyek Web dan Android"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-[11px] font-medium text-slate sm:min-h-[44px] sm:gap-2 sm:text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
            </span>
            <span>Tersedia</span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex min-h-[36px] items-center border border-ink/20 px-3 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-ink sm:hidden"
          >
            {menuOpen ? "Tutup" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Menu navigasi mobile"
            initial={{ opacity: 0, y: shouldReduce ? 0 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduce ? 0 : -4 }}
            transition={
              shouldReduce
                ? { duration: 0 }
                : { duration: 0.18, ease: EDITORIAL_EASE }
            }
            className="border-t border-hairline bg-canvas px-4 py-2 sm:hidden"
          >
            <div className="flex flex-col divide-y divide-hairline">
              {navLinks.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-[44px] items-center justify-between font-mono text-xs uppercase tracking-wider transition-colors ${
                      isActive ? "font-semibold text-ink" : "text-slate"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 rounded-full bg-terracotta"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
