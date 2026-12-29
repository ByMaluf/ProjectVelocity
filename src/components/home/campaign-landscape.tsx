"use client";

import { m, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import type { AssetImage } from "@/lib/assets";
import { RICH_MOTION, useMediaQuery } from "@/lib/use-media-query";

const LINES = ["Beyond", "the road."];

/**
 * Full-bleed landscape. It enters in the slanted frame the engineering story ended with, and the
 * frame opens to the edges while the light goes from studio to daylight. Then it drifts slower
 * than the page.
 */
export function CampaignLandscape({ image, titleId }: { image: AssetImage; titleId: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useMediaQuery(RICH_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const clipPath = useTransform(
    scrollYProgress,
    [0.06, 0.46],
    ["polygon(47% 0%, 100% 0%, 100% 100%, 33% 100%)", "polygon(0% 0%, 100% 0%, 100% 100%, -14% 100%)"],
  );
  const edgeX = useTransform(scrollYProgress, [0.06, 0.46], ["33%", "-14%"]);
  const night = useTransform(scrollYProgress, [0.06, 0.42], [0.82, 0]);
  const titleY = useTransform(scrollYProgress, [0.2, 0.8], ["22%", "-22%"]);
  const firstX = useTransform(scrollYProgress, [0.12, 0.5], ["9%", "0%"]);
  const secondX = useTransform(scrollYProgress, [0.12, 0.5], ["24%", "0%"]);

  return (
    <div ref={ref} className="relative flex flex-col lg:block lg:h-[max(46rem,56vw)] lg:max-h-[115svh]">
      <div className="relative order-2 lg:absolute lg:inset-0 lg:overflow-hidden lg:bg-graphite">
        <m.div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto" style={rich ? { clipPath } : undefined}>
          <m.div className="absolute inset-0 lg:-inset-y-[6%]" style={rich ? { y } : undefined}>
            <Image src={image.src} alt={image.alt} fill quality={82} placeholder="blur" sizes="(min-width: 64rem) 110vw, 150vw" className="object-cover object-[96%_50%] lg:object-[100%_40%]" />
          </m.div>
          {rich && <m.div aria-hidden className="absolute inset-0 bg-graphite" style={{ opacity: night }} />}
          <div className="absolute inset-0 hidden bg-linear-to-r from-black/70 to-transparent to-55% lg:block" />
        </m.div>
        {rich && (
          <m.div aria-hidden className="absolute inset-0" style={{ x: edgeX }}>
            {/* From (14%, top) to (0%, bottom): the same slope as the clip above. */}
            <svg className="h-full w-[14%] overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M100 0 L0 100" fill="none" stroke="var(--color-lime)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
          </m.div>
        )}
        <div className="absolute -inset-px bg-linear-to-t from-black from-2% to-transparent to-32%" />
      </div>
      <m.div className="order-1 px-(--gutter) pt-(--section) pb-8 lg:absolute lg:top-[14%] lg:left-0 lg:p-0 lg:pl-(--gutter)" style={rich ? { y: titleY } : undefined}>
        <h2 id={titleId} className="display text-[clamp(4.5rem,2rem+11vw,14rem)] leading-[0.8]">
          {LINES.map((line, index) => (
            <m.span key={line} className="block" style={rich ? { x: index === 0 ? firstX : secondX } : undefined}>
              {line}{" "}
            </m.span>
          ))}
        </h2>
      </m.div>
    </div>
  );
}
