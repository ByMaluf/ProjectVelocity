import Image from "next/image";
import Link from "next/link";
import { Drift } from "@/components/motion/drift";
import { Reveal } from "@/components/motion/reveal";
import { RiseText } from "@/components/motion/rise-text";
import { ArrowLink } from "@/components/ui/arrow-link";
import { STORIES } from "@/data/stories";
import { cn } from "@/lib/cn";

/** Two articles at different scales and offsets, rather than a card grid. */
const LAYOUT = [
  { item: "md:col-span-5 lg:col-span-7", ratio: "aspect-[4/3]", sizes: "(min-width: 64rem) 54vw, (min-width: 48rem) 60vw, 100vw", drift: 0 },
  { item: "md:col-span-3 md:mt-40 lg:col-span-4 lg:col-start-9", ratio: "aspect-[4/3] md:aspect-[5/6]", sizes: "(min-width: 48rem) 50vw, 100vw", drift: 3 },
];

export function StoriesTeaser() {
  return (
    <section aria-labelledby="stories-title" className="shell pb-(--section)">
      <div className="flex flex-col gap-3 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="stories-title" className="display text-heading">
            <RiseText>Stories in motion.</RiseText>
          </h2>
          <p className="mt-3 text-lead text-steel">Explore the thinking behind our different ways to ride.</p>
        </div>
        <ArrowLink href="/stories" className="self-start md:self-auto">
          Read the stories
        </ArrowLink>
      </div>

      <div className="page-grid mt-12 gap-y-14">
        {STORIES.map((story, index) => {
          const { item, ratio, sizes, drift } = LAYOUT[index % LAYOUT.length]!;
          return (
            <Drift key={story.slug} distance={drift} className={cn("col-span-full", item)}>
              <Link href={`/stories/${story.slug}`} className="group block">
                <Reveal as="span" variant="wipe" className={cn("block overflow-hidden rounded-lg", ratio)}>
                  <Image
                    src={story.teaser.src}
                    alt={story.teaser.alt}
                    sizes={sizes}
                    placeholder="blur"
                    className="h-full w-full object-cover transition-transform duration-700 ease-velocity hoverable:group-hover:scale-[1.03]"
                  />
                </Reveal>
                <h3 className="display mt-5 text-title">{story.title}</h3>
                <p className="mt-2 max-w-[28rem] text-steel">{story.excerpt}</p>
              </Link>
            </Drift>
          );
        })}
      </div>
    </section>
  );
}
