import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Finish } from "@/components/ui/swatch";
import { BIKES, findCategory, type Bike } from "@/data/bikes";
import { AddToCart } from "@/features/cart/add-to-cart";
import { cn } from "@/lib/cn";
import { ProductGallery } from "./product-gallery";
import styles from "./product-page.module.css";

export function ProductPage({ bike }: { bike: Bike }) {
  const category = findCategory(bike.category);
  const others = BIKES.filter(({ slug }) => slug !== bike.slug);

  return (
    <>
      <section className={styles.hero} aria-labelledby="product-title">
        <div className={styles.photo}>
          <Image
            src={bike.images.front.src}
            alt={bike.images.front.alt}
            preload
            quality={90}
            placeholder="blur"
            sizes="(min-width: 64rem) 66vw, 100vw"
          />
        </div>
        <div className={styles.copy}>
          <nav aria-label="Breadcrumb" className="text-sm text-steel">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/bikes" className="inline-flex min-h-8 items-center hoverable:hover:text-white">
                  Bikes
                </Link>
              </li>
              {category && (
                <li className="before:mr-2 before:content-['/']">
                  <Link href={`/bikes/${category.slug}`} className="inline-flex min-h-8 items-center hoverable:hover:text-white">
                    {category.label}
                  </Link>
                </li>
              )}
              <li aria-current="page" className="text-white before:mr-2 before:text-steel before:content-['/']">
                {bike.model}
              </li>
            </ol>
          </nav>

          <h1 id="product-title" className="mt-4">
            <span className="block text-lead font-medium">Velocity {bike.line}</span>
            <span className={cn("display block", styles.model)}>{bike.model}</span>
          </h1>
          <p className="mt-6 text-lead font-medium">{bike.tagline}</p>
          <p className="mt-2 max-w-[26rem] text-white/75">{bike.description}</p>

          <p className="mt-6 text-[0.9375rem]">
            <span className="sr-only">Finish: </span>
            <Finish {...bike.finish} />
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <AddToCart slug={bike.slug} model={bike.model} />
            <a href="#specifications" className="link-line order-1 font-medium">
              View specifications
            </a>
          </div>
        </div>
      </section>

      <ProductGallery images={bike.images.gallery} name={bike.model} />

      <section aria-labelledby="features-title" className="section-y">
        <h2 id="features-title" className="sr-only">
          Features
        </h2>
        <div className="grid gap-y-20 lg:gap-y-36">
          {bike.features.map((feature, index) => (
            <Reveal key={feature.id} className="shell page-grid items-center gap-y-7">
              <div className={cn("col-span-full -mx-(--gutter) md:mx-0 lg:col-span-8", index % 2 === 1 && "lg:order-2")}>
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  sizes="(min-width: 64rem) 64vw, 100vw"
                  quality={82}
                  placeholder="blur"
                  className="max-h-[80svh] w-full object-cover md:rounded-lg"
                />
              </div>
              <div className="col-span-full lg:col-span-4">
                <h3 className="display text-heading">{feature.title}</h3>
                <p className="mt-4 max-w-[28rem] text-white/80">{feature.body}</p>
                <p className="mt-4 font-medium">{feature.fact}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="specifications" aria-labelledby="specs-title" className="scroll-mt-(--header) bg-graphite">
        <div className="shell section-y page-grid gap-y-10">
          <div className="col-span-full lg:col-span-4">
            <h2 id="specs-title" className="display text-heading">
              Specifications
            </h2>
            <p className="mt-4 max-w-[22rem] text-steel">
              Concept specification. Figures are nominal and describe a fictional product.
            </p>
          </div>
          <div className="col-span-full grid gap-x-6 gap-y-12 md:grid-cols-2 lg:col-span-8">
            {bike.specs.map((group) => (
              <div key={group.title}>
                <h3 className="display text-title">{group.title}</h3>
                <dl className="mt-4">
                  {group.rows.map((row) => (
                    <div key={row.label} className="grid grid-cols-[8rem_1fr] gap-4 border-t border-line py-3 text-[0.9375rem]">
                      <dt className="text-steel">{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="others-title" className="shell section-y">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 id="others-title" className="display text-heading">
            Other ways to ride
          </h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/bike-finder" variant="secondary">
              Find your ride
            </ButtonLink>
            <ButtonLink href="/technology" variant="secondary">
              Explore technology
            </ButtonLink>
          </div>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug}>
              <Link href={`/bikes/${other.slug}`} className="group block">
                <span className="block overflow-hidden rounded-lg">
                  <Image
                    src={other.images.side.src}
                    alt=""
                    sizes="(min-width: 48rem) 32vw, 100vw"
                    placeholder="blur"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-velocity hoverable:group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="display text-title">{other.model}</span>
                  <span className="text-sm text-steel">{other.categoryLabel}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
