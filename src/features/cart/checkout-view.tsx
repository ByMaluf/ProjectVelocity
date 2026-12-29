"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import type { BikeSummary } from "@/lib/summary";
import { EmptyCart } from "./cart-view";
import { cart, useCart } from "./use-cart";

export function CheckoutView({ bikes }: { bikes: BikeSummary[] }) {
  const { lines } = useCart();
  const [done, setDone] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (done) confirmation.current?.focus();
  }, [done]);

  if (done) {
    return (
      <div className="border-t border-line py-16">
        <h2 ref={confirmation} tabIndex={-1} className="display text-display outline-none">
          Demo completed.
        </h2>
        <p className="mt-5 text-lead text-steel">No order has been placed.</p>
        <ButtonLink href="/bikes" className="mt-8">
          Back to the bikes
        </ButtonLink>
      </div>
    );
  }

  if (lines.length === 0) return <EmptyCart />;

  return (
    <div className="page-grid items-start gap-y-12">
      <ul className="col-span-full border-b border-line lg:col-span-7">
        {lines.map(({ slug, quantity }) => {
          const bike = bikes.find((item) => item.slug === slug);
          if (!bike) return null;
          return (
            <li key={slug} className="flex items-center gap-5 border-t border-line py-4">
              <Image src={bike.images.side.src} alt="" sizes="8rem" className="aspect-[3/2] w-28 shrink-0 rounded-sm object-cover" />
              <div className="flex-1">
                <h2 className="font-medium">{bike.name}</h2>
                <p className="text-sm text-steel">{bike.finish.name}</p>
              </div>
              <p>
                <span className="sr-only">Quantity: </span>
                <span aria-hidden>× </span>
                {quantity}
              </p>
            </li>
          );
        })}
      </ul>
      <div className="col-span-full lg:col-span-4 lg:col-start-9">
        <p className="text-lead">This is a demonstration; no order or payment will be created.</p>
        <p className="mt-3 text-steel">You will not be asked for a name, address, email or card.</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button
            onClick={() => {
              setDone(true);
              cart.clear();
            }}
          >
            Complete demo
          </Button>
          <Link href="/cart" className="link-line font-medium">
            Edit selection
          </Link>
        </div>
      </div>
    </div>
  );
}
