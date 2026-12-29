"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { IconButton, iconButtonClass } from "@/components/ui/icon-button";
import { Logo } from "@/components/ui/logo";
import { useDialog } from "@/components/ui/use-dialog";
import { MAIN_NAV } from "@/lib/site";
import type { BikeSummary } from "@/lib/summary";

export function MobileNav({ bikes }: { bikes: BikeSummary[] }) {
  const { ref, open, close, onBackdropClick } = useDialog();

  return (
    <div className="lg:hidden">
      <IconButton aria-label="Open menu" aria-haspopup="dialog" onClick={open} data-js-only className="-mr-2.5">
        <Menu aria-hidden className="size-5.5" strokeWidth={1.75} />
      </IconButton>
      <span className="hidden no-js:block">
        <a href="#site-footer" className={iconButtonClass} aria-label="Go to site links">
          <Menu aria-hidden className="size-5.5" strokeWidth={1.75} />
        </a>
      </span>

      <dialog
        ref={ref}
        aria-label="Menu"
        onClick={onBackdropClick}
        className="sheet inset-0 h-dvh w-full overflow-y-auto overscroll-contain bg-black"
        style={{ "--sheet-from": "translateX(1.5rem)" } as CSSProperties}
      >
        <div className="flex min-h-full flex-col px-(--gutter) pb-8">
          <div className="flex h-(--header) shrink-0 items-center justify-between">
            <Logo className="w-30" />
            <IconButton aria-label="Close menu" onClick={close} className="-mr-2.5">
              <X aria-hidden className="size-5.5" strokeWidth={1.75} />
            </IconButton>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-between gap-10 pt-4">
            <ul>
              {bikes.map((bike, index) => (
                <li key={bike.slug} className="animate-settle border-b border-line" style={{ animationDelay: `${80 + index * 55}ms` }}>
                  <Link href={`/bikes/${bike.slug}`} onClick={close} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="display text-[3.25rem] leading-none">{bike.model}</span>
                    <span className="text-sm text-steel">{bike.categoryLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="grid grid-cols-2 gap-x-6">
              {[{ href: "/bikes" as const, label: "All bikes" }, { href: "/bike-finder" as const, label: "Find your ride" }, ...MAIN_NAV, { href: "/cart" as const, label: "Cart" }].map(
                ({ href, label }) => (
                  <li key={href}>
                    <Link href={href} onClick={close} className="flex min-h-11 items-center text-lg font-medium">
                      {label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
