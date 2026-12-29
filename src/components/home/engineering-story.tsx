"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Feature } from "@/data/bikes";
import styles from "./engineering-story.module.css";

/** Keep in sync with the media query in engineering-story.module.css. */
const PINNED =
  "(min-width: 64rem) and (min-height: 34rem) and (min-aspect-ratio: 11/10) and (prefers-reduced-motion: no-preference)";

/** Keeps the line clear of the header's bottom border. */
const LINE_OFFSET = 3;

/** GSAP rounds pixel values to integers, so the normalized path needs a fine scale. */
const PATH_LENGTH = 1000;

/**
 * Four chapters, one DOM. By default they stack as a normal article. On wide screens CSS
 * reserves a tall track from the first paint and holds the panel with `position: sticky`, so
 * nothing shifts when the script arrives and fast scrolling never makes the panel jump, which
 * a scripted pin does. If GSAP fails to load, the stacked layout returns.
 *
 * Scroll position drives the line and the photo drift directly, and decides which chapter is
 * current. The crossfade itself always plays through, so no one can stop halfway into it.
 */
export function EngineeringStory({ chapters }: { chapters: Feature[] }) {
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const goTo = useRef<((index: number) => void) | null>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !track.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const media = gsap.matchMedia(track.current);
      media.add(PINNED, () => {
        const photos = gsap.utils.toArray<HTMLElement>("[data-photo]");
        const count = photos.length;

        /** The path follows the header edge, then turns down the slanted photo edge. */
        const drawPath = () => {
          const photo = photos[0]?.parentElement;
          if (!photo || !line.current) return;
          const { offsetLeft: left, offsetTop: top, offsetHeight: height } = photo;
          const slant = height * parseFloat(getComputedStyle(photo).getPropertyValue("--slant-ratio"));
          const y = top + LINE_OFFSET;
          line.current.setAttribute("d", `M0 ${y} H${left + slant} L${left} ${top + height}`);
        };
        drawPath();

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            invalidateOnRefresh: true,
            onRefreshInit: drawPath,
            onUpdate: ({ progress }) => setActive(Math.min(count - 1, Math.floor(progress * count))),
          },
        });

        timeline.fromTo(line.current, { strokeDashoffset: PATH_LENGTH }, { strokeDashoffset: 0, duration: 1 }, 0);

        photos.forEach((photo, index) => {
          timeline.fromTo(
            photo.querySelector("img"),
            { scale: 1.12 },
            { scale: 1, duration: 1.4 / count },
            Math.min(1 - 1.4 / count, Math.max(0, (index - 0.2) / count)),
          );
        });

        goTo.current = (index) => {
          const trigger = timeline.scrollTrigger;
          if (!trigger) return;
          const top = trigger.start + ((index + 0.5) / count) * (trigger.end - trigger.start);
          window.scrollTo({ top, behavior: "smooth" });
        };

        return () => {
          goTo.current = null;
          setActive(0);
        };
      });
      cleanup = () => media.revert();
    }

    setup().catch(() => {
      if (!cancelled) setFailed(true);
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div ref={track} className={styles.track} data-stacked={failed || undefined}>
      <div className={styles.panel}>
        <ol className={styles.chapters}>
          {chapters.map((chapter, index) => (
            <li key={chapter.id} className={styles.chapter}>
              <div className={styles.photo}>
                <div data-photo data-shown={index <= active} className={styles.layer}>
                  <Image
                    src={chapter.image.src}
                    alt={chapter.image.alt}
                    quality={82}
                    placeholder="blur"
                    sizes="(min-width: 64rem) 68vw, 100vw"
                    className={styles.image}
                    data-chapter={chapter.id}
                  />
                </div>
              </div>
              <div data-state={index === active ? "current" : index < active ? "past" : "next"} className={styles.copy}>
                <h3 className="display text-[clamp(3rem,1.8rem+4vw,6.5rem)] leading-[0.86]">{chapter.title}</h3>
                <p className="mt-5 max-w-[25rem] text-lead text-white/80">{chapter.body}</p>
                <p className="mt-5 font-medium">{chapter.fact}</p>
              </div>
            </li>
          ))}
        </ol>

        <svg aria-hidden className={styles.line}>
          <path ref={line} pathLength={PATH_LENGTH} />
        </svg>

        <div role="group" aria-label="Chapters" className={styles.nav}>
          {chapters.map((chapter, index) => (
            <button
              key={chapter.id}
              type="button"
              aria-current={index === active ? "step" : undefined}
              onClick={() => goTo.current?.(index)}
            >
              {chapter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
