import Image from "next/image";
import Link from "next/link";
import { MORPH, SharedPhoto } from "@/components/motion/page-transition";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";
import styles from "./bike-card.module.css";

/** Proportion of the card photo. */
const FRAME = 4 / 3;

interface BikePhotoProps {
  bike: BikeSummary;
  sizes: string;
  eager: boolean;
}

/** Front three-quarter view, with the side profile behind the slash on hover and focus. */
function BikePhoto({ bike, sizes, eager }: BikePhotoProps) {
  const { side } = bike.images;
  return (
    <SharedPhoto name={`bike-${bike.slug}`}>
      <div className="relative overflow-hidden rounded-lg bg-graphite">
        <Image
          src={bike.images.front.src}
          alt={bike.images.front.alt}
          sizes={sizes}
          quality={82}
          placeholder="blur"
          loading={eager ? "eager" : "lazy"}
          className="aspect-[4/3] w-full object-cover"
        />
        <span aria-hidden className={cn(styles.second, side.src.width / side.src.height > FRAME && styles.wide)} style={{ backgroundImage: `url("${side.src.blurDataURL}")` }}>
          <Image src={side.src} alt="" fill sizes={sizes} quality={82} loading="lazy" fetchPriority="low" className="object-contain" />
        </span>
      </div>
    </SharedPhoto>
  );
}

export function BikeCard({ bike, sizes, eager = false }: Omit<BikePhotoProps, "eager"> & { eager?: boolean }) {
  return (
    <article className={cn("group relative", styles.card)}>
      <BikePhoto bike={bike} sizes={sizes} eager={eager} />
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h2 className="display text-heading">
            <Link
              href={`/bikes/${bike.slug}`}
              transitionTypes={MORPH}
              aria-label={bike.name}
              className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-lime"
            >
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
      <span aria-hidden className="mt-5 block h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-600 ease-velocity group-has-focus-visible:scale-x-100 hoverable:group-hover:scale-x-100" />
    </article>
  );
}

/** Used when a filter leaves one bike: a wide row instead of a half-empty grid. */
export function BikeFeature({ bike }: { bike: BikeSummary }) {
  return (
    <article className={cn("group relative page-grid items-end gap-y-6", styles.card)}>
      <div className="col-span-full lg:col-span-8">
        <BikePhoto bike={bike} sizes="(min-width: 64rem) 64vw, 100vw" eager />
      </div>
      <div className="col-span-full lg:col-span-4">
        <p className="text-steel">{bike.categoryLabel}</p>
        <h2 className="display mt-2 text-display">
          <Link href={`/bikes/${bike.slug}`} transitionTypes={MORPH} aria-label={bike.name} className="after:absolute after:inset-0">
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
