import { RiseText } from "@/components/motion/rise-text";
import { SectionEdge } from "@/components/motion/section-edge";
import { ArrowLink } from "@/components/ui/arrow-link";
import { BIKES } from "@/data/bikes";
import { toSummary } from "@/lib/summary";
import { LineupCarousel } from "./lineup-carousel";
import { LineupTabs } from "./lineup-tabs";

export function Lineup() {
  const bikes = BIKES.map(toSummary);

  return (
    <section id="lineup" aria-labelledby="lineup-title" className="relative isolate z-1 bg-black pt-[clamp(4rem,8vw,7rem)] pb-(--section)">
      <SectionEdge pivot="left" tone="black" />
      <div className="shell flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="lineup-title" className="display text-heading">
            <RiseText>Find your line.</RiseText>
          </h2>
          <p className="mt-3 text-lead text-steel">Four distinct machines. One philosophy: built for motion.</p>
        </div>
        <ArrowLink href="/bikes" className="self-start md:self-auto">
          View all bikes
        </ArrowLink>
      </div>
      <LineupTabs bikes={bikes} />
      <LineupCarousel bikes={bikes} />
    </section>
  );
}
