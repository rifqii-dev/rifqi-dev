"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { portfolioIdentity } from "@/data/skills";
import { useIsDesktop } from "@/lib/motion";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const shouldReduce = useReducedMotion();
  const isDesktop = useIsDesktop(768);
  const leftRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: leftProgress } = useScroll({
    target: leftRef,
    offset: ["start 0.96", "start 0.68"],
  });
  const leftY = useTransform(leftProgress, [0, 1], [14, 0], { clamp: true });
  const leftOpacity = useTransform(leftProgress, [0, 1], [0.9, 1], {
    clamp: true,
  });

  // Outer static ref spans start 0.96 -> start 0.62 (0.34).
  // Mobile finishes early at 0.76 (= start 0.70).
  const { scrollYProgress: cardProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.96", "start 0.62"],
  });

  const desktopCardRx = useTransform(cardProgress, [0, 1], [6, 0], {
    clamp: true,
  });
  const desktopCardY = useTransform(cardProgress, [0, 1], [26, 0], {
    clamp: true,
  });
  const desktopCardScale = useTransform(cardProgress, [0, 1], [0.97, 1], {
    clamp: true,
  });
  const desktopCardOpacity = useTransform(cardProgress, [0, 1], [0.9, 1], {
    clamp: true,
  });

  const mobileCardRx = useTransform(cardProgress, [0, 0.76], [3.5, 0], {
    clamp: true,
  });
  const mobileCardY = useTransform(cardProgress, [0, 0.76], [18, 0], {
    clamp: true,
  });
  const mobileCardScale = useTransform(cardProgress, [0, 0.76], [0.98, 1], {
    clamp: true,
  });
  const mobileCardOpacity = useTransform(cardProgress, [0, 0.76], [0.92, 1], {
    clamp: true,
  });

  const dividerScaleX = useTransform(cardProgress, [0.1, 0.9], [0, 1], {
    clamp: true,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioIdentity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const gmailWebComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioIdentity.email}`;

  const handleEmailLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      typeof navigator !== "undefined" &&
      /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent)
    ) {
      event.preventDefault();
      window.location.href = `mailto:${portfolioIdentity.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="kontak"
      className="relative z-10 scroll-mt-24 overflow-x-clip bg-[#0F0F0F] pb-12 pt-16 text-canvas sm:pb-14 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div aria-hidden className="h-px w-full bg-white/30" />
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs font-medium text-white/65">
          <p className="text-white">Kontak</p>
          <p>{portfolioIdentity.location}</p>
        </div>

        <div className="mt-9 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          {/* Layer 1: static outer scroll ref for left column */}
          <div ref={leftRef}>
            <motion.div
              style={
                shouldReduce ? undefined : { y: leftY, opacity: leftOpacity }
              }
            >
              <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.5rem)] font-extrabold leading-[0.86] tracking-[-0.055em] text-canvas">
                <span className="block pb-[0.04em]">Mari</span>
                <span
                  className="block pb-[0.04em] text-transparent"
                  style={{ WebkitTextStroke: "1.4px rgba(244,243,239,0.72)" }}
                >
                  berkarya.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/75 sm:text-base">
                Punya ide website, aplikasi Android, atau sekadar ingin
                berdiskusi soal produk? Kirim pesan dan mari mulai dari hal
                kecil.
              </p>

              <a
                href={gmailWebComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleEmailLinkClick}
                className="group relative mt-7 inline-flex min-h-[44px] max-w-full items-center gap-3 border-b border-white/30 pb-2 font-display text-base font-bold tracking-tight text-canvas transition-colors hover:text-terracotta sm:text-lg"
              >
                <span className="truncate">{portfolioIdentity.email}</span>
                <span
                  aria-hidden
                  className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
                <span
                  aria-hidden
                  className="absolute -bottom-px left-0 h-[1.5px] w-full origin-left scale-x-0 bg-terracotta transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>

              <div className="mt-7 flex flex-wrap gap-2 text-[11px] sm:items-center sm:gap-x-5 sm:gap-y-2 sm:text-xs sm:text-white/60">
                <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/80 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-xs sm:text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                  Tersedia untuk proyek Web &amp; Android
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/80 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-xs sm:text-white/60">
                  {portfolioIdentity.school}
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/80 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-xs sm:text-white/60">
                  {portfolioIdentity.major}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Layer 1: static outer scroll ref for contact card */}
          <div ref={cardRef} className="w-full">
            <motion.div
              style={
                shouldReduce
                  ? undefined
                  : isDesktop
                    ? {
                        transformPerspective: 1400,
                        transformOrigin: "center bottom",
                        rotateX: desktopCardRx,
                        y: desktopCardY,
                        scale: desktopCardScale,
                        opacity: desktopCardOpacity,
                      }
                    : {
                        transformPerspective: 1400,
                        transformOrigin: "center bottom",
                        rotateX: mobileCardRx,
                        y: mobileCardY,
                        scale: mobileCardScale,
                        opacity: mobileCardOpacity,
                      }
              }
              className="w-full bg-white text-ink"
            >
              <div className="flex items-center justify-between border-b border-[#E5E4E0] px-5 py-3 text-xs font-medium text-slate">
                <span>Hubungi Langsung</span>
                <span>Siap Berdiskusi</span>
              </div>

              <div className="px-5">
                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate">Email</p>
                    <a
                      href={gmailWebComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleEmailLinkClick}
                      className="mt-0.5 flex min-h-[44px] items-center truncate text-sm font-bold text-ink transition-colors hover:text-terracotta"
                    >
                      {portfolioIdentity.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex min-h-[44px] shrink-0 items-center border border-b-[3px] px-3.5 text-xs font-semibold transition-colors duration-150 active:translate-y-px ${
                      copied
                        ? "border-terracotta border-b-terracotta bg-terracotta/10 text-terracotta"
                        : "border-hairline border-b-ink/40 text-ink hover:border-ink"
                    }`}
                  >
                    {copied ? "Tersalin!" : "Salin"}
                  </button>
                </div>

                <div className="relative">
                  <motion.span
                    aria-hidden
                    style={
                      shouldReduce
                        ? undefined
                        : {
                            scaleX: dividerScaleX,
                            transformOrigin: "left center",
                          }
                    }
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E5E4E0]"
                  />
                  <a
                    href={portfolioIdentity.githubUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="group flex min-h-[56px] items-center justify-between gap-3 py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate">
                        GitHub
                      </p>
                      <p className="mt-1 truncate text-sm font-bold text-ink transition-colors group-hover:text-terracotta">
                        {portfolioIdentity.githubLabel}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </div>

                <div className="relative">
                  <motion.span
                    aria-hidden
                    style={
                      shouldReduce
                        ? undefined
                        : {
                            scaleX: dividerScaleX,
                            transformOrigin: "left center",
                          }
                    }
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E5E4E0]"
                  />
                  <a
                    href={portfolioIdentity.instagramUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="group flex min-h-[56px] items-center justify-between gap-3 py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate">
                        Instagram
                      </p>
                      <p className="mt-1 truncate text-sm font-bold text-ink transition-colors group-hover:text-terracotta">
                        {portfolioIdentity.instagramLabel}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </div>

                <div className="relative">
                  <motion.span
                    aria-hidden
                    style={
                      shouldReduce
                        ? undefined
                        : {
                            scaleX: dividerScaleX,
                            transformOrigin: "left center",
                          }
                    }
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E5E4E0]"
                  />
                  <a
                    href={portfolioIdentity.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleEmailLinkClick}
                    className="group flex min-h-[56px] items-center justify-between gap-3 py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate">Gmail</p>
                      <p className="mt-1 text-sm font-bold text-ink transition-colors group-hover:text-terracotta">
                        {portfolioIdentity.gmailLabel}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-sm font-medium tracking-tight text-canvas">
              {portfolioIdentity.monogram}
            </span>
            <span className="text-xs text-white/50">
              © 2026 {portfolioIdentity.fullName}
            </span>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-[44px] items-center justify-start gap-2 text-xs font-medium text-white/60 transition-colors hover:text-white active:opacity-75 sm:justify-end"
          >
            Kembali ke atas
            <span
              aria-hidden
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
