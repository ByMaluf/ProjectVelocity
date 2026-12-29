import { Reveal } from "@/components/motion/reveal";
import { RiseText } from "@/components/motion/rise-text";
import { SectionEdge } from "@/components/motion/section-edge";
import { ButtonLink } from "@/components/ui/button";
import { getBike } from "@/data/bikes";
import { EngineeringStory } from "./engineering-story";

export function Engineering() {
  const { features } = getBike("aero-vector");

  return (
    <section aria-labelledby="engineering-title" className="relative isolate z-1 bg-graphite">
      <SectionEdge pivot="right" tone="graphite" />
      <div className="shell pt-(--section) pb-14 lg:page-grid lg:items-end lg:pb-24">
        <h2 id="engineering-title" className="display text-display lg:col-span-8">
          <RiseText>Engineered for the ride.</RiseText>
        </h2>
        <Reveal delay={0.15} className="mt-5 lg:col-span-4 lg:mt-0">
          <p className="text-lead text-steel">Look closer at the details that define the Aero Vector.</p>
        </Reveal>
      </div>

      <EngineeringStory chapters={features} />

      <div className="shell flex flex-wrap gap-3 pt-12 pb-(--section) lg:pt-20">
        <ButtonLink href="/bikes/aero-vector">Explore Vector</ButtonLink>
        <ButtonLink href="/technology" variant="secondary">
          Explore technology
        </ButtonLink>
      </div>
    </section>
  );
}
