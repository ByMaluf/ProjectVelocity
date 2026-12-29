import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { getBike } from "@/data/bikes";
import { findStory, STORIES } from "@/data/stories";
import { cn } from "@/lib/cn";
import { canonical } from "@/lib/site";
import { socialImage } from "@/lib/social-image";

export const dynamicParams = false;

export function generateStaticParams() {
  return STORIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = findStory(slug);
  return story
    ? { title: story.title, description: story.excerpt, alternates: canonical(`/stories/${slug}`), openGraph: { type: "article", title: story.title, description: story.excerpt, images: [socialImage(story.bike)] } }
    : {};
}

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();

  const bike = getBike(story.bike);
  const next = STORIES.find((other) => other.slug !== story.slug);

  return (
    <article>
      <header className="relative">
        <div className="relative h-[clamp(24rem,82svh,56rem)] overflow-hidden">
          <Image src={story.cover.src} alt={story.cover.alt} fill preload quality={82} placeholder="blur" sizes="(min-aspect-ratio: 4/3) 100vw, 170vw" className="object-cover" style={{ objectPosition: story.coverPosition }} />
          <div className="absolute inset-0 bg-linear-to-b from-black/70 to-transparent to-25%" />
          <div className="absolute -inset-px bg-linear-to-t from-black from-3% to-transparent to-55%" />
        </div>
        <div className="shell relative -mt-28 lg:-mt-40">
          <h1 className="display text-[clamp(4rem,2rem+9vw,12rem)] leading-[0.82]">{story.title}</h1>
        </div>
      </header>

      <div className="shell page-grid pt-10 lg:pt-14">
        <p className="col-span-full text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-[1.4] lg:col-span-8">{story.lead}</p>
      </div>

      <div className="grid gap-y-20 py-(--section) lg:gap-y-32">
        {story.sections.map((section, index) => (
          <Reveal as="section" key={section.heading} className="shell page-grid items-end gap-y-8">
            {section.image && (
              <Image
                src={section.image.src}
                alt={section.image.alt}
                sizes="(min-width: 64rem) 58vw, 100vw"
                quality={82}
                placeholder="blur"
                className={cn("col-span-full h-auto w-full rounded-lg lg:col-span-7", index % 2 === 1 && "lg:order-2 lg:col-start-6")}
              />
            )}
            <div className={cn("col-span-full", section.image ? "lg:col-span-4" : "lg:col-span-7 lg:col-start-6", section.image && index % 2 === 0 && "lg:col-start-9")}>
              <h2 className="display text-heading">{section.heading}</h2>
              <p className="mt-4 text-white/85">{section.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <footer className="border-t border-line">
        <div className="shell flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between lg:py-24">
          <div>
            <h2 className="display text-heading">{bike.name}</h2>
            <p className="mt-3 text-steel">{bike.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/bikes/${bike.slug}`}>Explore {bike.model}</ButtonLink>
            {next && (
              <Link href={`/stories/${next.slug}`} className="link-line font-medium">
                Next: {next.title}
              </Link>
            )}
          </div>
        </div>
      </footer>
    </article>
  );
}
