import { describe, expect, it } from "vitest";
import { BIKES, CATEGORIES, findBike, findCategory } from "@/data/bikes";
import { STORIES } from "@/data/stories";
import { TECHNOLOGY } from "@/data/technology";
import { filterBikes, readFilters } from "@/features/catalog/filter";
import { matches } from "@/features/search/match";
import { toSummary } from "@/lib/summary";

const bikes = BIKES.map(toSummary);
const search = (query: string, category: Parameters<typeof readFilters>[1] = null) =>
  filterBikes(bikes, readFilters(new URLSearchParams(query), category)).map(({ slug }) => slug);

describe("catalog filters", () => {
  it("shows the whole range in line order by default", () => {
    expect(search("")).toEqual(["aero-vector", "trail-rift", "urban-flow", "e-line-pulse"]);
  });

  it("narrows by category, material and text together", () => {
    expect(search("", "mountain")).toEqual(["trail-rift"]);
    expect(search("material=aluminum")).toEqual(["urban-flow", "e-line-pulse"]);
    expect(search("material=aluminum&q=ion")).toEqual(["e-line-pulse"]);
    expect(search("material=aluminum", "road")).toEqual([]);
  });

  it("sorts without touching the source order", () => {
    expect(search("sort=az")).toEqual(["urban-flow", "e-line-pulse", "trail-rift", "aero-vector"]);
    expect(search("sort=za")[0]).toBe("aero-vector");
    expect(bikes[0]?.slug).toBe("aero-vector");
  });

  it("ignores values it does not know", () => {
    expect(readFilters(new URLSearchParams("material=gold&sort=price"), null)).toEqual({ query: "", category: null, material: null, sort: "line" });
  });
});

describe("text match", () => {
  it("ignores case, accents, order and extra spaces", () => {
    expect(matches("  VÉCTOR  aero ", "Velocity Aero Vector")).toBe(true);
    expect(matches("aero rift", "Velocity Aero Vector")).toBe(false);
    expect(matches("", "anything")).toBe(true);
  });
});

describe("content", () => {
  it("has one category per bike and no slug shared between them", () => {
    expect(BIKES.map(({ category }) => category).sort()).toEqual(CATEGORIES.map(({ slug }) => slug).sort());
    for (const { slug } of CATEGORIES) expect(findBike(slug)).toBeUndefined();
    for (const { slug } of BIKES) expect(findCategory(slug)).toBeUndefined();
  });

  it("gives every bike eight images, features and specifications", () => {
    for (const bike of BIKES) {
      expect(bike.images.gallery).toHaveLength(8);
      expect(bike.features.length).toBeGreaterThanOrEqual(3);
      expect(bike.specs.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("points stories and technology at real bikes", () => {
    for (const { bike } of STORIES) expect(findBike(bike)).toBeDefined();
    for (const { entries } of TECHNOLOGY) for (const { bike } of entries) expect(findBike(bike)).toBeDefined();
  });

  it("never states a price, weight or range", () => {
    const text = JSON.stringify([BIKES, STORIES, TECHNOLOGY]);
    expect(text).not.toMatch(/[$€£]\s?\d|\b\d+([.,]\d+)?\s?(kg|lbs?|km|miles)\b/i);
  });
});
