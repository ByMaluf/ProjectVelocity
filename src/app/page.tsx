import type { Metadata } from "next";
import { Campaign } from "@/components/home/campaign";
import { Engineering } from "@/components/home/engineering";
import { Hero } from "@/components/home/hero";
import { Lineup } from "@/components/home/lineup";
import { Manifesto } from "@/components/home/manifesto";
import { StoriesTeaser } from "@/components/home/stories-teaser";
import { PageTransition } from "@/components/motion/page-transition";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: canonical("/"),
};

export default function HomePage() {
  return (
    <PageTransition className="overflow-x-clip">
      {/* The hero is held for as long as this block lasts, while the lineup rises over it. */}
      <div className="relative isolate">
        <Hero />
        <Lineup />
      </div>
      <Engineering />
      <Campaign />
      <Manifesto />
      <StoriesTeaser />
    </PageTransition>
  );
}
