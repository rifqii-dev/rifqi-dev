"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  projectsData,
  projectCategories,
  type ProjectCategoryFilter,
  type ProjectEntry,
} from "@/data/projects";
import { EDITORIAL_EASE, SCROLL_SMOOTH_SPRING } from "@/lib/motion";

interface ProjectsSectionProps {
  onOpenMobileApp: (appId: string) => void;
}

const FILTER_BG_TEXT: Record<ProjectCategoryFilter, string> = {
  Semua: "PROYEK \u2022 UNGGULAN \u2022 KARYA \u2022 2026",
  Web: "WEB APP \u2022 LARAVEL \u2022 MYSQL \u2022 2026",
  Mobile: "ANDROID \u2022 KOTLIN \u2022 COMPOSE \u2022 SONARA",
};

function ProjectCardContent({
  project,
  index,
  onOpenMobileApp,
  isActive = true,
}: {
  project: ProjectEntry;
  index: number;
  onOpenMobileApp: (appId: string) => void;
  isActive?: boolean;
}) {
  const orderLabel = String(index + 1).padStart(2, "0");
  const isMobileApp = Boolean(project.mobileAppId);
  const hasActions = Boolean(
    project.mobileAppId || project.downloadUrl || project.liveUrl
  );

  return (
    <div className="group relative flex h-full w-full flex-col justify-between overflow-hidden border border-ink bg-[#FAF9F6] p-5 text-ink shadow-[0_24px_56px_-24px_rgba(20,20,20,0.22)] transition-colors duration-200 hover:border-terracotta sm:p-8">
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-[3px] ${
          isMobileApp ? "bg-terracotta" : "bg-ink"
        }`}
      />

      <span
        aria-hidden
        className="pointer-events-none absolute right-4 top-3 select-none font-display text-[4.25rem] font-extrabold leading-none tracking-tighter text-ink/[0.05] sm:right-5 sm:top-4 sm:text-[6rem]"
      >
        {orderLabel}
      </span>

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 border border-hairline bg-white px-2.5 py-1 text-[11px] font-medium text-slate">
            {isMobileApp && (
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-terracotta"
              />
            )}
            {project.tag}
          </span>
        </div>

        <h3 className="mt-4 font-display text-[1.35rem] font-extrabold leading-[1.12] tracking-tight text-ink sm:mt-5 sm:text-[1.75rem]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-[14px] leading-relaxed text-slate sm:mt-3 sm:text-[15.5px]">
          {project.description}
        </p>

        <div className="mb-5 mt-5 flex flex-wrap gap-1.5 sm:mb-6 sm:mt-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="border border-hairline bg-white px-2.5 py-1 font-mono text-[11px] text-slate"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="relative mt-auto flex min-h-[48px] flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-3.5 sm:min-h-[50px] sm:pt-4">
          {hasActions ? (
            <>
              {project.mobileAppId && (
                <button
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onOpenMobileApp(project.mobileAppId as string)}
                  className="group/link inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-terracotta active:opacity-75"
                >
                  Buka di Layar HP
                  <span className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                    ↑
                  </span>
                </button>
              )}

              {project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isActive ? 0 : -1}
                  className="group/link inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate transition-colors hover:text-terracotta active:opacity-75"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={2.2} />
                  <span>Download APK</span>
                  <span className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                    ↗
                  </span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isActive ? 0 : -1}
                  className="group/link inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate transition-colors hover:text-ink active:opacity-75"
                >
                  Demo
                  <span className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                    ↗
                  </span>
                </a>
              )}
            </>
          ) : (
            <div className="flex w-full items-center justify-between gap-3 py-1 font-mono text-[11px] text-slate">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-terracotta"
                />
                Studi Kasus &amp; Praktik RPL
              </span>
              <span className="uppercase tracking-wider text-slate/65">
                {project.category}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getDeckWindow(index: number, count: number) {
  if (count <= 1 || index === 0) {
    return { enterStart: -1, enterEnd: -1, tilt: 0 };
  }
  const segment = 0.88 / (count - 1);
  const start = 0.08 + (index - 1) * segment;
  const end = Math.min(0.96, start + segment * 0.78);
  const tilt = index % 2 === 1 ? -2.4 : 2.4;
  return { enterStart: start, enterEnd: end, tilt };
}

function StackedDeckCard({
  project,
  index,
  count,
  progress,
  isActive,
  onOpenMobileApp,
}: {
  project: ProjectEntry;
  index: number;
  count: number;
  progress: MotionValue<number>;
  isActive: boolean;
  onOpenMobileApp: (appId: string) => void;
}) {
  const cfg = getDeckWindow(index, count);
  const nextCfg = getDeckWindow(index + 1, count);
  const isLast = index === count - 1;

  const enterY = useTransform(
    progress,
    index === 0 ? [0, 1] : [cfg.enterStart, cfg.enterEnd],
    index === 0 ? [0, 0] : [640, 0],
    { clamp: true }
  );
  const enterRz = useTransform(
    progress,
    index === 0 ? [0, 1] : [cfg.enterStart, cfg.enterEnd],
    index === 0 ? [0, 0] : [cfg.tilt, 0],
    { clamp: true }
  );
  const enterScale = useTransform(
    progress,
    index === 0 ? [0, 1] : [cfg.enterStart, cfg.enterEnd],
    index === 0 ? [1, 1] : [0.95, 1],
    { clamp: true }
  );

  const recedeScale = useTransform(
    progress,
    [isLast ? 1 : nextCfg.enterStart, 1],
    [1, isLast ? 1 : Math.max(0.88, 1 - (count - 1 - index) * 0.032)],
    { clamp: true }
  );
  const recedeY = useTransform(
    progress,
    [isLast ? 1 : nextCfg.enterStart, 1],
    [0, isLast ? 0 : -(count - 1 - index) * 16],
    { clamp: true }
  );

  const combinedY = useTransform(
    [enterY, recedeY],
    ([ey, ry]) => (ey as number) + (ry as number)
  );
  const combinedScale = useTransform(
    [enterScale, recedeScale],
    ([es, rs]) => (es as number) * (rs as number)
  );

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
      style={{
        zIndex: index + 1,
        y: combinedY,
        rotateZ: enterRz,
        scale: combinedScale,
        pointerEvents: isActive ? "auto" : "none",
      }}
      className="absolute inset-0"
    >
      <ProjectCardContent
        project={project}
        index={index}
        onOpenMobileApp={onOpenMobileApp}
        isActive={isActive}
      />
    </motion.article>
  );
}

function UnifiedPosterStage({
  items,
  activeFilter,
  onSelectFilter,
  onOpenMobileApp,
}: {
  items: ProjectEntry[];
  activeFilter: ProjectCategoryFilter;
  onSelectFilter: (cat: ProjectCategoryFilter) => void;
  onOpenMobileApp: (appId: string) => void;
}) {
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const count = items.length;

  useEffect(() => {
    setActiveIdx(0);
  }, [activeFilter]);

  const { scrollYProgress: rawProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(rawProgress, SCROLL_SMOOTH_SPRING);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      progress.jump(rawProgress.get());
    });
    return () => window.cancelAnimationFrame(id);
  }, [activeFilter, progress, rawProgress]);

  const bgTextX = useTransform(progress, [0, 1], ["8%", "-36%"], {
    clamp: true,
  });

  useMotionValueEvent(rawProgress, "change", (latest) => {
    if (count <= 1) {
      if (activeIdx !== 0) setActiveIdx(0);
      return;
    }
    let next = 0;
    for (let i = 1; i < count; i++) {
      const win = getDeckWindow(i, count);
      const switchPoint =
        win.enterStart + (win.enterEnd - win.enterStart) * 0.8;
      if (latest >= switchPoint) next = i;
    }
    if (next !== activeIdx) setActiveIdx(next);
  });

  const scrollToCard = (targetIdx: number) => {
    const el = deckRef.current;
    if (!el || count <= 1) return;
    const win = getDeckWindow(targetIdx, count);
    const stop = targetIdx === 0 ? 0.02 : Math.min(0.98, win.enterEnd + 0.02);
    const maxOffset = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetTop =
      el.getBoundingClientRect().top + window.scrollY + stop * maxOffset;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  // Dynamic scroll height: 4 cards = 320vh, 3 cards = 250vh, 1 card = clean 100dvh showcase
  const heightClass =
    count >= 4
      ? "h-[280vh] sm:h-[320vh]"
      : count === 3
        ? "h-[225vh] sm:h-[255vh]"
        : count === 2
          ? "h-[165vh] sm:h-[185vh]"
          : "h-[calc(100dvh-58px)] min-h-[600px]";

  return (
    <div ref={deckRef} className={`relative ${heightClass}`}>
      <div className="sticky top-[60px] flex h-[calc(100dvh-60px)] min-h-[580px] flex-col justify-between pb-6 pt-7 sm:py-8">
        {/* Top unified sticky header + stepper + filter tabs */}
        <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-px w-full bg-ink" />
          <div className="mt-4 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                Karya Pilihan
              </p>
              <h2 className="mt-1 font-display text-[clamp(1.75rem,3.8vw,3rem)] font-extrabold leading-[0.95] tracking-tight text-ink">
                Proyek <span className="text-stroke-ink">Unggulan</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
              {count > 1 && (
                <div className="hidden items-center gap-1.5 sm:flex">
                  {items.map((project, index) => {
                    const current = index === activeIdx;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => scrollToCard(index)}
                        aria-label={`Lihat proyek ${index + 1}: ${project.title}`}
                        aria-current={current ? "step" : undefined}
                        className={`inline-flex h-9 items-center border px-2.5 font-mono text-[11px] font-semibold transition-colors duration-150 ${
                          current
                            ? "border-terracotta bg-terracotta text-white"
                            : "border-hairline bg-canvas text-slate hover:border-ink hover:text-ink"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>
              )}

              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="flex items-center gap-1.5"
              >
                {projectCategories.map((category) => {
                  const isSelected = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => onSelectFilter(category)}
                      className={`inline-flex min-h-[38px] items-center justify-center border px-3 text-xs font-semibold transition-colors duration-150 sm:px-3.5 ${
                        isSelected
                          ? "border-ink bg-ink text-canvas"
                          : "border-hairline bg-canvas text-slate hover:border-ink hover:text-ink"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated clipped poster stage (ALWAYS same luxury aesthetic across Semua/Web/Mobile!) */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              style={{ x: bgTextX }}
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(5rem,18vw,15rem)] font-extrabold uppercase leading-none tracking-[-0.06em] text-ink/[0.055]"
            >
              {FILTER_BG_TEXT[activeFilter]}
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 h-[372px] w-full max-w-[440px] sm:h-[405px] sm:max-w-[540px]">
            {items.map((project, index) => (
              <StackedDeckCard
                key={`${activeFilter}-${project.id}`}
                project={project}
                index={index}
                count={count}
                progress={progress}
                isActive={index === activeIdx}
                onOpenMobileApp={onOpenMobileApp}
              />
            ))}
          </div>
        </div>

        {/* Bottom mobile indicator dots safely below clipped stage */}
        <div className="relative z-30 flex min-h-[18px] items-center justify-center gap-2 px-4">
          {count > 1 ? (
            <>
              <div className="flex items-center gap-2 sm:hidden">
                {items.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToCard(index)}
                    aria-label={`Lihat proyek ${index + 1}: ${project.title}`}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      index === activeIdx
                        ? "w-7 bg-terracotta"
                        : "w-2.5 bg-hairline"
                    }`}
                  />
                ))}
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-slate/70 sm:inline">
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")} &bull; Scroll untuk kartu
                berikutnya
              </span>
            </>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
              Flagship Mobile Showcase
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection({
  onOpenMobileApp,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategoryFilter>("Semua");
  const shouldReduce = useReducedMotion();

  const filteredProjects =
    activeFilter === "Semua"
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  const handleFilterChange = (category: ProjectCategoryFilter) => {
    setActiveFilter(category);
    const section = document.getElementById("proyek");
    if (section) {
      const rect = section.getBoundingClientRect();
      // Snap cleanly below sticky navbar so the switched deck always opens at card 01
      if (rect.top < 0) {
        const targetTop = Math.max(0, rect.top + window.scrollY - 60);
        window.scrollTo({
          top: targetTop,
          behavior: "instant" as ScrollBehavior,
        });
      }
    }
  };

  return (
    <section id="proyek" className="scroll-mt-24 overflow-x-clip">
      {!shouldReduce ? (
        <UnifiedPosterStage
          items={filteredProjects}
          activeFilter={activeFilter}
          onSelectFilter={handleFilterChange}
          onOpenMobileApp={onOpenMobileApp}
        />
      ) : (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="h-px w-full bg-ink" />
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                Karya Pilihan
              </p>
              <h2 className="mt-1 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[0.95] tracking-tight text-ink">
                Proyek <span className="text-stroke-ink">Unggulan</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori proyek"
              className="flex items-center gap-1.5"
            >
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category}
                  onClick={() => handleFilterChange(category)}
                  className={`inline-flex min-h-[40px] items-center justify-center border px-4 text-xs font-semibold ${
                    activeFilter === category
                      ? "border-ink bg-ink text-canvas"
                      : "border-hairline bg-canvas text-slate"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <ProjectCardContent
                key={`${activeFilter}-${project.id}`}
                project={project}
                index={index}
                onOpenMobileApp={onOpenMobileApp}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
