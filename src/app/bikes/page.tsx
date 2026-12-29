import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageIntro } from "@/components/ui/page-intro";
import { BIKES, CATEGORIES } from "@/data/bikes";
import { Catalog } from "@/features/catalog/catalog";
import { canonical } from "@/lib/site";
import { toSummary } from "@/lib/summary";

export const metadata: Metadata = {
  title: "Bikes",
  description: "Aero Vector, Trail Rift, Urban Flow and E-Line Pulse: four distinct machines, one philosophy.",
  alternates: canonical("/bikes"),
};

export default function BikesPage() {
  return (
    <PageTransition>
      <PageIntro title="All bikes" lead="Four distinct machines. One philosophy: built for motion." />
      <Catalog bikes={BIKES.map(toSummary)} categories={CATEGORIES.map(({ slug, label }) => ({ slug, label }))} />
    </PageTransition>
  );
}
