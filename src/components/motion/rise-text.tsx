"use client";

import { animate, inView, stagger } from "motion/react";
import { Fragment, useEffect, useRef } from "react";
import { EASE } from "./motion-provider";

const HIDDEN = "translateY(112%)";

/** Headline whose words rise out of the baseline. Same rule as Reveal: only when below the fold. */
export function RiseText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const words = [...element.querySelectorAll<HTMLElement>("[data-word]")];
    const clear = () => words.forEach((word) => word.style.removeProperty("transform"));
    words.forEach((word) => (word.style.transform = HIDDEN));

    const stop = inView(
      element,
      () => {
        animate(words, { transform: "translateY(0%)" }, { duration: 0.9, ease: EASE, delay: stagger(0.055) }).then(clear);
      },
      { margin: "0px 0px -10% 0px" },
    );
    return () => {
      stop();
      clear();
    };
  }, []);

  return (
    <span ref={ref}>
      {children.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          {/* The mask is taller than the line, so tight leading never cuts a letter. */}
          <span className="-my-[0.14em] inline-block overflow-y-clip py-[0.14em] align-top">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
