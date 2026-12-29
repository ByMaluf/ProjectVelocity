"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { BikeSlug } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { cart } from "./use-cart";

const label = "[grid-area:1/1] transition-transform duration-400 ease-velocity";

export function AddToCart({ slug, model }: { slug: BikeSlug; model: string }) {
  const [added, setAdded] = useState(0);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setConfirming(false), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <>
      <Button
        data-js-only
        onClick={() => {
          cart.add(slug);
          setAdded((times) => times + 1);
          setConfirming(true);
        }}
      >
        {/* The label turns to a confirmation and back; the button keeps its name and size. */}
        <span className="grid overflow-clip">
          <span className={cn(label, confirming && "-translate-y-[130%]")}>Add to demo cart</span>
          <span aria-hidden className={cn(label, "flex items-center justify-center gap-2", !confirming && "translate-y-[130%]")}>
            <Check className="size-4.5" strokeWidth={2.25} />
            Added
          </span>
        </span>
      </Button>
      <p role="status" className="basis-full text-[0.9375rem] empty:hidden">
        {added > 0 && (
          <span key={added} className="animate-menu inline-block">
            {model} added.{" "}
            <Link href="/cart" className="link-line font-medium">
              View your selection
            </Link>
          </span>
        )}
      </p>
    </>
  );
}
