"use client";

import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

/** Words light up with scroll position. Fully lit on the server and with reduced motion. */
export function LitText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = children.split(" ");

  return (
    <span ref={ref} className="block">
      {words.map((word, index) => (
        <Word key={index} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]} enabled={enabled}>
          {index < words.length - 1 ? `${word} ` : word}
        </Word>
      ))}
    </span>
  );
}

function Word({ children, progress, range, enabled }: { children: string; progress: MotionValue<number>; range: [number, number]; enabled: boolean }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <m.span style={enabled ? { opacity } : undefined}>{children}</m.span>;
}
