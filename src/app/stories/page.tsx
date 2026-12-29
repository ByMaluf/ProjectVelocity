import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MORPH, PageTransition, SharedPhoto } from "@/components/motion/page-transition";
import { PageIntro } from "@/components/ui/page-intro";
import { STORIES } from "@/data/stories";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Stories",
  description: "The thinking behind our different ways to ride.",
  alternates: canonical("/stories"),
};

export default function StoriesPage() {
  return (
    <PageTransition>
      <PageIntro title="Stories in motion." lead="Explore the thinking behind our different ways to ride." />
      <div className="grid gap-y-20 pb-(--section) lg:gap-y-28">
        {STORIES.map((story, index) => (
          <article key={story.slug} className="group relative">
            <SharedPhoto name={`story-${story.slug}`}>
              <div className="relative h-[clamp(20rem,min(72svh,150vw),48rem)] overflow-hidden">
                <Image
                  src={story.cover.src}
                  alt={story.cover.alt}
                  fill
                  sizes="(min-aspect-ratio: 4/3) 100vw, 160vw"
                  quality={82}
                  placeholder="blur"
                  loading={index === 0 ? "eager" : "lazy"}
                  style={{ objectPosition: story.coverPosition }}
                  className="object-cover transition-transform duration-900 ease-velocity hoverable:group-hover:scale-[1.015]"
                />
                <div className="absolute -inset-px bg-linear-to-t from-black to-transparent to-45%" />
              </div>
            </SharedPhoto>
            <div className="shell relative -mt-16 lg:page-grid lg:-mt-24 lg:items-end">
              <h2 className="display text-display lg:col-span-7">
                <Link href={`/stories/${story.slug}`} transitionTypes={MORPH} className="after:absolute after:inset-0">
                  {story.title}
                </Link>
              </h2>
              <p className="mt-4 text-lead text-white/85 lg:col-span-4 lg:col-start-9 lg:mt-0">{story.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </PageTransition>
  );
}
