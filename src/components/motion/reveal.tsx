"use client";

import { animate, inView, stagger, type DOMKeyframesDefinition } from "motion/react";
import { useEffect, useRef, type HTMLAttributes } from "react";
import { EASE } from "./motion-provider";

interface Variant {
  from: Record<string, string>;
  to: DOMKeyframesDefinition;
  duration: number;
}

/** The slash of the logo, used as the edge of every image reveal. */
const CLOSED = "polygon(0% 0%, 0% 0%, -20% 100%, 0% 100%)";
const OPEN = "polygon(0% 0%, 120% 0%, 100% 100%, 0% 100%)";

const VARIANTS = {
  /** Reading content: a short lift. */
  rise: { from: { opacity: "0", transform: "translateY(1.25rem)" }, to: { opacity: 1, transform: "translateY(0rem)" }, duration: 0.65 },
  /** Lists of names: they arrive along the direction of travel. */
  shift: { from: { opacity: "0", transform: "translateX(-3.5rem)" }, to: { opacity: 1, transform: "translateX(0rem)" }, duration: 0.85 },
  /** Photographs: uncovered by a slanted edge. */
  wipe: { from: { clipPath: CLOSED }, to: { clipPath: OPEN }, duration: 1.05 },
} satisfies Record<string, Variant>;

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "span" | "ul" | "ol" | "header" | "section" | "figure";
  variant?: keyof typeof VARIANTS;
  /** Animate direct children one after another instead of the wrapper. */
  each?: boolean;
  delay?: number;
  /** Media query that must match for the reveal to run at all. */
  when?: string;
}

/**
 * Progressive enhancement: markup ships visible. Only elements still below the fold
 * after hydration are hidden and then animated in, so nothing depends on JS to be read.
 */
export function Reveal({ as: Tag = "div", variant = "rise", each = false, delay = 0, when, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (when && !window.matchMedia(when).matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const { from, to, duration } = VARIANTS[variant];
    const targets = (each ? [...element.children] : [element]) as HTMLElement[];
    const clear = () => targets.forEach((target) => Object.keys(from).forEach((key) => target.style.removeProperty(key === "clipPath" ? "clip-path" : key)));
    targets.forEach((target) => Object.assign(target.style, from));

    const stop = inView(
      element,
      () => {
        animate(targets, to, { duration, ease: EASE, delay: each ? stagger(0.08, { startDelay: delay }) : delay }).then(clear);
      },
      { margin: "0px 0px -12% 0px" },
    );

    return () => {
      stop();
      clear();
    };
  }, [variant, each, delay, when]);

  // One ref type covers every allowed tag.
  return <Tag ref={ref as never} {...props} />;
}
