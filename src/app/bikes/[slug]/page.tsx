import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/bike/product-page";
import { PageTransition } from "@/components/motion/page-transition";
import { PageIntro } from "@/components/ui/page-intro";
import { BIKES, CATEGORIES, findBike, findCategory } from "@/data/bikes";
import { Catalog } from "@/features/catalog/catalog";
import { canonical } from "@/lib/site";
import { socialImage } from "@/lib/social-image";
import { toSummary } from "@/lib/summary";

/** Serves both /bikes/<model> and /bikes/<category>. Anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return [...BIKES, ...CATEGORIES].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/bikes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const alternates = canonical(`/bikes/${slug}`);

  const bike = findBike(slug);
  if (bike) {
    return {
      title: bike.name,
      description: `${bike.tagline} ${bike.description}`,
      alternates,
      openGraph: { title: bike.name, description: bike.tagline, images: [socialImage(bike.slug)] },
    };
  }
  const category = findCategory(slug);
  return category ? { title: category.title, description: category.description, alternates } : {};
}

export default async function BikeOrCategoryPage({ params }: PageProps<"/bikes/[slug]">) {
  const { slug } = await params;

  const bike = findBike(slug);
  if (bike)
    return (
      <PageTransition>
        <ProductPage bike={bike} />
      </PageTransition>
    );

  const category = findCategory(slug);
  if (!category) notFound();

  return (
    <PageTransition>
      <PageIntro title={category.title} lead={category.description} />
      <Catalog bikes={BIKES.map(toSummary)} categories={CATEGORIES.map(({ slug, label }) => ({ slug, label }))} category={category.slug} />
    </PageTransition>
  );
}
