"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media-query";
import styles from "./lit-text.module.css";

/**
 * A slanted light crosses the words with the scroll, as it does the bike in the hero.
 * Plain solid text on the server and with reduced motion.
 */
export function LitText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.55"] });
  const backgroundPosition = useTransform(scrollYProgress, [0, 1], ["100% 0%", "0% 0%"]);

  return (
    <m.span ref={ref} className={cn(styles.text, enabled && styles.lit)} style={enabled ? { backgroundPosition } : undefined}>
      {children}
    </m.span>
  );
}
