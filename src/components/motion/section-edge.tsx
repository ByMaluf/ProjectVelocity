"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { RICH_MOTION, useMediaQuery } from "@/lib/use-media-query";

/** Steepest tilt of the edge, in degrees. */
const TILT = 4.6;

/**
 * Leading edge of a section: a blade that tilts as it rises over the previous one and is level
 * by the time it reaches the top. The parent needs `relative isolate` and the same background.
 */
export function SectionEdge({ pivot, tone }: { pivot: "left" | "right"; tone: "black" | "graphite" }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useMediaQuery(RICH_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const rotate = useTransform(scrollYProgress, [0, 0.3, 1], [0, pivot === "left" ? -TILT : TILT, 0]);
  const draw = useTransform(scrollYProgress, [0.04, 0.55], [0, 1]);
  const lineOpacity = useTransform(scrollYProgress, [0.82, 1], [1, 0]);

  return (
    // As tall as the section: a scroll timeline cannot measure an element without height.
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {rich && (
        <m.div
          className={cn("absolute top-0 h-[10vw] w-[101%]", pivot === "left" ? "left-0" : "right-0", tone === "black" ? "bg-black" : "bg-graphite")}
          style={{ rotate, originX: pivot === "left" ? 0 : 1, originY: 0 }}
        >
          <m.div className="absolute inset-x-0 top-0 h-0.5 bg-lime" style={{ scaleX: draw, opacity: lineOpacity, originX: pivot === "left" ? 0 : 1 }} />
        </m.div>
      )}
    </div>
  );
}
