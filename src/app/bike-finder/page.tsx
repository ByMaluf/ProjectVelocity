import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { BIKES } from "@/data/bikes";
import { FinderWizard } from "@/features/finder/finder-wizard";
import { canonical } from "@/lib/site";
import { toSummary } from "@/lib/summary";

export const metadata: Metadata = {
  title: "Find your ride",
  description: "Three questions to find the Velocity that matches how you ride.",
  alternates: canonical("/bike-finder"),
};

export default function BikeFinderPage() {
  return (
    <PageTransition>
      <h1 className="sr-only">Find your ride</h1>
      <noscript>
        <p className="shell pt-32 text-lead">
          The finder needs JavaScript. You can <Link href="/bikes" className="underline">compare all four bikes</Link> instead.
        </p>
      </noscript>
      <div data-js-only>
        <FinderWizard bikes={BIKES.map(toSummary)} />
      </div>
    </PageTransition>
  );
}
