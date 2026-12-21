"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { marqueeText } from "@/data/skills";
import { useIsDesktop } from "@/lib/motion";

export default function MarqueeTicker() {
  const content = `${marqueeText}${marqueeText}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isDesktop = useIsDesktop(768);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xDesktop = useTransform(scrollYProgress, [0, 1], [0, -44], {
    clamp: true,
  });
  const xMobile = useTransform(scrollYProgress, [0, 1], [0, -24], {
    clamp: true,
  });

  return (
    <div ref={containerRef} className="overflow-x-clip">
      <div className="marquee-container -ml-[4%] w-[108%] overflow-hidden border-y border-ink bg-ink py-2.5 text-canvas">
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
      </div>
    </div>
  );
}
