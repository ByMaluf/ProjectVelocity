"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";
import { navItemClass } from "./nav-link";

export function MegaMenu({ bikes }: { bikes: BikeSummary[] }) {
  const pathname = usePathname();
  // Remembering where it was opened closes the menu on any route change.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpenedAt(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      trigger.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  const close = () => setOpenedAt(null);

  return (
    <div ref={root}>
      <span className="hidden no-js:block">
        <Link href="/bikes" className={navItemClass}>
          Bikes
        </Link>
      </span>
      <button
        ref={trigger}
        data-js-only
        type="button"
        aria-expanded={open}
        aria-controls="bikes-menu"
        onClick={() => setOpenedAt(open ? null : pathname)}
        className={cn(navItemClass, (open || pathname.startsWith("/bikes")) && "text-white")}
      >
        Bikes
        <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-250", open && "rotate-180")} />
      </button>

      {open && (
        <div
          id="bikes-menu"
          data-mega-menu
          className="animate-menu absolute inset-x-0 top-full max-h-[calc(100svh-var(--header))] overflow-y-auto border-b border-line bg-graphite"
        >
          <div className="shell pt-8 pb-10">
            <ul className="grid grid-cols-4 gap-6">
              {bikes.map((bike) => (
                <li key={bike.slug}>
                  <Link href={`/bikes/${bike.slug}`} onClick={close} className="group block">
                    <span className="block overflow-hidden rounded-md">
                      <Image
                        src={bike.images.side.src}
                        alt=""
                        sizes="22vw"
                        className="aspect-[3/2] w-full object-cover transition-transform duration-600 ease-velocity hoverable:group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="mt-4 flex items-baseline justify-between gap-3">
                      <span className="display text-title">{bike.model}</span>
                      <span className="text-sm text-steel">{bike.categoryLabel}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-8 text-[0.9375rem] font-medium">
              <Link href="/bikes" onClick={close} className="link-line">
                View all bikes
              </Link>
              <Link href="/bike-finder" onClick={close} className="link-line">
                Find your ride
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
