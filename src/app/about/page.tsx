import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageIntro } from "@/components/ui/page-intro";
import { Signature } from "@/components/ui/signature";
import { BIKES } from "@/data/bikes";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Velocity is a fictional premium bicycle manufacturer, created as a frontend and motion design portfolio project.",
  alternates: canonical("/about"),
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageIntro title="Built for Motion." />

      <section aria-label="The idea" className="shell page-grid gap-y-6 pb-(--section)">
        <p className="col-span-full text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] leading-[1.35] lg:col-span-8">
          Four distinct riding identities share a commitment to clarity, purposeful engineering aesthetics and modern digital
          experiences.
        </p>
      </section>

      <section aria-labelledby="lines-title">
        <h2 id="lines-title" className="sr-only">
          The four lines
        </h2>
        <ul>
          {BIKES.map((bike) => (
            <li key={bike.slug} className="border-t border-line">
              <Link href={`/bikes/${bike.slug}`} className="group block transition-colors duration-300 hoverable:hover:bg-graphite">
                <Reveal className="shell page-grid items-center gap-y-5 py-8 lg:py-6">
                  <h3 className="display col-span-full text-display md:col-span-4 lg:col-span-5">{bike.line}</h3>
                  <p className="col-span-full max-w-[26rem] text-white/80 md:col-span-4 lg:col-span-4">
                    {bike.tagline} {bike.description}
                  </p>
                  <span className="col-span-full overflow-hidden rounded-md lg:col-span-3">
                    <Image
                      src={bike.images.side.src}
                      alt={bike.images.side.alt}
                      sizes="(min-width: 64rem) 24vw, 100vw"
                      placeholder="blur"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-velocity hoverable:group-hover:scale-[1.04]"
                    />
                  </span>
                </Reveal>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="project-title" className="bg-graphite">
        <div className="shell section-y page-grid gap-y-8">
          <h2 id="project-title" className="display col-span-full text-heading lg:col-span-5">
            A concept, openly.
          </h2>
          <div className="col-span-full lg:col-span-6 lg:col-start-7">
            <p className="text-lead">
              Velocity is a fictional premium bicycle manufacturer. This is a frontend, UI/UX and motion design portfolio
              project, not a real retailer.
            </p>
            <p className="mt-5 text-steel">
              The bikes, photographs and specifications were created for the project. Figures are nominal. The cart and checkout
              are demonstrations: nothing is sold, shipped or charged.
            </p>
            <Signature className="mt-6" />
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href="/bikes">Explore bikes</ButtonLink>
              <Link href="/privacy" className="link-line font-medium">
                What this site stores
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
