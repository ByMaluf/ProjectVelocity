"use client";

import { m, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const SPRING = { stiffness: 220, damping: 18, mass: 0.4 };
/** Share of the pointer's distance from the center that the control follows. */
const PULL = 0.16;

/** Leans a main call to action toward a mouse. Touch, keyboard and reduced motion are unaffected. */
export function Magnetic({ children }: { children: ReactNode }) {
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const follow = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - left - width / 2) * PULL);
    y.set((event.clientY - top - height / 2) * PULL);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span className="inline-block" onPointerMove={follow} onPointerLeave={release}>
      <m.span className="inline-block" style={{ x, y }}>
        {children}
      </m.span>
    </span>
  );
}
