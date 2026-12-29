import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageIntro } from "@/components/ui/page-intro";
import { BIKES } from "@/data/bikes";
import { CartView } from "@/features/cart/cart-view";
import { toSummary } from "@/lib/summary";

export const metadata: Metadata = {
  title: "Your selection",
  description: "Demo cart. No order or payment will be created.",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <PageTransition>
      <PageIntro title="Your selection" />
      <div className="shell pb-(--section)">
        <CartView bikes={BIKES.map(toSummary)} />
      </div>
    </PageTransition>
  );
}
