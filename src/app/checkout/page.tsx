import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageIntro } from "@/components/ui/page-intro";
import { BIKES } from "@/data/bikes";
import { CheckoutView } from "@/features/cart/checkout-view";
import { toSummary } from "@/lib/summary";

export const metadata: Metadata = {
  title: "Demo checkout",
  description: "Demo checkout. No order or payment will be created.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <PageTransition>
      <PageIntro title="Demo checkout" />
      <div className="shell pb-(--section)">
        <CheckoutView bikes={BIKES.map(toSummary)} />
      </div>
    </PageTransition>
  );
}
