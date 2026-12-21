"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  heroCoreStack,
  portfolioIdentity,
  telemetryStats,
} from "@/data/skills";
import {
  EDITORIAL_EASE,
  createStaggerContainer,
  editorialRise,
  useIsDesktop,
  useSubtleTilt,
} from "@/lib/motion";
import MobileStage from "./MobileStage";

interface HeroSectionProps {
  selectedAppId: string | null;
  onSelectApp: (appId: string | null) => void;
  phoneHighlighted?: boolean;
}

const container = createStaggerContainer(0.05, 0.02);

function parseStatValue(raw: string) {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: raw, isNumeric: false };
  return {
    target: Number(match[1]),
    suffix: match[2],
    isNumeric: true,
  };
}

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef(false);
  const shouldReduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: "some" });
  const { target, suffix, isNumeric } = parseStatValue(value);

  useEffect(() => {
    const el = valueRef.current;
    if (!isNumeric || !el) return;

    if (shouldReduce) {
      el.textContent = `${target}${suffix}`;
      doneRef.current = true;
      return;
    }

    if (doneRef.current) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    if (!inView) return;

    let rafId = 0;
    const duration = 600;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}${suffix}`;
        doneRef.current = true;
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [inView, isNumeric, shouldReduce, suffix, target]);

  if (!isNumeric) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      <span aria-hidden className="invisible">
        {value}
      </span>
      <span ref={valueRef} className="absolute inset-0">
        {shouldReduce ? `${target}${suffix}` : `0${suffix}`}
      </span>
    </span>
  );
}

function Telemetry({ className = "" }: { className?: string }) {
  return (
    <dl
      className={`grid grid-cols-3 divide-x divide-hairline border-y border-hairline ${className}`}
    >
      {telemetryStats.map((stat, index) => (
        <div
          key={stat.label}
          className={index === 0 ? "py-2.5 pr-3" : "px-3 py-2.5"}
        >
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <span className="block whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              <AnimatedStatValue value={stat.value} />
            </span>
            <span className="mt-0.5 block text-xs font-medium leading-tight text-slate">
              {stat.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CoreStackStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`border-b border-hairline py-2.5 ${className}`}>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate">
        Core Stack
      </p>
      <p className="mt-1 text-xs font-medium leading-relaxed text-ink">
        {heroCoreStack.join(" • ")}
      </p>
    </div>
  );
}

const AVAILABILITY_PHRASES = [
  "Tersedia untuk proyek Web & Android",
  "Full-Stack Next.js, TypeScript & Laravel",
  "Native Android Kotlin & Jetpack Compose",
] as const;

const PROFILE_HIGHLIGHTS = [
  "SMKN 17 Jakarta (XII RPL)",
  "Fokus: Next.js, Laravel & Kotlin",
  "Lokasi: Jakarta Barat, ID",
  "Status: Terbuka untuk Proyek & Magang",
] as const;

function CylinderTextRoll() {
  const shouldReduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduce) return;

    let timerId: number | null = null;

    const startCycle = () => {
      if (timerId !== null || document.hidden) return;
      timerId = window.setInterval(() => {
        if (!document.hidden) {
          setIndex((prev) => (prev + 1) % AVAILABILITY_PHRASES.length);
        }
      }, 3600);
    };

    const stopCycle = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopCycle();
      } else {
        startCycle();
      }
    };

    startCycle();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stopCycle();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [shouldReduce]);

  return (
    <div className="relative h-6 w-[250px] overflow-hidden sm:w-[275px]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={AVAILABILITY_PHRASES[index]}
          initial={shouldReduce ? { opacity: 0 } : { y: 4, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={shouldReduce ? { opacity: 0 } : { y: -4, opacity: 0 }}
          transition={
            shouldReduce
              ? { duration: 0 }
              : { duration: 0.28, ease: EDITORIAL_EASE }
          }
          className="block truncate whitespace-nowrap text-xs font-medium leading-6 text-ink"
        >
          {AVAILABILITY_PHRASES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function ProfilePortrait({
  heroProgress,
  isDesktop,
}: {
  heroProgress: MotionValue<number>;
  isDesktop: boolean;
}) {
  const [photoUnavailable, setPhotoUnavailable] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const shouldReduce = useReducedMotion();
  const tiltRef = useSubtleTilt<HTMLDivElement>(3.5, 1400);

  const yDesktop = useTransform(heroProgress, [0, 1], [0, -16], {
    clamp: true,
  });
  const ryDesktop = useTransform(heroProgress, [0, 1], [0, 4], {
    clamp: true,
  });
  const rxDesktop = useTransform(heroProgress, [0, 1], [0, 2], {
    clamp: true,
  });

  const yMobile = useTransform(heroProgress, [0, 1], [0, -8], { clamp: true });
  const rxMobile = useTransform(heroProgress, [0, 1], [0, 2], { clamp: true });

  return (
    <figure className="mx-auto w-full max-w-[260px] lg:max-w-[244px] xl:max-w-[258px]">
      {/* Layer 2: scroll-linked counter-drift parallax */}
      <motion.div
        style={
          shouldReduce
            ? undefined
            : isDesktop
              ? {
                  transformPerspective: 1400,
                  y: yDesktop,
                  rotateY: ryDesktop,
                  rotateX: rxDesktop,
                }
              : {
                  transformPerspective: 1400,
                  y: yMobile,
                  rotateX: rxMobile,
                  rotateY: 0,
                }
        }
      >
        {/* Layer 3: desktop fine-pointer hover micro-tilt */}
        <div
          ref={tiltRef}
          className="group/portrait relative aspect-[4/5] w-full"
        >
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? "Tampilkan sisi depan kartu identitas"
                : "Balik kartu untuk melihat profil singkat"
            }
            onClick={() => setIsFlipped((prev) => !prev)}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setIsFlipped((prev) => !prev);
              }
            }}
            style={shouldReduce ? undefined : { perspective: "1000px" }}
            className="relative h-full w-full cursor-pointer select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            {/* Layer 4: isolated click-to-flip transform */}
            <motion.div
              animate={
                shouldReduce
                  ? { opacity: 1 }
                  : { rotateY: isFlipped ? 180 : 0 }
              }
              transition={
                shouldReduce
                  ? { duration: 0 }
                  : { duration: 0.42, ease: EDITORIAL_EASE }
              }
              style={
                shouldReduce ? undefined : { transformStyle: "preserve-3d" }
              }
              className="relative h-full w-full"
            >
              <div
                aria-hidden={isFlipped}
                style={
                  shouldReduce
                    ? {
                        opacity: isFlipped ? 0 : 1,
                        transition: "opacity 150ms ease",
                      }
                    : {
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "translateZ(1px)",
                      }
                }
                className={`absolute inset-0 overflow-hidden border border-ink bg-[#141414] transition-colors duration-200 lg:group-hover/portrait:border-terracotta/70 ${
                  isFlipped ? "pointer-events-none" : ""
                }`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(125deg,transparent_18%,rgba(255,255,255,0.95)_48%,transparent_72%)] opacity-0 transition-opacity duration-300 lg:group-hover/portrait:opacity-[0.06]"
                />

                <span className="pointer-events-none absolute right-2.5 top-2.5 z-20 border border-white/15 bg-black/55 px-2 py-1 font-mono text-[10px] font-medium text-white/85">
                  Ketuk untuk balik ↻
                </span>

                <div aria-hidden className="absolute inset-0">
                  <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #F4F3EF 1px, transparent 1px), linear-gradient(to bottom, #F4F3EF 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center pb-10">
                    <span
                      className="font-display text-[8.5rem] font-extrabold leading-none tracking-tighter text-transparent"
                      style={{
                        WebkitTextStroke: "1.4px rgba(244,243,239,0.82)",
                      }}
                    >
                      R
                    </span>
                    <span className="absolute h-[2px] w-14 translate-x-10 translate-y-10 bg-terracotta" />
                  </div>
                </div>

                {!photoUnavailable && (
                  <Image
                    src={portfolioIdentity.profileImage}
                    alt={`Foto profil ${portfolioIdentity.fullName}`}
                    fill
                    sizes="(min-width: 1024px) 258px, 260px"
                    onError={() => setPhotoUnavailable(true)}
                    className="object-cover"
                  />
                )}

                <figcaption className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-ink px-3.5 py-2.5 text-canvas">
                  <p className="truncate text-xs font-bold leading-tight">
                    {portfolioIdentity.fullName}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-white/65">
                    {portfolioIdentity.location}
                  </p>
                </figcaption>
              </div>

              <div
                aria-hidden={!isFlipped}
                style={
                  shouldReduce
                    ? {
                        opacity: isFlipped ? 1 : 0,
                        transition: "opacity 150ms ease",
                      }
                    : {
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg) translateZ(1px)",
                      }
                }
                className={`absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden border border-white/15 bg-[#121212] p-5 text-white ${
                  !isFlipped ? "pointer-events-none" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2.5">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-terracotta">
                    PROFIL SINGKAT
                  </span>
                  <span aria-hidden className="font-mono text-xs text-white/75">
                    ↺
                  </span>
                </div>

                <ul className="space-y-2 text-[11px] leading-snug text-white/85">
                  {PROFILE_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 border-b border-white/[0.08] pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-terracotta"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#proyek"
                  tabIndex={isFlipped ? 0 : -1}
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex min-h-[40px] items-center justify-between border border-white/20 bg-white/[0.05] px-3 text-xs font-semibold text-white transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <span>Lihat Proyek</span>
                  <span aria-hidden>↓</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </figure>
  );
}

export default function HeroSection({
  selectedAppId,
  onSelectApp,
  phoneHighlighted = false,
}: HeroSectionProps) {
  const shouldReduce = useReducedMotion();
  const isDesktop = useIsDesktop(768);
  const heroRef = useRef<HTMLElement>(null);
  const phoneTiltRef = useSubtleTilt<HTMLDivElement>(4.5, 1400);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const phoneYDesktop = useTransform(scrollYProgress, [0, 1], [0, -30], {
    clamp: true,
  });
  const phoneRyDesktop = useTransform(scrollYProgress, [0, 1], [0, -5], {
    clamp: true,
  });
  const phoneRxDesktop = useTransform(scrollYProgress, [0, 1], [0, 3], {
    clamp: true,
  });

  const phoneYMobile = useTransform(scrollYProgress, [0, 1], [0, -14], {
    clamp: true,
  });
  const phoneRxMobile = useTransform(scrollYProgress, [0, 1], [0, 2.5], {
    clamp: true,
  });

  return (
    /* Layer 1: static non-transformed scroll target */
    <section
      ref={heroRef}
      id="home"
      className="relative scroll-mt-24 overflow-x-clip border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-3.5 sm:px-6 sm:pb-10 sm:pt-4 lg:px-8 lg:pb-7 lg:pt-4">
        <motion.div
          variants={container}
          initial={shouldReduce ? false : "hidden"}
          animate="visible"
        >
          <motion.div
            variants={editorialRise}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-b border-ink pb-2.5 text-xs font-medium text-slate"
          >
            <p className="text-ink">
              {portfolioIdentity.fullName}
              <span className="mx-2 text-hairline">·</span>
              <span className="text-slate">{portfolioIdentity.location}</span>
            </p>
            <div className="flex items-center gap-2 text-ink">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
              </span>
              <CylinderTextRoll />
            </div>
          </motion.div>

          <div className="mt-4 grid grid-cols-1 gap-7 md:grid-cols-2 md:items-start lg:mt-5 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,0.72fr)_minmax(0,0.92fr)] lg:gap-x-7 xl:gap-x-10">
            <motion.h1
              variants={editorialRise}
              className="order-1 font-display text-[clamp(2.65rem,5.2vw,4.75rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.055em] text-ink md:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:border-b lg:border-hairline lg:pb-4"
              aria-label="Full-Stack Web and Mobile Developer"
            >
              <span className="block pb-[0.03em]">Full-Stack</span>
              <span className="flex flex-wrap items-baseline gap-x-[0.18em] pb-[0.03em]">
                <span>Web</span>
                <span className="text-stroke-ink">&amp;</span>
                <span>Mobile</span>
              </span>
              <span className="block pb-[0.03em]">Developer</span>
            </motion.h1>

            <motion.div
              variants={editorialRise}
              className="order-3 md:col-start-1 md:row-start-2 lg:col-start-1 lg:row-start-2 lg:pt-1"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                Tentang Saya
              </p>

              <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-slate sm:text-[15px]">
                {portfolioIdentity.shortBio}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="#proyek"
                  className="group/cta inline-flex min-h-[44px] items-center justify-center gap-2 border border-ink border-b-[3px] border-b-[#000000] bg-ink px-5 text-xs font-semibold uppercase tracking-wide text-canvas transition-transform duration-150 hover:bg-[#2A2A2A] active:translate-y-px"
                >
                  Lihat Proyek
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:translate-y-0.5"
                  >
                    ↘
                  </span>
                </Link>
                <Link
                  href="#kontak"
                  className="inline-flex min-h-[44px] items-center justify-center border border-ink border-b-[3px] border-b-ink/40 bg-transparent px-5 text-xs font-semibold uppercase tracking-wide text-ink transition-colors duration-150 hover:bg-ink hover:text-canvas active:translate-y-px"
                >
                  Kontak
                </Link>
              </div>

              <Telemetry className="mt-5" />
              <CoreStackStrip />

              <p className="mt-3 flex items-center gap-2 text-xs text-slate">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                Tersedia untuk kolaborasi dan magang
              </p>
            </motion.div>

            <motion.div
              variants={editorialRise}
              className="order-4 md:col-start-1 md:row-start-3 lg:col-start-2 lg:row-start-2 lg:pt-1"
            >
              <ProfilePortrait
                heroProgress={scrollYProgress}
                isDesktop={isDesktop}
              />
            </motion.div>

            <motion.div
              variants={editorialRise}
              className="order-2 flex flex-col items-center md:col-start-2 md:row-start-2 md:row-span-2 lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:items-end"
            >
              {/* Layer 2: scroll-linked counter-drift parallax */}
              <motion.div
                style={
                  shouldReduce
                    ? undefined
                    : isDesktop
                      ? {
                          transformPerspective: 1400,
                          y: phoneYDesktop,
                          rotateY: phoneRyDesktop,
                          rotateX: phoneRxDesktop,
                        }
                      : {
                          transformPerspective: 1400,
                          y: phoneYMobile,
                          rotateX: phoneRxMobile,
                          rotateY: 0,
                        }
                }
              >
                {/* Layer 3: desktop fine-pointer hover micro-tilt */}
                <div ref={phoneTiltRef} className="group/phone relative">
                  <span
                    aria-hidden
                    className="absolute -left-5 top-20 hidden h-24 w-12 border border-hairline lg:block"
                  />
                  <span
                    aria-hidden
                    className="absolute -right-3 bottom-24 hidden h-px w-10 bg-hairline lg:block"
                  />
                  <span
                    aria-hidden
                    className="absolute -right-3 bottom-[92px] hidden h-1.5 w-1.5 rotate-45 bg-terracotta lg:block"
                  />
                  <MobileStage
                    selectedAppId={selectedAppId}
                    onSelectApp={onSelectApp}
                    highlighted={phoneHighlighted}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
