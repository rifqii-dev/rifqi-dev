"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { marqueeText } from "@/data/skills";
import { SCROLL_SMOOTH_SPRING, useIsDesktop } from "@/lib/motion";

export default function MarqueeTicker() {
  const content = `${marqueeText}${marqueeText}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isDesktop = useIsDesktop(768);

  const { scrollYProgress: rawProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scrollYProgress = useSpring(rawProgress, SCROLL_SMOOTH_SPRING);

  const xDesktop = useTransform(scrollYProgress, [0, 1], [60, -180], {
    clamp: true,
  });
  const xMobile = useTransform(scrollYProgress, [0, 1], [24, -90], {
    clamp: true,
  });
  const rxDesktop = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -14], {
    clamp: true,
  });
  const rxMobile = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -8], {
    clamp: true,
  });

  return (
    <div ref={containerRef} className="overflow-hidden">
      <motion.div
        style={
          shouldReduce
            ? undefined
            : isDesktop
              ? {
                  transformPerspective: 950,
                  rotateX: rxDesktop,
                }
              : {
                  transformPerspective: 950,
                  rotateX: rxMobile,
                }
        }
        className="marquee-container w-full overflow-hidden border-y border-ink bg-ink py-3 text-canvas"
      >
        <motion.div
          style={
            shouldReduce ? undefined : { x: isDesktop ? xDesktop : xMobile }
          }
        >
          <div className="marquee-track flex w-max animate-marquee">
            {[0, 1].map((loop) => (
              <span
                key={loop}
                aria-hidden={loop === 1}
                className="shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                {content}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
