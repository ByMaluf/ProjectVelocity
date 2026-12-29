import Link from "next/link";
import { BIKES } from "@/data/bikes";
import { toSummary } from "@/lib/summary";
import { LineupCarousel } from "./lineup-carousel";
import { LineupTabs } from "./lineup-tabs";

export function Lineup() {
  const bikes = BIKES.map(toSummary);

  return (
    <section id="lineup" aria-labelledby="lineup-title" className="pt-[clamp(4rem,8vw,7rem)] pb-(--section)">
      <div className="shell flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="lineup-title" className="display text-heading">
            Find your line.
          </h2>
          <p className="mt-3 text-lead text-steel">Four distinct machines. One philosophy: built for motion.</p>
        </div>
        <Link href="/bikes" className="link-line self-start font-medium md:self-auto">
          View all bikes
        </Link>
      </div>
      <LineupTabs bikes={bikes} />
      <LineupCarousel bikes={bikes} />
    </section>
  );
}
