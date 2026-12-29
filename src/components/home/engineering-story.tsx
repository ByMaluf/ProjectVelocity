"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import type { Feature } from "@/data/bikes";
import styles from "./engineering-story.module.css";

/** Keep in sync with the media query in engineering-story.module.css. */
const PINNED =
  "(min-width: 64rem) and (min-height: 34rem) and (min-aspect-ratio: 11/10) and (prefers-reduced-motion: no-preference)";

/** Keeps the line clear of the header's bottom border. */
const LINE_OFFSET = 3;

/** GSAP rounds pixel values to integers, so the normalized path needs a fine scale. */
const PATH_LENGTH = 1000;

/** Share of the whole scroll taken by one cut. The rest of each chapter holds still to be read. */
const CUT = 0.13;

/** Slow camera move of each chapter: scale at its start and end. Always above 1.1, see DRIFT. */
const CAMERA: [number, number][] = [
  [1.12, 1.18],
  [1.2, 1.12],
  [1.12, 1.2],
  [1.2, 1.12],
];

/** How far a photo slides against the cut, in % of its width. The camera scale hides the borders. */
const DRIFT = { incoming: 9, outgoing: -4 };

/**
 * Four chapters, one DOM. By default they stack as a normal article. On wide screens CSS
 * reserves a tall track from the first paint and holds the panel with `position: sticky`, so
 * nothing shifts when the script arrives and fast scrolling never makes the panel jump, which
 * a scripted pin does. If GSAP fails to load, the stacked layout returns.
 *
 * The scroll drives the cuts directly: a slanted edge, parallel to the frame, brings in the
 * next photo and becomes the frame's own edge. Stopping halfway leaves a clean split of two
 * photos, never a double exposure. Only the text plays on its own time, since half a sentence
 * is not worth looking at.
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
        const all = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-${name}]`);
        const [photos, cameras, shades, edges, fills] = [all("photo"), all("camera"), all("shade"), all("edge"), all("fill")];
        const count = photos.length;

        /** The path follows the header edge, then turns down the slanted photo edge. */
        const drawPath = () => {
          const photo = photos[0];
          if (!photo || !line.current) return;
          const { offsetLeft: left, offsetTop: top, offsetHeight: height } = photo;
          const slant = height * parseFloat(getComputedStyle(photo).getPropertyValue("--slant-ratio"));
          const y = top + LINE_OFFSET;
          line.current.setAttribute("d", `M0 ${y} H${left + slant} L${left} ${top + height}`);
        };
        drawPath();

        // Approach: the line is drawn and the first photo opens while the panel comes into place.
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: { trigger: track.current, start: "top 80%", end: "top top", scrub: 0.4, onRefreshInit: drawPath },
          })
          .fromTo(line.current, { strokeDashoffset: PATH_LENGTH }, { strokeDashoffset: 0 }, 0)
          .fromTo(photos[0]!, { "--cut": "38%" }, { "--cut": "0%", ease: "sine.out" }, 0);

        // Story: progress 0 to 1 over the whole track, one quarter per chapter.
        const story = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            onUpdate: ({ progress }) => setActive(Math.min(count - 1, Math.floor(progress * count))),
          },
        });

        gsap.set(edges, { opacity: 1 });
        photos.forEach((photo, index) => {
          const start = index / count;
          const camera = cameras[index]!;
          const [from, to] = CAMERA[index % CAMERA.length]!;
          const first = Math.max(0, start - CUT / 2);
          const last = Math.min(1, start + 1 / count + CUT / 2);
          story.fromTo(camera, { scale: from }, { scale: to, duration: last - first }, first);
          story.fromTo(fills[index]!, { scaleX: 0 }, { scaleX: 1, duration: 1 / count }, start);
          if (index === 0) return;

          const cut = { duration: CUT, ease: "sine.inOut" };
          story
            .fromTo(photo, { "--cut": "100%" }, { "--cut": "0%", ...cut }, first)
            .fromTo(edges[index - 1]!, { xPercent: 100 }, { xPercent: 0, ...cut }, first)
            .fromTo(camera, { xPercent: DRIFT.incoming }, { xPercent: 0, ...cut }, first)
            .fromTo(cameras[index - 1]!, { xPercent: 0 }, { xPercent: DRIFT.outgoing, immediateRender: false, ...cut }, first)
            .fromTo(shades[index - 1]!, { opacity: 0 }, { opacity: 0.6, ...cut }, first);
        });

        goTo.current = (index) => {
          const trigger = story.scrollTrigger;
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
              <div data-photo data-first={index === 0 || undefined} className={styles.photo}>
                <Reveal variant="wipe" when="(max-width: 63.99rem)" data-camera className={styles.camera}>
                  <Image
                    src={chapter.image.src}
                    alt={chapter.image.alt}
                    quality={82}
                    placeholder="blur"
                    sizes="(min-width: 64rem) 72vw, 100vw"
                    className={styles.image}
                  />
                </Reveal>
                <div data-shade aria-hidden className={styles.shade} />
              </div>
              <div data-state={index === active ? "current" : index < active ? "past" : "next"} className={styles.copy}>
                <h3 className={styles.title}>
                  <span>{chapter.title}</span>
                </h3>
                <Reveal>
                  <p className={styles.body}>{chapter.body}</p>
                  <p className={styles.fact}>{chapter.fact}</p>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>

        <div aria-hidden className={styles.edges}>
          {chapters.slice(1).map((chapter) => (
            <span key={chapter.id} data-edge className={styles.edge} />
          ))}
        </div>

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
              <span aria-hidden className={styles.rail}>
                <span data-fill />
              </span>
              {chapter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
