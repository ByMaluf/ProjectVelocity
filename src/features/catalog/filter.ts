import { matches } from "@/features/search/match";
import type { BikeSummary } from "@/lib/summary";

export const MATERIALS = ["carbon", "aluminum"] as const;
export const SORTS = ["line", "az", "za"] as const;

export interface CatalogFilters {
  query: string;
  category: BikeSummary["category"] | null;
  material: (typeof MATERIALS)[number] | null;
  sort: (typeof SORTS)[number];
}

const oneOf = <T extends string>(options: readonly T[], value: string | null): T | null =>
  options.find((option) => option === value) ?? null;

export function readFilters(params: URLSearchParams, category: CatalogFilters["category"]): CatalogFilters {
  return {
    query: params.get("q") ?? "",
    category,
    material: oneOf(MATERIALS, params.get("material")),
    sort: oneOf(SORTS, params.get("sort")) ?? "line",
  };
}

export function filterBikes(bikes: readonly BikeSummary[], { query, category, material, sort }: CatalogFilters): BikeSummary[] {
  const results = bikes.filter(
    (bike) =>
      (!category || bike.category === category) &&
      (!material || bike.material === material) &&
      matches(query, bike.name, bike.categoryLabel, bike.materialLabel, bike.finish.name, bike.description),
  );
  if (sort === "line") return results;
  const direction = sort === "az" ? 1 : -1;
  return results.sort((a, b) => direction * a.model.localeCompare(b.model));
}
