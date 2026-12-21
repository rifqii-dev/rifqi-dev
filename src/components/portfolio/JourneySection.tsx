"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { journeyRows, type JourneyRow } from "@/data/skills";
import { useIsDesktop } from "@/lib/motion";

function JourneyRowItem({
  item,
  showTopDivider,
  isDesktop,
}: {
  item: JourneyRow;
  showTopDivider: boolean;
  isDesktop: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);

  // Outer static ref spans start 0.96 -> start 0.66 (0.30).
  // Desktop maps [0.03, 1] (0.95 -> 0.66), Mobile maps [0, 0.80] (0.96 -> 0.72).
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 0.96", "start 0.66"],
  });

  const desktopRotateX = useTransform(scrollYProgress, [0.03, 1], [4, 0], {
    clamp: true,
  });
  const desktopY = useTransform(scrollYProgress, [0.03, 1], [16, 0], {
    clamp: true,
  });
  const desktopOpacity = useTransform(scrollYProgress, [0.03, 1], [0.92, 1], {
    clamp: true,
  });

  const mobileRotateX = useTransform(scrollYProgress, [0, 0.8], [2.5, 0], {
    clamp: true,
  });
  const mobileY = useTransform(scrollYProgress, [0, 0.8], [12, 0], {
    clamp: true,
  });
  const mobileOpacity = useTransform(scrollYProgress, [0, 0.8], [0.94, 1], {
    clamp: true,
  });

  const dividerScaleX = useTransform(scrollYProgress, [0, 0.85], [0, 1], {
    clamp: true,
  });

  return (
    /* Layer 1: static full-width solid white wrapper (no dark backing, no transform) */
    <div ref={rowRef} className="relative bg-white">
      {showTopDivider && (
        <motion.span
          aria-hidden
          style={
            shouldReduce
              ? undefined
              : { scaleX: dividerScaleX, transformOrigin: "left center" }
          }
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-[#E5E4E0]"
        />
      )}

      {/* Layer 2: subtle architectural hinge settle locked 100% flat */}
      <motion.div
        style={
          shouldReduce
            ? undefined
            : isDesktop
              ? {
                  transformPerspective: 1500,
                  transformOrigin: "top center",
                  rotateX: desktopRotateX,
                  y: desktopY,
                  opacity: desktopOpacity,
                }
              : {
                  transformPerspective: 1400,
                  transformOrigin: "top center",
                  rotateX: mobileRotateX,
                  y: mobileY,
                  opacity: mobileOpacity,
                }
        }
        className="group relative grid grid-cols-1 gap-2.5 bg-white px-4 py-5 transition-colors duration-200 hover:bg-surface md:grid-cols-12 md:gap-4 md:px-5"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-terracotta opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />

        <div className="md:col-span-3">
          <p className="text-xs font-medium text-slate">{item.period}</p>
        </div>

        <div className="md:col-span-4">
          <p className="font-display text-base font-bold leading-snug tracking-tight text-ink">
            {item.title}
          </p>
          {item.subtitle && (
            <p className="mt-0.5 text-xs text-slate">{item.subtitle}</p>
          )}
        </div>

        <div className="md:col-span-5">
          {item.techList ? (
            <div className="flex flex-wrap gap-1.5">
              {item.techList.map((tech) => (
                <span
                  key={tech}
                  className="chip-hover inline-block border border-hairline bg-white px-2 py-0.5 font-mono text-[11px] text-slate transition-colors duration-150"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[14px] leading-relaxed text-slate sm:text-[15px]">
              {item.summary}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function JourneySection() {
  const shouldReduce = useReducedMotion();
  const isDesktop = useIsDesktop(768);
  const headerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ["start 0.96", "start 0.68"],
  });
  const headerY = useTransform(headerProgress, [0, 1], [12, 0], {
    clamp: true,
  });
  const headerOpacity = useTransform(headerProgress, [0, 1], [0.92, 1], {
    clamp: true,
  });

  return (
    <section
      id="perjalanan"
      className="scroll-mt-24 overflow-x-clip bg-terracotta py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div aria-hidden className="h-px w-full bg-white/35" />
        <div ref={headerRef}>
          <motion.div
            style={
              shouldReduce ? undefined : { y: headerY, opacity: headerOpacity }
            }
            className="grid gap-6 pt-5 sm:grid-cols-[1fr_auto] sm:items-end"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                Latar Belakang
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-extrabold leading-[0.92] tracking-tight text-white">
                Perjalanan
                <br />
                <span className="text-white/55">&amp; Keahlian</span>
              </h2>
            </div>

            <div className="max-w-xs sm:text-right">
              <p className="text-[14px] leading-relaxed text-white/85 sm:text-[15px]">
                Rekam jejak belajar, membangun produk web, dan mengeksplorasi
                Android native.
              </p>
              <p className="mt-3 text-xs font-medium text-white/75">
                SMKN 17 Jakarta · 2024 - Sekarang
              </p>
            </div>
          </motion.div>
        </div>

        <div className="relative mt-8 border border-ink bg-white">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-ink px-4 py-3 text-xs font-medium text-slate sm:px-5 sm:text-sm">
            <span>Riwayat Pendidikan &amp; Fokus</span>
            <span>Rekayasa Perangkat Lunak</span>
          </div>

          <div className="bg-white">
            {journeyRows.map((item, rowIndex) => (
              <JourneyRowItem
                key={`${item.period}-${item.title}`}
                item={item}
                showTopDivider={rowIndex > 0}
                isDesktop={isDesktop}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
