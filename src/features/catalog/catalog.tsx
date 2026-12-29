"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import type { CategorySlug } from "@/data/bikes";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";
import { BikeCard, BikeFeature } from "./bike-card";
import { filterBikes, readFilters, type CatalogFilters } from "./filter";

interface CatalogProps {
  bikes: BikeSummary[];
  categories: { slug: CategorySlug; label: string }[];
  category?: CategorySlug | null;
}

const chip =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-[0.9375rem] font-medium transition-colors duration-200";
const chipState = (active: boolean) =>
  active ? "border-white bg-white text-black" : "border-line-strong text-white hoverable:hover:border-white";
const field =
  "h-11 rounded-md border border-line-strong bg-black text-[0.9375rem] transition-colors duration-200 focus:border-lime focus:outline-none";

export function Catalog(props: CatalogProps) {
  // Prerendered HTML shows the unfiltered list; the query string applies after hydration.
  const unfiltered = readFilters(new URLSearchParams(), props.category ?? null);
  return (
    <Suspense fallback={<CatalogView {...props} filters={unfiltered} />}>
      <CatalogFromUrl {...props} />
    </Suspense>
  );
}

function CatalogFromUrl(props: CatalogProps) {
  const params = useSearchParams();
  const pathname = usePathname();
  const filters = readFilters(new URLSearchParams(params), props.category ?? null);

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const query = next.toString();
    // Shallow update: Next keeps useSearchParams in sync with the History API.
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  };

  return <CatalogView {...props} filters={filters} query={params.toString()} onChange={update} />;
}

function CatalogView({
  bikes,
  categories,
  filters,
  query = "",
  onChange,
}: CatalogProps & { filters: CatalogFilters; query?: string; onChange?: (changes: Record<string, string | null>) => void }) {
  const results = filterBikes(bikes, filters);
  const suffix = query ? `?${query}` : "";
  const links: { slug: CategorySlug | null; label: string; href: Route }[] = [
    { slug: null, label: "All", href: `/bikes${suffix}` as Route },
    ...categories.map(({ slug, label }) => ({ slug, label, href: `/bikes/${slug}${suffix}` as Route })),
  ];
  const only = results.length === 1 ? results[0] : undefined;

  return (
    <div className="shell pb-(--section)">
      <div className="flex flex-col gap-5 border-y border-line py-5 xl:flex-row xl:items-center xl:justify-between">
        <nav aria-label="Bike categories" className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {links.map(({ slug, label, href }) => (
            <Link key={label} href={href} scroll={false} aria-current={filters.category === slug ? "page" : undefined} className={cn(chip, chipState(filters.category === slug))}>
              {label}
            </Link>
          ))}
        </nav>

        <form role="search" data-js-only onSubmit={(event) => event.preventDefault()} className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-52 flex-1 xl:flex-none">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-steel" />
            <input
              type="search"
              aria-label="Search bikes"
              placeholder="Search bikes"
              autoComplete="off"
              value={filters.query}
              onChange={(event) => onChange?.({ q: event.target.value })}
              className={cn(field, "w-full pr-3 pl-10 placeholder:text-steel")}
            />
          </div>
          <select aria-label="Frame material" value={filters.material ?? ""} onChange={(event) => onChange?.({ material: event.target.value })} className={cn(field, "px-3")}>
            <option value="">All materials</option>
            <option value="carbon">Carbon</option>
            <option value="aluminum">Aluminum</option>
          </select>
          <select aria-label="Sort by" value={filters.sort} onChange={(event) => onChange?.({ sort: event.target.value === "line" ? null : event.target.value })} className={cn(field, "px-3")}>
            <option value="line">Line order</option>
            <option value="az">Name, A to Z</option>
            <option value="za">Name, Z to A</option>
          </select>
        </form>
      </div>

      <p role="status" className="sr-only">
        {`${results.length} ${results.length === 1 ? "bike" : "bikes"} shown`}
      </p>

      <div className="mt-10">
        {only ? (
          <BikeFeature bike={only} />
        ) : results.length > 0 ? (
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-y-20">
            {results.map((bike, index) => (
              <BikeCard key={bike.slug} bike={bike} eager={index < 2} sizes="(min-width: 48rem) 48vw, 100vw" />
            ))}
          </div>
        ) : (
          <div className="py-20">
            <h2 className="display text-heading">No bikes match.</h2>
            <p className="mt-4 max-w-[30rem] text-steel">Try another term, or clear the search and material filters.</p>
            <Button className="mt-8" variant="secondary" onClick={() => onChange?.({ q: null, material: null, sort: null })}>
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
