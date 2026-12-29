"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { RICH_MOTION, useMediaQuery } from "@/lib/use-media-query";

/** Moves a block a little slower than the page, to set it on another plane. Distance in rem. */
export function Drift({ children, distance, className }: { children: ReactNode; distance: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useMediaQuery(RICH_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${distance}rem`, `${-distance}rem`]);

  return (
    <div ref={ref} className={className}>
      <m.div style={rich ? { y } : undefined}>{children}</m.div>
    </div>
  );
}
