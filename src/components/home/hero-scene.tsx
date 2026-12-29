"use client";

import { m, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { AssetImage } from "@/lib/assets";
import { RICH_MOTION, useMediaQuery } from "@/lib/use-media-query";
import styles from "./hero.module.css";

const SPRING = { stiffness: 60, damping: 20, mass: 0.6 };

/**
 * Two photographic layers with separate depth. The entrance is CSS, so it starts with the
 * first paint; Motion only adds scroll and pointer depth on wide screens.
 */
export function HeroScene({ stage, bike }: { stage: AssetImage; bike: AssetImage }) {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useMediaQuery(RICH_MOTION);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);
  const bikeScrollX = useTransform(scrollYProgress, [0, 1], [0, 3.5]);
  const bikeScrollY = useTransform(scrollYProgress, [0, 1], [0, 3]);

  const pointerX = useSpring(0, SPRING);
  const pointerY = useSpring(0, SPRING);
  const stageX = useTransform(pointerX, (x) => `${x * -0.5}%`);
  const bikeX = useTransform(() => `${bikeScrollX.get() + pointerX.get() * 0.7}%`);
  const bikeY = useTransform(() => `${bikeScrollY.get() + pointerY.get() * 0.4}%`);

  useEffect(() => {
    if (!rich || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rich, pointerX, pointerY]);

  return (
    <div ref={ref} className={styles.scene}>
      <m.div className={styles.stage} style={rich ? { x: stageX, y: stageY } : undefined}>
        <Image src={stage.src} alt="" fill loading="eager" fetchPriority="high" quality={82} sizes="(min-width: 64rem) 104vw, 180vw" />
      </m.div>
      <div className={styles.falloff} />
      <m.div className={styles.bike} style={rich ? { x: bikeX, y: bikeY } : undefined}>
        <div className={styles.roll}>
          <span className={styles.shadow} />
          <span className={styles.contactRear} />
          <span className={styles.contactFront} />
          <Image src={bike.src} alt={bike.alt} preload quality={90} sizes="(min-width: 64rem) 64vw, 106vw" />
        </div>
      </m.div>
    </div>
  );
}
