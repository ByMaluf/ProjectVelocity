"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { useDialog } from "@/components/ui/use-dialog";
import type { AssetImage } from "@/lib/assets";
import { cn } from "@/lib/cn";

const ARROWS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

/** The eight official views as a film strip. Slides keep their own proportions on wide screens. */
export function ProductGallery({ images, name }: { images: AssetImage[]; name: string }) {
  const [viewport, embla] = useEmblaCarousel({ align: "center", containScroll: "keepSnaps" });
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const { ref: dialog, open, close, onBackdropClick } = useDialog();
  const count = images.length;
  const image = images[index]!;

  useEffect(() => {
    if (!embla) return;
    const update = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", update).on("reInit", update);
    return () => {
      embla.off("select", update).off("reInit", update);
    };
  }, [embla]);

  const goTo = useCallback(
    (next: number, jump = false) => {
      if (next < 0 || next >= count) return;
      embla?.scrollTo(next, jump || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    },
    [embla, count],
  );

  const onKeyDown = (event: KeyboardEvent) => {
    const step = ARROWS[event.key];
    if (!step) return;
    event.preventDefault();
    goTo(index + step, zoomed);
  };

  const controls = (
    <div className="flex items-center gap-1">
      <IconButton aria-label="Previous view" aria-disabled={index === 0} onClick={() => goTo(index - 1, zoomed)} className="aria-disabled:opacity-30">
        <ArrowLeft aria-hidden className="size-5" strokeWidth={1.75} />
      </IconButton>
      <span className="min-w-12 text-center text-sm text-steel tabular-nums">
        {index + 1} / {count}
      </span>
      <IconButton aria-label="Next view" aria-disabled={index === count - 1} onClick={() => goTo(index + 1, zoomed)} className="aria-disabled:opacity-30">
        <ArrowRight aria-hidden className="size-5" strokeWidth={1.75} />
      </IconButton>
    </div>
  );

  return (
    <section aria-label={`${name} gallery`} aria-roledescription="carousel" onKeyDown={onKeyDown} className="pt-(--section) lg:pt-[clamp(4rem,6vw,6rem)]">
      <div ref={viewport} className="overflow-hidden no-js:overflow-x-auto">
        <div className="flex touch-pan-y items-center">
          {images.map((item, position) => (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${position + 1} of ${count}`}
              inert={embla ? position !== index : undefined}
              className="min-w-0 shrink-0 basis-[88%] pr-3 sm:basis-[72%] lg:basis-auto lg:pr-5"
            >
              <Image
                src={item.src}
                alt={item.alt}
                sizes="(min-width: 64rem) 60vw, 88vw"
                quality={82}
                placeholder="blur"
                className={cn(
                  "aspect-[4/3] w-full rounded-lg object-cover transition-opacity duration-400 lg:aspect-auto lg:h-[clamp(24rem,64svh,46rem)] lg:w-auto lg:max-w-[86vw]",
                  position !== index && "opacity-45 no-js:opacity-100",
                )}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Out of reach until the strip can move, so an early tap is not lost. */}
      <div data-js-only inert={!embla} className="shell mt-5 inert:opacity-30">
        {/* Position in the film strip. */}
        <div aria-hidden className="h-0.5 overflow-hidden bg-line">
          <div className="h-full origin-left bg-lime transition-transform duration-500 ease-velocity" style={{ transform: `scaleX(${(index + 1) / count})` }} />
        </div>
        <div className="mt-5 flex items-center justify-between gap-6">
          <ul className="hidden min-w-0 gap-2 md:flex">
            {images.map((item, position) => (
              <li key={item.id} className="min-w-0 basis-16">
                <button
                  type="button"
                  aria-label={`Show ${item.alt.split(" — ")[1]?.toLowerCase() ?? item.alt}`}
                  aria-current={position === index}
                  onClick={() => goTo(position)}
                  className={cn(
                    "block w-full overflow-hidden rounded-sm border-b-2 transition-[opacity,border-color] duration-200",
                    position === index ? "border-lime" : "border-transparent opacity-55 hoverable:hover:opacity-100",
                  )}
                >
                  <Image src={item.src} alt="" sizes="6rem" className="h-12 w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-1 shrink-0 items-center justify-between md:flex-none md:gap-2">
            {controls}
            <IconButton
              aria-label="View larger"
              aria-haspopup="dialog"
              onClick={() => {
                setZoomed(true);
                open();
              }}
            >
              <Expand aria-hidden className="size-5" strokeWidth={1.75} />
            </IconButton>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">{`${image.alt}, ${index + 1} of ${count}`}</p>

      <dialog
        ref={dialog}
        aria-label={`${name}, enlarged view`}
        onClick={onBackdropClick}
        onClose={() => setZoomed(false)}
        className="sheet inset-0 h-dvh w-full bg-black"
      >
        {zoomed && (
          <div className="flex h-full flex-col">
            <div className="flex h-(--header) shrink-0 items-center justify-between px-(--gutter)">
              <p className="text-sm text-steel">{image.alt}</p>
              <IconButton aria-label="Close" onClick={close} className="-mr-2.5">
                <X aria-hidden className="size-5.5" strokeWidth={1.75} />
              </IconButton>
            </div>
            <div className="relative min-h-0 flex-1">
              {/* `objectFit` is inline because the blur placeholder copies its size from there. */}
              <Image
                key={image.id}
                src={image.src}
                alt={image.alt}
                fill
                quality={90}
                sizes="100vw"
                placeholder="blur"
                style={{ objectFit: "contain" }}
                className="animate-cut"
              />
            </div>
            <div className="flex shrink-0 justify-center py-4">{controls}</div>
          </div>
        )}
      </dialog>
    </section>
  );
}
