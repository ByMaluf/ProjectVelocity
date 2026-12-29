import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { getBike } from "@/data/bikes";
import { EngineeringStory } from "./engineering-story";

export function Engineering() {
  const { features } = getBike("aero-vector");

  return (
    <section aria-labelledby="engineering-title" className="bg-graphite">
      <Reveal each className="shell pt-(--section) pb-14 lg:page-grid lg:items-end lg:pb-24">
        <h2 id="engineering-title" className="display text-display lg:col-span-8">
          Engineered for the ride.
        </h2>
        <p className="mt-5 text-lead text-steel lg:col-span-4 lg:mt-0">
          Look closer at the details that define the Aero Vector.
        </p>
      </Reveal>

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
