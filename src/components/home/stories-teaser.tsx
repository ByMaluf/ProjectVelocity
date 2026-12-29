import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { STORIES } from "@/data/stories";
import { cn } from "@/lib/cn";

/** Two articles at different scales and offsets, rather than a card grid. */
const LAYOUT = [
  { item: "md:col-span-5 lg:col-span-7", ratio: "aspect-[4/3]", sizes: "(min-width: 64rem) 54vw, (min-width: 48rem) 60vw, 100vw" },
  { item: "md:col-span-3 md:mt-40 lg:col-span-4 lg:col-start-9", ratio: "aspect-[4/3] md:aspect-[5/6]", sizes: "(min-width: 48rem) 50vw, 100vw" },
];

export function StoriesTeaser() {
  return (
    <section aria-labelledby="stories-title" className="shell pb-(--section)">
      <div className="flex flex-col gap-3 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="stories-title" className="display text-heading">
            Stories in motion.
          </h2>
          <p className="mt-3 text-lead text-steel">Explore the thinking behind our different ways to ride.</p>
        </div>
        <Link href="/stories" className="link-line self-start font-medium md:self-auto">
          Read the stories
        </Link>
      </div>

      <div className="page-grid mt-12 gap-y-14">
        {STORIES.map((story, index) => {
          const { item, ratio, sizes } = LAYOUT[index % LAYOUT.length]!;
          return (
            <Reveal key={story.slug} className={cn("col-span-full", item)}>
              <Link href={`/stories/${story.slug}`} className="group block">
                <span className={cn("block overflow-hidden rounded-lg", ratio)}>
                  <Image
                    src={story.teaser.src}
                    alt={story.teaser.alt}
                    sizes={sizes}
                    placeholder="blur"
                    className="h-full w-full object-cover transition-transform duration-700 ease-velocity hoverable:group-hover:scale-[1.03]"
                  />
                </span>
                <h3 className="display mt-5 text-title">{story.title}</h3>
                <p className="mt-2 max-w-[28rem] text-steel">{story.excerpt}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
