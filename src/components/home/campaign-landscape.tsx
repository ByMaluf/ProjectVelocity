"use client";

import { Pause, Play } from "lucide-react";
import { m, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { IconButton } from "@/components/ui/icon-button";
import type { AssetFilm } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { RICH_MOTION, useMediaQuery } from "@/lib/use-media-query";
import styles from "./campaign-landscape.module.css";
import { useFilm } from "./use-film";

const LINES = ["Beyond", "the road."];

/** Scroll range in which the frame opens, from the first sight of the section to just before it fills the screen. */
const OPENING = [0.06, 0.42];

/** The same crop for the poster, the film and its last frame: the bike stays whole in 4:3, the helmet in wide windows. */
const MEDIA = "absolute inset-0 size-full object-cover object-[56%_12%]";

/**
 * Full-bleed film. It enters in the slanted frame the engineering story ended with, and the
 * frame opens to the edges while the light goes from studio to daylight. The scroll only drives
 * that opening and the title: the film runs at its own pace, and its camera is the only one moving.
 */
export function CampaignLandscape({ film, titleId }: { film: AssetFilm; titleId: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { video, cover, playing, ready, failed, toggle } = useFilm(film.src, stage);
  const rich = useMediaQuery(RICH_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const top = useTransform(scrollYProgress, OPENING, [47, 0]);
  const bottom = useTransform(scrollYProgress, OPENING, [33, -14]);
  // Once open there is no clip at all: cutting a film on every frame has a cost.
  // Always bound to the element: Motion does not clear a clip it lets go of, and the film would stay cut on a rotated tablet.
  const clipPath = useTransform(() => (rich && top.get() > 0 ? `polygon(${top.get()}% 0%, 100% 0%, 100% 100%, ${bottom.get()}% 100%)` : "none"));
  const edgeX = useTransform(bottom, (value) => `${value}%`);
  const night = useTransform(scrollYProgress, [0.06, 0.4], [0.82, 0]);
  const titleY = useTransform(scrollYProgress, [0.2, 0.8], ["18%", "-18%"]);
  // The lines meet from opposite sides. The longer one comes from the margin, so it never leans on the rider.
  const firstX = useTransform(scrollYProgress, [0.12, 0.42], ["20%", "0%"]);
  const margin = useTransform(scrollYProgress, [0.12, 0.42], [-0.8, 0]);
  const secondX = useTransform(margin, (value) => `calc(var(--gutter) * ${value})`);

  return (
    <div ref={ref} className="relative flex flex-col lg:block">
      <div ref={stage} className="relative order-2 aspect-[4/3] overflow-clip sm:aspect-auto sm:h-[56.25vw] sm:max-h-[100svh] lg:bg-graphite">
        <Reveal variant="wipe" when="(max-width: 63.99rem)" className="absolute inset-0">
          <m.div className="absolute inset-0" style={{ clipPath }}>
            <div className={styles.plate}>
              <Image src={film.poster} alt={film.alt} fill quality={90} placeholder="blur" sizes="(min-width: 64rem) 105vw, (min-width: 40rem) 100vw, 134vw" className={MEDIA} />
              {!failed && (
                <>
                  <video
                    ref={video}
                    aria-hidden
                    muted
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    preload="none"
                    className={cn(MEDIA, "transition-opacity duration-300", !ready && "opacity-0")}
                  />
                  <canvas ref={cover} aria-hidden width={0} height={0} className={cn(MEDIA, styles.cover)} />
                </>
              )}
            </div>
            {rich && <m.div aria-hidden className="absolute inset-0 bg-graphite" style={{ opacity: night }} />}
            <div className={styles.shade} />
          </m.div>
        </Reveal>
        {rich && (
          <m.div aria-hidden className="pointer-events-none absolute inset-0" style={{ x: edgeX }}>
            {/* From (14%, top) to (0%, bottom): the same slope as the clip above. */}
            <svg className="h-full w-[14%] overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M100 0 L0 100" fill="none" stroke="var(--color-lime)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
          </m.div>
        )}
        <div className={styles.ground} />
        {/* Beside the bike in every shot. Where the film is taller than the window, it stays in sight. */}
        {!failed && (
          <div data-js-only className="pointer-events-none absolute inset-y-0 right-(--gutter) z-10 flex flex-col pt-4 lg:justify-end lg:pt-0 lg:pb-[5vw]">
            <IconButton
              variant="media"
              aria-label={playing ? "Pause film" : "Play film"}
              onClick={toggle}
              className="pointer-events-auto lg:sticky lg:bottom-6"
            >
              {playing ? <Pause aria-hidden className="size-5 fill-current" /> : <Play aria-hidden className="size-5 fill-current" />}
            </IconButton>
          </div>
        )}
      </div>
      <m.div className={cn(styles.title, "order-1 px-(--gutter) pt-(--section) pb-8 lg:pointer-events-none lg:absolute lg:top-[14%] lg:left-0 lg:p-0 lg:pl-(--gutter)")} style={rich ? { y: titleY } : undefined}>
        {/* On wide screens the size keeps the title clear of the rider in every shot. */}
        <h2 id={titleId} className="display text-[clamp(4.5rem,2rem+11vw,9rem)] leading-[0.8] lg:text-[calc(0.25rem+8.4vw)]">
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
