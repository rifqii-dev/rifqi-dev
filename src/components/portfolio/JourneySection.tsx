"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { journeyRows, type JourneyRow } from "@/data/skills";
import {
  EDITORIAL_EASE,
  SCROLL_SMOOTH_SPRING,
  VIEWPORT_ONCE,
  useIsDesktop,
} from "@/lib/motion";

function JourneyPlate({
  item,
  index,
  isDesktop,
}: {
  item: JourneyRow;
  index: number;
  isDesktop: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const plateRef = useRef<HTMLDivElement>(null);
  const fromLeft = index % 2 === 0;
  const stepLabel = String(index + 1).padStart(2, "0");

  // Solid opaque cards, silky horizontal + vertical slide, ZERO sibling collision!
  const { scrollYProgress: rawProgress } = useScroll({
    target: plateRef,
    offset: ["start 0.96", "start 0.62"],
  });
  const scrollYProgress = useSpring(rawProgress, SCROLL_SMOOTH_SPRING);

  const desktopX = useTransform(
    scrollYProgress,
    [0, 1],
    [fromLeft ? -36 : 36, 0],
    { clamp: true }
  );
  const desktopY = useTransform(scrollYProgress, [0, 1], [32, 0], {
    clamp: true,
  });
  const desktopScale = useTransform(scrollYProgress, [0, 1], [0.96, 1], {
    clamp: true,
  });

  const mobileY = useTransform(scrollYProgress, [0, 0.8], [22, 0], {
    clamp: true,
  });
  const mobileScale = useTransform(scrollYProgress, [0, 0.8], [0.97, 1], {
    clamp: true,
  });

  return (
    <div ref={plateRef} className="relative">
      <motion.div
        style={
          shouldReduce
            ? undefined
            : isDesktop
              ? {
                  x: desktopX,
                  y: desktopY,
                  scale: desktopScale,
                }
              : {
                  y: mobileY,
                  scale: mobileScale,
                }
        }
        className="group relative grid grid-cols-1 gap-3 overflow-hidden border border-ink bg-white px-4 py-5 shadow-[0_14px_30px_-18px_rgba(20,20,20,0.28)] transition-colors duration-200 hover:bg-surface md:grid-cols-12 md:items-center md:gap-4 md:px-6 md:py-6"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[4px] origin-top scale-y-0 bg-terracotta transition-transform duration-200 group-hover:scale-y-100"
        />

        <div className="relative z-10 flex items-center gap-3 md:col-span-3">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-ink/15 bg-canvas font-mono text-[11px] font-semibold text-terracotta transition-colors duration-200 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white">
            {stepLabel}
          </span>
          <p className="font-mono text-xs font-medium text-slate">
            {item.period}
          </p>
        </div>

        <div className="relative z-10 md:col-span-4">
          <p className="font-display text-base font-bold leading-snug tracking-tight text-ink sm:text-[1.06rem]">
            {item.title}
          </p>
          {item.subtitle && (
            <p className="mt-0.5 text-xs text-slate">{item.subtitle}</p>
          )}
        </div>

        <div className="relative z-10 md:col-span-5">
          {item.techList ? (
            <div className="flex flex-wrap gap-1.5">
              {item.techList.map((tech, chipIndex) => (
                <motion.span
                  key={tech}
                  initial={
                    shouldReduce ? false : { opacity: 0, y: 12, scale: 0.9 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={
                    shouldReduce
                      ? { duration: 0 }
                      : {
                          duration: 0.36,
                          delay: Math.min(chipIndex * 0.03, 0.28),
                          ease: EDITORIAL_EASE,
                        }
                  }
                  className="chip-hover inline-block border border-hairline bg-white px-2.5 py-1 font-mono text-[11px] text-slate transition-colors duration-150"
                >
                  {tech}
                </motion.span>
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
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: rawSecProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const secProgress = useSpring(rawSecProgress, SCROLL_SMOOTH_SPRING);
  const giantTextX = useTransform(secProgress, [0, 1], ["-14%", "18%"], {
    clamp: true,
  });

  const { scrollYProgress: rawHeaderProgress } = useScroll({
    target: headerRef,
    offset: ["start 0.96", "start 0.62"],
  });
  const headerProgress = useSpring(rawHeaderProgress, SCROLL_SMOOTH_SPRING);
  const ruleScaleX = useTransform(headerProgress, [0, 0.9], [0, 1], {
    clamp: true,
  });
  const leftTitleX = useTransform(headerProgress, [0, 1], [-32, 0], {
    clamp: true,
  });
  const rightTitleX = useTransform(headerProgress, [0, 1], [32, 0], {
    clamp: true,
  });

  const { scrollYProgress: rawListProgress } = useScroll({
    target: listRef,
    offset: ["start 0.90", "end 0.70"],
  });
  const listProgress = useSpring(rawListProgress, SCROLL_SMOOTH_SPRING);
  const railScaleY = useTransform(listProgress, [0, 1], [0, 1], {
    clamp: true,
  });

  return (
    <section
      ref={sectionRef}
      id="perjalanan"
      className="relative scroll-mt-24 overflow-x-clip bg-terracotta py-16 sm:py-24"
    >
      <motion.div
        aria-hidden
        style={shouldReduce ? undefined : { x: giantTextX }}
        className="pointer-events-none absolute inset-x-0 top-[44%] -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(6rem,18vw,16rem)] font-extrabold uppercase leading-none tracking-[-0.06em] text-white/[0.08]"
      >
        PERJALANAN &bull; KEAHLIAN
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={headerRef}>
          <motion.div
            aria-hidden
            style={
              shouldReduce
                ? undefined
                : { scaleX: ruleScaleX, transformOrigin: "left center" }
            }
            className="h-px w-full bg-white/50"
          />
          <div className="grid gap-6 pt-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                Latar Belakang
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-extrabold leading-[0.92] tracking-tight text-white">
                <motion.span
                  style={shouldReduce ? undefined : { x: leftTitleX }}
                  className="inline-block"
                >
                  Perjalanan
                </motion.span>
                <br />
                <motion.span
                  style={shouldReduce ? undefined : { x: rightTitleX }}
                  className="inline-block text-white/60"
                >
                  &amp; Keahlian
                </motion.span>
              </h2>
            </div>

            <div className="max-w-xs sm:text-right">
              <p className="text-[14px] leading-relaxed text-white/90 sm:text-[15px]">
                Rekam jejak belajar, membangun produk web, dan mengeksplorasi
                Android native.
              </p>
              <p className="mt-3 text-xs font-medium text-white/80">
                SMKN 17 Jakarta · 2024 - Sekarang
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-y border-white/30 py-2.5 font-mono text-[11px] uppercase tracking-wider text-white/85">
          <span>Riwayat Pendidikan &amp; Fokus</span>
          <span>Rekayasa Perangkat Lunak</span>
        </div>

        <div ref={listRef} className="relative mt-5 pl-0 sm:pl-6">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-2 left-0 hidden w-px bg-white/25 sm:block"
          >
            <motion.span
              style={
                shouldReduce
                  ? undefined
                  : { scaleY: railScaleY, transformOrigin: "top center" }
              }
              className="block h-full w-full bg-white"
            />
          </div>

          <div className="space-y-4">
            {journeyRows.map((item, rowIndex) => (
              <JourneyPlate
                key={`${item.period}-${item.title}`}
                item={item}
                index={rowIndex}
                isDesktop={isDesktop}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
