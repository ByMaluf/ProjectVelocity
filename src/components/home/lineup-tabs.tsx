"use client";

import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";

const KEYS: Record<string, (index: number, count: number) => number> = {
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

/** Desktop selector. The model names are the tabs; a line runs from the active one to its photo. */
export function LineupTabs({ bikes }: { bikes: BikeSummary[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bike = bikes[active]!;

  const onKeyDown = (event: KeyboardEvent) => {
    const next = KEYS[event.key]?.(active, bikes.length);
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="shell page-grid mt-10 hidden lg:grid">
      <div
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
              onClick={() => setActive(index)}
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
                  "-mr-6 h-0.5 flex-1 origin-left bg-lime transition-transform duration-450 ease-velocity",
                  selected ? "scale-x-100" : "scale-x-0",
                )}
              />
              <span className="sr-only">{item.categoryLabel}</span>
            </button>
          );
        })}
      </div>

      <div id="lineup-panel" role="tabpanel" aria-labelledby={`lineup-tab-${bike.slug}`} className="col-span-8">
        {/* Photos stay mounted, so switching never waits for a download. */}
        <div className="relative aspect-[8/5] overflow-hidden rounded-lg bg-graphite">
          {bikes.map((item, index) => {
            const selected = index === active;
            return (
              <m.div
                key={item.slug}
                aria-hidden={!selected}
                initial={false}
                animate={{ opacity: selected ? 1 : 0, x: selected ? "0%" : index < active ? "-3%" : "3%" }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0"
                style={{ zIndex: selected ? 1 : 0 }}
              >
                <Image
                  src={item.images.side.src}
                  alt={item.images.side.alt}
                  fill
                  quality={82}
                  placeholder="blur"
                  sizes="(min-width: 90rem) 60rem, 64vw"
                  className="object-cover object-[50%_42%]"
                />
              </m.div>
            );
          })}
        </div>

        <div className="mt-6 min-h-24">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={bike.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.3 }}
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
                <ButtonLink href={`/bikes/${bike.slug}`} variant="secondary">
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
