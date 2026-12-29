"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { BikeSlug } from "@/lib/assets";
import { cart } from "./use-cart";

export function AddToCart({ slug, model }: { slug: BikeSlug; model: string }) {
  const [added, setAdded] = useState(0);

  return (
    <>
      <Button
        data-js-only
        onClick={() => {
          cart.add(slug);
          setAdded((times) => times + 1);
        }}
      >
        Add to demo cart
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
