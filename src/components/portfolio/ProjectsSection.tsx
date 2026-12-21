"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  projectsData,
  projectCategories,
  type ProjectCategoryFilter,
  type ProjectEntry,
} from "@/data/projects";
import { useIsDesktop, useSubtleTilt } from "@/lib/motion";

interface ProjectsSectionProps {
  onOpenMobileApp: (appId: string) => void;
}

function ProjectCard({
  project,
  index,
  onOpenMobileApp,
  isDesktop,
}: {
  project: ProjectEntry;
  index: number;
  onOpenMobileApp: (appId: string) => void;
  isDesktop: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useSubtleTilt<HTMLDivElement>(2.5, 1400);
  const isLeftColumn = index % 2 === 0;

  // Outer static ref tracks start 0.96 -> start 0.60 (span 0.36).
  // Mobile finishes early at 0.78 (= start 0.68) so cards lock flat sooner.
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.96", "start 0.60"],
  });

  const desktopRotateX = useTransform(scrollYProgress, [0, 1], [8, 0], {
    clamp: true,
  });
  const desktopRotateY = useTransform(
    scrollYProgress,
    [0, 1],
    [isLeftColumn ? 2.5 : -2.5, 0],
    { clamp: true }
  );
  const desktopY = useTransform(scrollYProgress, [0, 1], [28, 0], {
    clamp: true,
  });
  const desktopScale = useTransform(scrollYProgress, [0, 1], [0.97, 1], {
    clamp: true,
  });
  const desktopOpacity = useTransform(scrollYProgress, [0, 1], [0.85, 1], {
    clamp: true,
  });

  const mobileRotateX = useTransform(scrollYProgress, [0, 0.78], [5, 0], {
    clamp: true,
  });
  const mobileY = useTransform(scrollYProgress, [0, 0.78], [20, 0], {
    clamp: true,
  });
  const mobileScale = useTransform(scrollYProgress, [0, 0.78], [0.98, 1], {
    clamp: true,
  });
  const mobileOpacity = useTransform(scrollYProgress, [0, 0.78], [0.88, 1], {
    clamp: true,
  });

  return (
    /* Layer 1: static non-transformed scroll target */
    <div ref={cardRef} className="h-full">
      {/* Layer 2: scroll-linked 3D deck settle locked flat in reading zone */}
      <motion.article
        style={
          shouldReduce
            ? undefined
            : isDesktop
              ? {
                  transformPerspective: 1400,
                  transformOrigin: "center bottom",
                  rotateX: desktopRotateX,
                  rotateY: desktopRotateY,
                  y: desktopY,
                  scale: desktopScale,
                  opacity: desktopOpacity,
                }
              : {
                  transformPerspective: 1400,
                  transformOrigin: "center bottom",
                  rotateX: mobileRotateX,
                  rotateY: 0,
                  y: mobileY,
                  scale: mobileScale,
                  opacity: mobileOpacity,
                }
        }
        className="h-full"
      >
        {/* Layer 3: isolated desktop fine-pointer hover micro-tilt */}
        <div
          ref={tiltRef}
          className="group relative flex h-full flex-col border border-hairline bg-surface p-5 transition-colors duration-200 hover:border-ink active:border-ink/60 sm:p-6"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-terracotta transition-transform duration-200 group-hover:scale-y-100" />
            <span className="absolute right-0 top-0 h-2 w-2 border-r-2 border-t-2 border-terracotta opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          </div>

          <div className="relative flex flex-1 flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex border border-hairline px-2.5 py-1 text-[11px] font-medium text-slate transition-colors duration-200 group-hover:border-ink group-hover:text-ink">
                {project.tag}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-ink">
              {project.title}
            </h3>

            <p className="mt-2.5 max-w-[52ch] text-[14px] leading-relaxed text-slate sm:text-[15px]">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-hairline px-2 py-0.5 font-mono text-[11px] text-slate transition-colors duration-200 group-hover:border-ink/25"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.mobileAppId || project.downloadUrl || project.liveUrl) && (
              <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-hairline pt-4">
                {project.mobileAppId && (
                  <button
                    type="button"
                    onClick={() => onOpenMobileApp(project.mobileAppId as string)}
                    className="group/link inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-terracotta active:opacity-75"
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
                    className="group/link inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate transition-colors hover:text-terracotta active:opacity-75"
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
                    className="group/link inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-slate transition-colors hover:text-ink active:opacity-75"
                  >
                    Demo
                    <span className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection({
  onOpenMobileApp,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategoryFilter>("Semua");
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
  const headerOpacity = useTransform(headerProgress, [0, 1], [0.9, 1], {
    clamp: true,
  });

  const filteredProjects =
    activeFilter === "Semua"
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  // Recalculate scroll-linked progress immediately after filter changes layout.
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activeFilter]);

  const handleSelectFilter = (category: ProjectCategoryFilter) => {
    if (category === activeFilter) return;
    setActiveFilter(category);
  };

  return (
    <section
      id="proyek"
      className="scroll-mt-24 overflow-x-clip py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div aria-hidden className="h-px w-full bg-ink" />
        <div ref={headerRef}>
          <motion.div
            style={
              shouldReduce ? undefined : { y: headerY, opacity: headerOpacity }
            }
            className="grid gap-6 pt-5 lg:grid-cols-[1fr_auto] lg:items-end"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                Karya Pilihan
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink">
                Proyek <span className="text-stroke-ink">Unggulan</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="flex flex-wrap items-center gap-2"
              >
                {projectCategories.map((category) => {
                  const isSelected = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectFilter(category)}
                      className={`relative inline-flex min-h-[44px] items-center justify-center border px-4 text-xs font-semibold transition-colors duration-150 ${
                        isSelected
                          ? "border-ink bg-ink text-canvas"
                          : "border-hairline bg-transparent text-slate hover:border-ink hover:text-ink"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={`${activeFilter}-${project.id}`}
              project={project}
              index={index}
              onOpenMobileApp={onOpenMobileApp}
              isDesktop={isDesktop}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
