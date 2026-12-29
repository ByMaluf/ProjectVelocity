"use client";

import { m, useScroll, useSpring, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useState, type CSSProperties, type FocusEvent } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { MORPH, SharedPhoto } from "@/components/motion/page-transition";
import { ButtonLink } from "@/components/ui/button";
import type { AssetImage } from "@/lib/assets";
import { useMediaQuery } from "@/lib/use-media-query";
import styles from "./hero.module.css";

/** Keep in sync with the held layout in hero.module.css. */
const HELD = "(min-width: 64rem) and (min-aspect-ratio: 11/10) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";

const POINTER = { stiffness: 60, damping: 20, mass: 0.6 };
const TITLE = ["Built", "for", "Motion."];
/** How far each line has traveled when the next section covers the hero, in % of its width. */
const LINE_TRAVEL = [-7, -20, -12];

interface HeroSceneProps {
  stage: AssetImage;
  bike: AssetImage;
  /** Small copy of the bike cutout, used as a mask for the light. */
  mask: string;
  specs: string[];
}

/**
 * Three owners, one property each: CSS plays the entrance from the first paint, and Motion adds
 * scroll and pointer depth on separate wrappers, so they never write to the same element.
 * On wide screens the frame is held while the next section rises over it.
 */
export function HeroScene({ stage, bike, mask, specs }: HeroSceneProps) {
  const held = useMediaQuery(HELD);
  const [leaving, setLeaving] = useState(false);

  const { scrollY } = useScroll();
  // Rests at 0 when the frame is not held. Opacities stay bound to it, because Motion does not clear an
  // opacity it lets go of, and the text would stay hidden on a rotated tablet.
  const exit = useTransform(() => (held ? Math.min(1, Math.max(0, scrollY.get() / window.innerHeight)) : 0));

  const pointerX = useSpring(0, POINTER);
  const pointerY = useSpring(0, POINTER);
  const presence = useSpring(0, POINTER);

  // The farther a layer is, the less it moves. The stage goes against the bike.
  const stageX = useTransform(pointerX, (x) => `${x * -0.5}%`);
  const stageY = useTransform(exit, [0, 1], ["0%", "-3%"]);
  const lightX = useTransform(pointerX, (x) => `${x * 9}%`);
  const lightY = useTransform(pointerY, (y) => `${y * 7}%`);
  const bikeX = useTransform(() => `${exit.get() * 5 + pointerX.get() * 0.7}%`);
  const bikeY = useTransform(() => `${exit.get() * -4 + pointerY.get() * 0.4}%`);
  const bikeScale = useTransform(exit, [0, 1], [1, 1.05]);
  const sheenX = useTransform(pointerX, [-1, 1], ["-28%", "52%"]);
  const dim = useTransform(exit, [0.15, 1], [0, 0.72]);
  const detailsOpacity = useTransform(exit, [0.05, 0.5], [1, 0]);
  const detailsY = useTransform(exit, [0, 0.5], ["0rem", "-2.5rem"]);

  useEffect(() => {
    if (!held || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || window.scrollY > window.innerHeight) return;
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
      presence.set(1);
    };
    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
      presence.set(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, [held, pointerX, pointerY, presence]);

  /** The held frame can be under the next section: keyboard focus brings it back into view. */
  const onFocus = (event: FocusEvent) => {
    if (held && window.scrollY > window.innerHeight * 0.25 && event.target.matches(":focus-visible")) window.scrollTo({ top: 0 });
  };

  const motion = (style: MotionStyle) => (held ? style : undefined);

  return (
    <section className={styles.hero} aria-labelledby="hero-title" onFocus={onFocus}>
      <div className={styles.copy}>
        <h1 id="hero-title" className={styles.title}>
          {TITLE.map((word, index) => (
            <TitleLine key={word} exit={exit} travel={LINE_TRAVEL[index]!} held={held}>
              {word}
            </TitleLine>
          ))}
        </h1>
        <m.div style={{ opacity: detailsOpacity, ...motion({ y: detailsY }) }}>
          <p className={styles.lead}>Precision in every line. Performance in every ride. Meet the Aero Vector.</p>
          <div className={styles.actions}>
            <Magnetic>
              <ButtonLink href="/bikes">Explore bikes</ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/bikes/aero-vector" variant="secondary" transitionTypes={MORPH} onClick={() => setLeaving(true)}>
                Discover Vector
              </ButtonLink>
            </Magnetic>
          </div>
        </m.div>
      </div>

      <div className={styles.scene}>
        <m.div className={styles.stage} style={motion({ x: stageX, y: stageY })}>
          <Image src={stage.src} alt="" fill loading="eager" fetchPriority="high" quality={82} sizes="(min-width: 64rem) 104vw, 180vw" />
          <m.div className={styles.light} style={motion({ x: lightX, y: lightY })} />
        </m.div>
        <div className={styles.falloff} />
        <m.div className={styles.bike} style={motion({ x: bikeX, y: bikeY, scale: bikeScale })}>
          <div className={styles.entry}>
            <span className={styles.shadow} />
            <span className={styles.contactRear} />
            <span className={styles.contactFront} />
            <SharedPhoto name="bike-aero-vector" active={leaving}>
              <Image src={bike.src} alt={bike.alt} preload quality={90} sizes="(min-width: 64rem) 64vw, 106vw" />
            </SharedPhoto>
            {held && (
              <div aria-hidden className={styles.sheen} style={{ "--mask": `url("${mask}")` } as CSSProperties}>
                <span className={styles.sweep} />
                <m.span className={styles.glint} style={{ x: sheenX, opacity: presence }} />
              </div>
            )}
          </div>
        </m.div>
        <div aria-hidden className={styles.veil} />
        <m.div aria-hidden className={styles.dim} style={{ opacity: dim }} />
      </div>

      <m.ul className={styles.specs} aria-label="Aero Vector highlights" style={{ opacity: detailsOpacity }}>
        {specs.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </m.ul>
    </section>
  );
}

function TitleLine({ children, exit, travel, held }: { children: string; exit: MotionValue<number>; travel: number; held: boolean }) {
  const x = useTransform(exit, (progress) => `${progress * travel}%`);
  return (
    <m.span className={styles.line} style={held ? { x } : undefined}>
      <span>{children}</span>{" "}
    </m.span>
  );
}
