"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useEffectEvent, useRef } from "react";
import { FILTER } from "@/components/motion/page-transition";
import { Button } from "@/components/ui/button";
import type { CategorySlug } from "@/data/bikes";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";
import { useFlip } from "@/lib/use-flip";
import { BikeCard, BikeFeature } from "./bike-card";
import { filterBikes, readFilters } from "./filter";
import { RouterEcho, useSearchState } from "./use-search-state";

interface CatalogProps {
  bikes: BikeSummary[];
  categories: { slug: CategorySlug; label: string }[];
  category?: CategorySlug | null;
}

const chip =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-[0.9375rem] font-medium transition-[color,background-color,border-color,scale] duration-200 active:scale-[0.97]";
const chipState = (active: boolean) =>
  active ? "border-white bg-white text-black" : "border-line-strong text-white hoverable:hover:border-white";
const fieldClass =
  "h-11 rounded-md border border-line-strong bg-black text-[0.9375rem] transition-colors duration-200 focus:border-lime focus:outline-none";

export function Catalog({ bikes, categories, category = null }: CatalogProps) {
  const pathname = usePathname();
  const { state, search } = useSearchState(pathname);
  const filters = readFilters(new URLSearchParams(search), category);
  const field = useRef<HTMLInputElement>(null);

  const update = (changes: Record<string, string | null>, options?: { defer: boolean }) => {
    const next = new URLSearchParams(state.get());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const query = next.toString();
    state.set(query ? `?${query}` : "", options);
  };

  // Text typed before hydration is already in the field, but React never saw it.
  const adoptTyped = useEffectEvent(() => {
    const typed = field.current?.value;
    if (typed && typed !== filters.query) update({ q: typed });
  });
  useEffect(() => adoptTyped(), []);

  const results = filterBikes(bikes, filters);
  const list = useRef<HTMLDivElement>(null);
  useFlip(list, results.map(({ slug }) => slug).join());

  const links: { slug: CategorySlug | null; label: string; href: Route }[] = [
    { slug: null, label: "All", href: `/bikes${search}` as Route },
    ...categories.map(({ slug, label }) => ({ slug, label, href: `/bikes/${slug}${search}` as Route })),
  ];
  const only = results.length === 1 ? results[0] : undefined;

  return (
    <div className="shell pb-(--section)">
      <Suspense fallback={null}>
        <RouterEcho state={state} />
      </Suspense>

      <div className="flex flex-col gap-5 border-y border-line py-5 xl:flex-row xl:items-center xl:justify-between">
        <nav aria-label="Bike categories" className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {links.map(({ slug, label, href }) => (
            <Link key={label} href={href} scroll={false} transitionTypes={FILTER} aria-current={filters.category === slug ? "page" : undefined} className={cn(chip, chipState(filters.category === slug))}>
              {label}
            </Link>
          ))}
        </nav>

        <form
          role="search"
          data-js-only
          onSubmit={(event) => {
            event.preventDefault();
            state.flush();
          }}
          className="flex flex-wrap items-center gap-3"
        >
          <div className="group/search relative min-w-52 flex-1 xl:flex-none">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-steel transition-colors duration-200 group-focus-within/search:text-lime" />
            <input
              type="search"
              aria-label="Search bikes"
              placeholder="Search bikes"
              autoComplete="off"
              value={filters.query}
              ref={field}
              onChange={(event) => update({ q: event.target.value }, { defer: true })}
              onBlur={state.flush}
              className={cn(fieldClass, "w-full pr-3 pl-10 placeholder:text-steel")}
            />
          </div>
          <select aria-label="Frame material" value={filters.material ?? ""} onChange={(event) => update({ material: event.target.value })} className={cn(fieldClass, "px-3")}>
            <option value="">All materials</option>
            <option value="carbon">Carbon</option>
            <option value="aluminum">Aluminum</option>
          </select>
          <select aria-label="Sort by" value={filters.sort} onChange={(event) => update({ sort: event.target.value === "line" ? null : event.target.value })} className={cn(fieldClass, "px-3")}>
            <option value="line">Line order</option>
            <option value="az">Name, A to Z</option>
            <option value="za">Name, Z to A</option>
          </select>
        </form>
      </div>

      <p role="status" className="sr-only">
        {`${results.length} ${results.length === 1 ? "bike" : "bikes"} shown`}
      </p>

      <div ref={list} className="relative mt-10">
        {only ? (
          <div data-flip={`${only.slug}-feature`}>
            <BikeFeature bike={only} />
          </div>
        ) : results.length > 0 ? (
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-y-20">
            {results.map((bike, index) => (
              <div key={bike.slug} data-flip={bike.slug}>
                <BikeCard bike={bike} eager={index < 2} sizes="(min-width: 48rem) 48vw, 100vw" />
              </div>
            ))}
          </div>
        ) : (
          <div data-flip="empty" className="py-20">
            <h2 className="display text-heading">No bikes match.</h2>
            <p className="mt-4 max-w-[30rem] text-steel">Try another term, or clear the search and material filters.</p>
            <Button className="mt-8" variant="secondary" onClick={() => update({ q: null, material: null, sort: null })}>
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
