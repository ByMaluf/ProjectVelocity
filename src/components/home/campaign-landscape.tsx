"use client";

import { m, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import type { AssetImage } from "@/lib/assets";
import { RICH_MOTION, useMediaQuery } from "@/lib/use-media-query";

/** Full-bleed landscape: opens to the edges as it enters, then drifts slower than the page. */
export function CampaignLandscape({ image, children }: { image: AssetImage; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useMediaQuery(RICH_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const clipPath = useTransform(scrollYProgress, [0.08, 0.42], ["inset(8% 7% 0% 7% round 0.75rem)", "inset(0% 0% 0% 0% round 0rem)"]);
  const titleY = useTransform(scrollYProgress, [0.2, 0.8], ["18%", "-18%"]);

  return (
    <div ref={ref} className="relative flex flex-col lg:block lg:h-[max(46rem,56vw)] lg:max-h-[115svh]">
      <m.div className="relative order-2 aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto" style={rich ? { clipPath } : undefined}>
        <m.div className="absolute inset-0 lg:-inset-y-[6%]" style={rich ? { y } : undefined}>
          <Image src={image.src} alt={image.alt} fill quality={82} placeholder="blur" sizes="(min-width: 64rem) 110vw, 150vw" className="object-cover object-[96%_50%] lg:object-[100%_40%]" />
        </m.div>
        <div className="absolute inset-0 hidden bg-linear-to-r from-black/70 to-transparent to-55% lg:block" />
        <div className="absolute -inset-px bg-linear-to-t from-black from-2% to-transparent to-32%" />
      </m.div>
      <m.div className="order-1 px-(--gutter) pt-(--section) pb-8 lg:absolute lg:top-[14%] lg:left-0 lg:p-0 lg:pl-(--gutter)" style={rich ? { y: titleY } : undefined}>
        {children}
      </m.div>
    </div>
  );
}
