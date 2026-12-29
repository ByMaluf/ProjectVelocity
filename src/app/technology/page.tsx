import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { RiseText } from "@/components/motion/rise-text";
import { ButtonLink } from "@/components/ui/button";
import { PageIntro } from "@/components/ui/page-intro";
import { TECHNOLOGY } from "@/data/technology";
import { cn } from "@/lib/cn";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Technology",
  description: "Frame design, control, braking, transmission and integrated assist across the four Velocity bikes.",
  alternates: canonical("/technology"),
};

/** Column spans by number of photos, so each system gets its own rhythm. */
const SPANS: Record<number, string[]> = {
  1: ["lg:col-span-12"],
  2: ["lg:col-span-7", "lg:col-span-5"],
  3: ["lg:col-span-12", "lg:col-span-6", "lg:col-span-6"],
  4: ["lg:col-span-6", "lg:col-span-6", "lg:col-span-6", "lg:col-span-6"],
};

export default function TechnologyPage() {
  return (
    <PageTransition>
      <PageIntro title="Details define the ride." lead="Five systems, seen across four bikes. Figures are nominal concept specifications.">
        <nav aria-label="Systems" className="mt-10">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {TECHNOLOGY.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center">
                  <span className="link-line font-medium">{title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      {TECHNOLOGY.map((system, systemIndex) => (
        <section
          key={system.id}
          id={system.id}
          aria-labelledby={`${system.id}-title`}
          className={cn("scroll-mt-(--header)", systemIndex % 2 === 1 && "bg-graphite")}
        >
          <div className="shell section-y">
            <div className="lg:page-grid lg:items-end">
              <h2 id={`${system.id}-title`} className="display text-display lg:col-span-7">
                <RiseText>{system.title}</RiseText>
              </h2>
              <p className="mt-4 text-lead text-steel lg:col-span-4 lg:col-start-9 lg:mt-0">{system.body}</p>
            </div>
            <ul className="page-grid mt-12 gap-y-12">
              {system.entries.map((item, index) => {
                const span = SPANS[system.entries.length]?.[index] ?? "lg:col-span-6";
                const wide = span.endsWith("12");
                return (
                  <li key={item.bike} className={cn("col-span-full md:col-span-4", wide && "md:col-span-8", span)}>
                    <Link href={`/bikes/${item.bike}`} className="group block">
                      <Reveal as="span" variant="wipe" className={cn("block overflow-hidden rounded-lg", wide ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3] lg:aspect-auto lg:h-[clamp(20rem,34vw,36rem)]")}>
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          sizes={wide ? "(min-width: 90rem) 90rem, 100vw" : "(min-width: 48rem) 50vw, 100vw"}
                          quality={82}
                          placeholder="blur"
                          className="h-full w-full object-cover transition-transform duration-700 ease-velocity hoverable:group-hover:scale-[1.025]"
                        />
                      </Reveal>
                      <span className="mt-4 block text-sm text-steel">{item.model}</span>
                      <h3 className="display mt-1 text-title">{item.title}</h3>
                      <p className="mt-2 max-w-[30rem] text-white/80">{item.body}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="shell section-y flex flex-col items-start gap-8 border-t border-line md:flex-row md:items-end md:justify-between">
        <h2 className="display text-heading">See the whole bike.</h2>
        <ButtonLink href="/bikes">Explore bikes</ButtonLink>
      </section>
    </PageTransition>
  );
}
