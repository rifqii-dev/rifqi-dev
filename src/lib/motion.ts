"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { Variants } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as [
  number,
  number,
  number,
  number,
];

/**
 * Silky, damped scroll spring tuned for buttery StudioGusto-style glide
 * without jerkiness or nauseating overshoot.
 */
export const SCROLL_SMOOTH_SPRING = {
  stiffness: 120,
  damping: 26,
  mass: 0.52,
  restDelta: 0.0005,
};

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 36,
};

export const SPRING_SHEET = {
  type: "spring" as const,
  stiffness: 360,
  damping: 36,
};

export const SPRING_TAP = {
  type: "spring" as const,
  stiffness: 420,
  damping: 28,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
  margin: "-24px",
} as const;

export const FINE_POINTER_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

/**
 * SSR-safe responsive viewport check (defaults to false on SSR/first render).
 * Updates via matchMedia listener with clean teardown.
 */
export function useIsDesktop(minWidthPx = 768) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${minWidthPx}px)`);
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [minWidthPx]);

  return isDesktop;
}

export function createStaggerContainer(
  staggerChildren = 0.06,
  delayChildren = 0.04
): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren, delayChildren },
    },
  };
}

export const editorialRise: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: EDITORIAL_EASE },
  },
};

export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EDITORIAL_EASE },
  },
};

/**
 * Lightweight desktop-only 3D hover tilt using direct DOM transform mutation
 * throttled with requestAnimationFrame. Zero React re-renders, zero listeners
 * on touch/coarse-pointer devices or when prefers-reduced-motion is enabled.
 */
export function useSubtleTilt<T extends HTMLElement>(
  maxDeg = 4,
  perspective = 1200
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const fineQuery = window.matchMedia(FINE_POINTER_QUERY);
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId: number | null = null;
    let resetTimer: number | null = null;
    let attached = false;
    let lastX = 0;
    let lastY = 0;

    const applyTilt = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (lastX - rect.left) / rect.width - 0.5;
      const ny = (lastY - rect.top) / rect.height - 0.5;
      const ry = Math.max(-maxDeg, Math.min(maxDeg, nx * maxDeg * 2));
      const rx = Math.max(-maxDeg, Math.min(maxDeg, -ny * maxDeg * 2));
      el.style.transform = `perspective(${perspective}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    const handleEnter = () => {
      if (resetTimer !== null) {
        window.clearTimeout(resetTimer);
        resetTimer = null;
      }
      el.style.transition = "transform 160ms cubic-bezier(0.16, 1, 0.3, 1)";
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      lastX = event.clientX;
      lastY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyTilt);
      }
    };

    const handleLeave = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      el.style.transition = "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg)`;
      resetTimer = window.setTimeout(() => {
        el.style.transform = "";
        el.style.transition = "";
        resetTimer = null;
      }, 420);
    };

    const attach = () => {
      if (attached) return;
      attached = true;
      el.addEventListener("pointerenter", handleEnter);
      el.addEventListener("pointermove", handleMove, { passive: true });
      el.addEventListener("pointerleave", handleLeave);
    };

    const detach = () => {
      if (!attached) return;
      attached = false;
      el.removeEventListener("pointerenter", handleEnter);
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (resetTimer !== null) {
        window.clearTimeout(resetTimer);
        resetTimer = null;
      }
      el.style.transform = "";
      el.style.transition = "";
    };

    const sync = () => {
      if (fineQuery.matches && !reducedQuery.matches) {
        attach();
      } else {
        detach();
      }
    };

    sync();
    fineQuery.addEventListener("change", sync);
    reducedQuery.addEventListener("change", sync);

    return () => {
      fineQuery.removeEventListener("change", sync);
      reducedQuery.removeEventListener("change", sync);
      detach();
    };
  }, [maxDeg, perspective]);

  return ref;
}
