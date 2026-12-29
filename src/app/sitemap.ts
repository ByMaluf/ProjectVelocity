import type { MetadataRoute } from "next";
import { BIKES, CATEGORIES } from "@/data/bikes";
import { STORIES } from "@/data/stories";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  const paths = [
    "",
    "/bikes",
    ...[...BIKES, ...CATEGORIES].map(({ slug }) => `/bikes/${slug}`),
    "/technology",
    "/stories",
    ...STORIES.map(({ slug }) => `/stories/${slug}`),
    "/about",
    "/bike-finder",
    "/privacy",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
