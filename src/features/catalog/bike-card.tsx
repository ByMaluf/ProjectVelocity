import Image from "next/image";
import Link from "next/link";
import type { BikeSummary } from "@/lib/summary";

export function BikeCard({ bike, sizes, eager = false }: { bike: BikeSummary; sizes: string; eager?: boolean }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-lg bg-graphite">
        <Image
          src={bike.images.front.src}
          alt={bike.images.front.alt}
          sizes={sizes}
          quality={82}
          placeholder="blur"
          loading={eager ? "eager" : "lazy"}
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-velocity hoverable:group-hover:scale-[1.025]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h2 className="display text-heading">
            <Link href={`/bikes/${bike.slug}`} aria-label={bike.name} className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-lime">
              {bike.model}
            </Link>
          </h2>
          <p className="mt-2 text-steel">{bike.categoryLabel}</p>
        </div>
        <p className="pt-1 text-right">
          <span className="display block text-title">{bike.signature.value}</span>
          <span className="mt-1 block text-sm text-steel">{bike.signature.label}</span>
        </p>
      </div>
    </article>
  );
}

/** Used when a filter leaves one bike: a wide row instead of a half-empty grid. */
export function BikeFeature({ bike }: { bike: BikeSummary }) {
  return (
    <article className="group relative page-grid items-end gap-y-6">
      <div className="col-span-full overflow-hidden rounded-lg bg-graphite lg:col-span-8">
        <Image
          src={bike.images.front.src}
          alt={bike.images.front.alt}
          sizes="(min-width: 64rem) 64vw, 100vw"
          quality={82}
          placeholder="blur"
          loading="eager"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-velocity hoverable:group-hover:scale-[1.02]"
        />
      </div>
      <div className="col-span-full lg:col-span-4">
        <p className="text-steel">{bike.categoryLabel}</p>
        <h2 className="display mt-2 text-display">
          <Link href={`/bikes/${bike.slug}`} aria-label={bike.name} className="after:absolute after:inset-0">
            {bike.model}
          </Link>
        </h2>
        <p className="mt-4 text-lead">{bike.description}</p>
        <p className="mt-6">
          <span className="display block text-title">{bike.signature.value}</span>
          <span className="mt-1 block text-sm text-steel">{bike.signature.label}</span>
        </p>
      </div>
    </article>
  );
}
