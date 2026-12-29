"use client";

import { animate, inView, stagger } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { EASE } from "./motion-provider";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "header" | "section" | "figure";
  /** Animate direct children one after another instead of the wrapper. */
  each?: boolean;
  delay?: number;
}

/**
 * Progressive enhancement: markup ships visible. Only elements still below the fold
 * after hydration are hidden and then animated in, so nothing depends on JS to be read.
 */
export function Reveal({ children, className, as: Tag = "div", each = false, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const targets = (each ? [...element.children] : [element]) as HTMLElement[];
    const show = () =>
      targets.forEach((target) => {
        target.style.removeProperty("opacity");
        target.style.removeProperty("transform");
      });

    targets.forEach((target) => {
      target.style.opacity = "0";
      target.style.transform = "translateY(1.25rem)";
    });

    const stop = inView(
      element,
      () => {
        animate(
          targets,
          { opacity: 1, transform: "translateY(0rem)" },
          { duration: 0.65, ease: EASE, delay: each ? stagger(0.08, { startDelay: delay }) : delay },
        ).then(show);
      },
      { margin: "0px 0px -10% 0px" },
    );

    return () => {
      stop();
      show();
    };
  }, [each, delay]);

  // One ref type covers every allowed tag.
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
