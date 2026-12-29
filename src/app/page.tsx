import type { Metadata } from "next";
import { Campaign } from "@/components/home/campaign";
import { Engineering } from "@/components/home/engineering";
import { Hero } from "@/components/home/hero";
import { Lineup } from "@/components/home/lineup";
import { Manifesto } from "@/components/home/manifesto";
import { StoriesTeaser } from "@/components/home/stories-teaser";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: canonical("/"),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Lineup />
      <Engineering />
      <Campaign />
      <Manifesto />
      <StoriesTeaser />
    </>
  );
}
