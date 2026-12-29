"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { iconButtonClass } from "@/components/ui/icon-button";
import { useCart } from "@/features/cart/use-cart";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" aria-label={count ? `Cart, ${count} ${count === 1 ? "bike" : "bikes"}` : "Cart, empty"} className={iconButtonClass}>
      <ShoppingBag aria-hidden className="size-5" strokeWidth={1.75} />
      {count > 0 && (
        <span
          key={count}
          aria-hidden
          className="animate-pop absolute top-1 right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-lime px-1 text-[0.6875rem] leading-none font-bold text-black tabular-nums"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
