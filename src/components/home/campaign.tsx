import Image from "next/image";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { getCampaign } from "@/lib/assets";
import { CampaignLandscape } from "./campaign-landscape";

export function Campaign() {
  const action = getCampaign("trail-action");

  return (
    // `clip`, not `hidden`: a hidden box is a scroll container and would stop the scroll timelines inside.
    <section aria-labelledby="campaign-title" className="relative overflow-clip">
      <CampaignLandscape image={getCampaign("trail-landscape")} titleId="campaign-title" />

      <div className="shell page-grid relative z-10 gap-y-10 pt-10 pb-(--section) lg:-mt-[9vw] lg:pt-0">
        <Reveal as="figure" variant="wipe" className="col-span-full -mx-(--gutter) md:col-span-8 md:mx-0 lg:col-span-7">
          <Image
            src={action.src}
            alt={action.alt}
            sizes="(min-width: 64rem) 56vw, 100vw"
            placeholder="blur"
            className="w-full md:rounded-lg"
          />
        </Reveal>
        <Reveal each className="col-span-full self-end md:col-span-6 lg:col-span-4 lg:col-start-9">
          <p className="text-lead">
            Progress is not always a straight line. The Trail Rift meets changing terrain with a full-suspension trail design.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <ButtonLink href="/bikes/trail-rift">Explore Rift</ButtonLink>
            </Magnetic>
            <ArrowLink href="/stories/beyond-the-road">Read the story</ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
