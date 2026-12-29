"use client";

import { AnimatePresence, m, useInView } from "motion/react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { MORPH, SharedPhoto } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";
import styles from "./lineup-tabs.module.css";

const KEYS: Record<string, (index: number, count: number) => number> = {
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

const SIZES = "(min-width: 90rem) 60rem, 64vw";

interface Layer {
  id: number;
  index: number;
  direction: 1 | -1;
}

/**
 * Desktop selector. The model names are the tabs; a line runs from the active one to its photo.
 * Each choice adds a photo that is uncovered over the others, so changing your mind halfway
 * never cuts an animation: the next photo simply lands on top.
 */
export function LineupTabs({ bikes }: { bikes: BikeSummary[] }) {
  const [layers, setLayers] = useState<Layer[]>([{ id: 0, index: 0, direction: 1 }]);
  const { id: latest, index: active, direction } = layers.at(-1)!;
  const [leaving, setLeaving] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const reached = useInView(panel, { once: true });
  const bike = bikes[active]!;

  const select = (index: number) => {
    if (index === active) return;
    setLayers([...layers, { id: latest + 1, index, direction: index > active ? 1 : -1 }]);
  };
  /** Once a photo is fully uncovered, everything below it can go. */
  const settle = (id: number) => setLayers((current) => current.filter((layer) => layer.id >= id));

  const onKeyDown = (event: KeyboardEvent) => {
    const next = KEYS[event.key]?.(active, bikes.length);
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="shell page-grid mt-10 hidden lg:grid">
      <Reveal
        each
        variant="shift"
        role="tablist"
        aria-label="Choose a model"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="col-span-4 flex aspect-[0.775] flex-col self-start"
      >
        {bikes.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`lineup-tab-${item.slug}`}
              aria-selected={selected}
              aria-controls="lineup-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              className="group flex flex-1 items-center gap-4 text-left"
            >
              <span
                className={cn(
                  "display text-[clamp(4rem,8.2vw,8.5rem)] leading-[0.8] transition-[color,translate] duration-350 ease-velocity",
                  selected ? "text-white" : "text-muted hoverable:group-hover:translate-x-2 hoverable:group-hover:text-steel",
                )}
              >
                {item.model}
              </span>
              <span
                aria-hidden
                className={cn(
                  "-mr-6 h-0.5 flex-1 origin-left bg-lime transition-[scale,opacity] duration-450 ease-velocity",
                  selected ? "scale-x-100" : "scale-x-0 opacity-60 hoverable:group-hover:scale-x-[0.22]",
                )}
              />
              <span className="sr-only">{item.categoryLabel}</span>
            </button>
          );
        })}
      </Reveal>

      <div ref={panel} id="lineup-panel" role="tabpanel" aria-labelledby={`lineup-tab-${bike.slug}`} className="col-span-8">
        <Reveal variant="wipe" className="relative aspect-[8/5] overflow-hidden rounded-lg bg-graphite">
          {/* The other photos are requested as soon as the section is reached, so switching never waits for a download. */}
          {reached &&
            bikes.map((item) => (
              <Image key={item.slug} src={item.images.side.src} alt="" fill quality={82} sizes={SIZES} className="object-cover opacity-0" />
            ))}
          {layers.map(({ id, index, direction: from }) => {
            const photo = bikes[index]!.images.side;
            return (
              <div
                key={id}
                aria-hidden={id !== latest}
                data-from={id === 0 ? undefined : from}
                onAnimationEnd={(event) => event.target === event.currentTarget && settle(id)}
                className={styles.layer}
              >
                <SharedPhoto name={`bike-${bikes[index]!.slug}`} active={leaving && id === latest}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={82}
                    placeholder={id === 0 ? "blur" : "empty"}
                    sizes={SIZES}
                    className="object-cover object-[50%_42%]"
                  />
                </SharedPhoto>
              </div>
            );
          })}
        </Reveal>

        <div className="mt-6 min-h-24">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={bike.slug}
              initial={{ opacity: 0, y: direction * 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction * -8, transition: { duration: 0.12 } }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-8 items-start gap-x-6"
            >
              <div className="col-span-4">
                <p className="text-sm text-steel">{bike.categoryLabel}</p>
                <p className="mt-1.5 max-w-[24rem]">{bike.description}</p>
              </div>
              <p className="col-span-2">
                <span className="display block text-title">{bike.signature.value}</span>
                <span className="mt-1.5 block text-sm text-steel">{bike.signature.label}</span>
              </p>
              <div className="col-span-2 flex justify-end">
                <ButtonLink
                  href={`/bikes/${bike.slug}`}
                  variant="secondary"
                  className="whitespace-nowrap"
                  transitionTypes={MORPH}
                  onClick={() => setLeaving(true)}
                >
                  Explore {bike.model}
                </ButtonLink>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
