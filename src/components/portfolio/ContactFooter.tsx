"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { portfolioIdentity } from "@/data/skills";
import { SCROLL_SMOOTH_SPRING, useIsDesktop } from "@/lib/motion";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const shouldReduce = useReducedMotion();
  const isDesktop = useIsDesktop(768);
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: rawFooterProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const footerProgress = useSpring(rawFooterProgress, SCROLL_SMOOTH_SPRING);

  // Dual opposing monumental background typography tracks
  const topTrackX = useTransform(footerProgress, [0, 1], ["16%", "-24%"], {
    clamp: true,
  });
  const bottomTrackX = useTransform(footerProgress, [0, 1], ["-18%", "16%"], {
    clamp: true,
  });

  const { scrollYProgress: rawContentProgress } = useScroll({
    target: contentRef,
    offset: ["start 0.96", "start 0.62"],
  });
  const contentProgress = useSpring(rawContentProgress, SCROLL_SMOOTH_SPRING);

  const ruleScaleX = useTransform(contentProgress, [0, 0.65], [0, 1], {
    clamp: true,
  });

  // Masked 3D baseline rise on headline lines (settles cleanly before mid-screen)
  const mariY = useTransform(contentProgress, [0.02, 0.55], ["105%", "0%"], {
    clamp: true,
  });
  const berkaryaY = useTransform(contentProgress, [0.1, 0.68], ["105%", "0%"], {
    clamp: true,
  });
  const leftCopyY = useTransform(contentProgress, [0.16, 0.78], [26, 0], {
    clamp: true,
  });
  const leftCopyOpacity = useTransform(contentProgress, [0.16, 0.72], [0, 1], {
    clamp: true,
  });

  // Elevated sculpted white contact card lift + studio glint sweep
  const desktopCardRx = useTransform(contentProgress, [0.08, 0.96], [22, 0], {
    clamp: true,
  });
  const desktopCardY = useTransform(contentProgress, [0.08, 0.96], [72, 0], {
    clamp: true,
  });
  const desktopCardScale = useTransform(
    contentProgress,
    [0.08, 0.96],
    [0.92, 1],
    { clamp: true }
  );

  const mobileCardY = useTransform(contentProgress, [0.08, 0.88], [40, 0], {
    clamp: true,
  });
  const mobileCardScale = useTransform(
    contentProgress,
    [0.08, 0.88],
    [0.95, 1],
    { clamp: true }
  );

  const sheenX = useTransform(contentProgress, [0.2, 0.98], ["-130%", "140%"], {
    clamp: true,
  });
  const sheenOpacity = useTransform(
    contentProgress,
    [0.2, 0.56, 0.96],
    [0, 0.45, 0],
    { clamp: true }
  );
  const dividerScaleX = useTransform(contentProgress, [0.24, 0.96], [0, 1], {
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
      ref={footerRef}
      id="kontak"
      className="relative z-10 scroll-mt-24 overflow-x-clip bg-[#0F0F0F] pb-12 pt-16 text-canvas sm:pb-14 sm:pt-24"
    >
      {/* Dual opposing monumental kinetic tracks */}
      <motion.div
        aria-hidden
        style={shouldReduce ? undefined : { x: topTrackX }}
        className="pointer-events-none absolute inset-x-0 top-[26%] select-none whitespace-nowrap font-display text-[clamp(5.5rem,17vw,15rem)] font-extrabold uppercase leading-none tracking-[-0.06em] text-white/[0.045]"
      >
        KONTAK &bull; BERKARYA &bull; 2026
      </motion.div>
      <motion.div
        aria-hidden
        style={
          shouldReduce
            ? { WebkitTextStroke: "1px rgba(244,243,239,0.06)" }
            : {
                x: bottomTrackX,
                WebkitTextStroke: "1px rgba(244,243,239,0.07)",
              }
        }
        className="pointer-events-none absolute inset-x-0 bottom-[10%] select-none whitespace-nowrap font-display text-[clamp(4.5rem,13vw,11rem)] font-extrabold uppercase leading-none tracking-[-0.05em] text-transparent"
      >
        JAKARTA &bull; INDONESIA &bull; RIFQI.DEV
      </motion.div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          aria-hidden
          style={
            shouldReduce
              ? undefined
              : { scaleX: ruleScaleX, transformOrigin: "left center" }
          }
          className="h-px w-full bg-white/30"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs font-medium text-white/65">
          <p className="text-white">Kontak</p>
          <p>{portfolioIdentity.location}</p>
        </div>

        <div className="mt-9 grid gap-10 lg:mt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-canvas">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  style={shouldReduce ? undefined : { y: mariY }}
                  className="block"
                >
                  Mari
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.18em]">
                <motion.span
                  style={
                    shouldReduce
                      ? { WebkitTextStroke: "1.4px rgba(244,243,239,0.72)" }
                      : {
                          y: berkaryaY,
                          WebkitTextStroke: "1.4px rgba(244,243,239,0.72)",
                        }
                  }
                  className="block text-transparent"
                >
                  berkarya.
                </motion.span>
              </span>
            </h2>

            <motion.div
              style={
                shouldReduce
                  ? undefined
                  : { y: leftCopyY, opacity: leftCopyOpacity }
              }
            >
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

          <motion.div
            style={
              shouldReduce
                ? undefined
                : isDesktop
                  ? {
                      transformPerspective: 1100,
                      transformOrigin: "center bottom",
                      rotateX: desktopCardRx,
                      y: desktopCardY,
                      scale: desktopCardScale,
                    }
                  : {
                      y: mobileCardY,
                      scale: mobileCardScale,
                    }
            }
            className="relative w-full overflow-hidden bg-white text-ink shadow-[0_28px_64px_-24px_rgba(0,0,0,0.7)]"
          >
            {!shouldReduce && (
              <motion.span
                aria-hidden
                style={{ x: sheenX, opacity: sheenOpacity }}
                className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.85)_48%,rgba(217,72,30,0.09)_56%,transparent_72%)]"
              />
            )}

            <div className="relative z-20 flex items-center justify-between border-b border-[#E5E4E0] px-5 py-3 text-xs font-medium text-slate">
              <span>Hubungi Langsung</span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-terracotta"
                />
                Siap Berdiskusi
              </span>
            </div>

            <div className="relative z-20 px-5">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate">Email</p>
                  <a
                    href={gmailWebComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleEmailLinkClick}
                    className="mt-1 flex min-h-[36px] items-center truncate text-sm font-bold text-ink transition-colors hover:text-terracotta"
                  >
                    {portfolioIdentity.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex min-h-[42px] shrink-0 items-center border border-b-[3px] px-4 text-xs font-semibold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-px ${
                    copied
                      ? "border-terracotta border-b-terracotta bg-terracotta/10 text-terracotta"
                      : "border-hairline border-b-ink/40 text-ink hover:border-ink"
                  }`}
                >
                  {copied ? "Tersalin!" : "Salin"}
                </button>
              </div>

              {[
                {
                  label: "GitHub",
                  value: portfolioIdentity.githubLabel,
                  href: portfolioIdentity.githubUrl,
                  isEmail: false,
                },
                {
                  label: "Instagram",
                  value: portfolioIdentity.instagramLabel,
                  href: portfolioIdentity.instagramUrl,
                  isEmail: false,
                },
                {
                  label: "Gmail",
                  value: portfolioIdentity.gmailLabel,
                  href: portfolioIdentity.gmailComposeUrl,
                  isEmail: true,
                },
              ].map((row) => (
                <div key={row.label} className="relative">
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
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={row.isEmail ? handleEmailLinkClick : undefined}
                    className="group relative flex min-h-[58px] items-center justify-between gap-3 py-4 transition-all duration-200 hover:pl-2"
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -left-5 inset-y-2 w-[3px] origin-top scale-y-0 bg-terracotta transition-transform duration-200 group-hover:scale-y-100"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate">
                        {row.label}
                      </p>
                      <p className="mt-1 truncate text-sm font-bold text-ink transition-colors group-hover:text-terracotta">
                        {row.value}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-ink/55 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta">
                      ↗
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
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
