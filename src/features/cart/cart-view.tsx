"use client";

import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Finish } from "@/components/ui/swatch";
import type { BikeSummary } from "@/lib/summary";
import { useFlip } from "@/lib/use-flip";
import { MAX_QUANTITY } from "./store";
import { cart, useCart } from "./use-cart";

export function EmptyCart() {
  return (
    <div className="border-t border-line py-16">
      <h2 className="display text-heading">Nothing here yet.</h2>
      <p className="mt-4 max-w-[30rem] text-steel">Add a bike to try the demo flow. No order or payment will be created.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/bikes">Explore bikes</ButtonLink>
        <ButtonLink href="/bike-finder" variant="secondary">
          Find your ride
        </ButtonLink>
      </div>
    </div>
  );
}

export function CartView({ bikes }: { bikes: BikeSummary[] }) {
  const { lines, count } = useCart();
  const list = useRef<HTMLUListElement>(null);
  useFlip(list, lines.map(({ slug }) => slug).join());
  if (lines.length === 0) return <EmptyCart />;

  return (
    <div className="page-grid items-start gap-y-12">
      <ul ref={list} className="relative col-span-full border-b border-line lg:col-span-8">
        {lines.map(({ slug, quantity }) => {
          const bike = bikes.find((item) => item.slug === slug);
          if (!bike) return null;
          return (
            <li key={slug} data-flip={slug} className="grid grid-cols-[7.5rem_1fr] gap-x-5 border-t border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-x-7">
              <Link href={`/bikes/${slug}`} tabIndex={-1} aria-hidden className="overflow-hidden rounded-md">
                <Image src={bike.images.side.src} alt="" sizes="16rem" className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-velocity hoverable:hover:scale-[1.04]" />
              </Link>
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="display text-title">
                    <Link href={`/bikes/${slug}`}>{bike.name}</Link>
                  </h2>
                  <p className="mt-2 text-sm text-steel">
                    <Finish {...bike.finish} />
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div role="group" aria-label={`Quantity, ${bike.model}`} className="flex items-center rounded-md border border-line-strong">
                    <IconButton aria-label={`Remove one ${bike.model}`} aria-disabled={quantity <= 1} onClick={() => cart.setQuantity(slug, quantity - 1)} className="aria-disabled:opacity-30">
                      <Minus aria-hidden className="size-4" />
                    </IconButton>
                    <span aria-live="polite" className="min-w-6 overflow-clip text-center tabular-nums">
                      <span key={quantity} className="inline-block animate-pop">
                        {quantity}
                      </span>
                    </span>
                    <IconButton aria-label={`Add one ${bike.model}`} aria-disabled={quantity >= MAX_QUANTITY} onClick={() => cart.setQuantity(slug, quantity + 1)} className="aria-disabled:opacity-30">
                      <Plus aria-hidden className="size-4" />
                    </IconButton>
                  </div>
                  <button type="button" onClick={() => cart.remove(slug)} aria-label={`Remove ${bike.model}`} className="min-h-11 px-1 text-[0.9375rem]">
                    <span className="link-line">Remove</span>
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <aside aria-label="Summary" className="col-span-full lg:sticky lg:top-[calc(var(--header)+1.5rem)] lg:col-span-4">
        <p className="display text-heading">{`${count} ${count === 1 ? "bike" : "bikes"}`}</p>
        <p className="mt-4 text-steel">This is a demonstration; no order or payment will be created.</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href="/checkout">Review selection</ButtonLink>
          <button type="button" onClick={cart.clear} className="min-h-11 font-medium">
            <span className="link-line">Clear cart</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
