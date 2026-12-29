"use client";

import { LazyMotion, MotionConfig, MotionGlobalConfig, domAnimation } from "motion/react";
import { useEffect, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  // `reducedMotion` below only stops transforms. This stops the rest too, such as the clip-path of the bikes menu.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      MotionGlobalConfig.skipAnimations = media.matches;
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: EASE }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
