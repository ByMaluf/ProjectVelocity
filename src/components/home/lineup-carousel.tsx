"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";

/** Phone and tablet selector: swipe, arrows or indicators. */
export function LineupCarousel({ bikes }: { bikes: BikeSummary[] }) {
  const [viewport, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const update = () => setActive(embla.selectedScrollSnap());
    embla.on("select", update).on("reInit", update);
    return () => {
      embla.off("select", update).off("reInit", update);
    };
  }, [embla]);

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const goTo = (index: number) => embla?.scrollTo(index, reduced());

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Velocity models" className="mt-10 lg:hidden">
      <div ref={viewport} className="overflow-hidden no-js:overflow-x-auto">
        <div className="flex touch-pan-y">
          {bikes.map((bike, index) => (
            <div
              key={bike.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${bike.model}, ${index + 1} of ${bikes.length}`}
              inert={embla ? index !== active : undefined}
              className="min-w-0 flex-[0_0_100%] md:flex-[0_0_84%]"
            >
              <Image
                src={bike.images.side.src}
                alt={bike.images.side.alt}
                sizes="(min-width: 48rem) 84vw, 100vw"
                placeholder="blur"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="px-(--gutter) pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h3 className="display text-[4.5rem] leading-[0.82]">{bike.model}</h3>
                  <p className="text-sm text-steel">{bike.categoryLabel}</p>
                </div>
                <p className="mt-4 max-w-[30rem]">{bike.description}</p>
                <p className="mt-4 flex items-baseline gap-2.5">
                  <span className="display text-title">{bike.signature.value}</span>
                  <span className="text-sm text-steel">{bike.signature.label}</span>
                </p>
                <ButtonLink href={`/bikes/${bike.slug}`} variant="secondary" className="mt-6">
                  Explore {bike.model}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Out of reach until the carousel can move, so an early tap is not lost. */}
      <div data-js-only inert={!embla} className="mt-8 flex items-center justify-between px-(--gutter) inert:opacity-30">
        <div className="-ml-1.5 flex">
          {bikes.map((bike, index) => (
            <button
              key={bike.slug}
              type="button"
              aria-label={`Show ${bike.model}`}
              aria-current={index === active}
              onClick={() => goTo(index)}
              className="flex h-11 items-center px-1.5"
            >
              <span className={cn("h-0.5 w-8 transition-colors duration-250", index === active ? "bg-lime" : "bg-line-strong")} />
            </button>
          ))}
        </div>
        <div className="-mr-2.5 flex">
          <IconButton aria-label="Previous model" aria-disabled={active === 0} onClick={() => goTo(active - 1)} className="aria-disabled:opacity-30">
            <ArrowLeft aria-hidden className="size-5" strokeWidth={1.75} />
          </IconButton>
          <IconButton aria-label="Next model" aria-disabled={active === bikes.length - 1} onClick={() => goTo(active + 1)} className="aria-disabled:opacity-30">
            <ArrowRight aria-hidden className="size-5" strokeWidth={1.75} />
          </IconButton>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {`${bikes[active]?.model}, ${active + 1} of ${bikes.length}`}
      </p>
    </div>
  );
}
