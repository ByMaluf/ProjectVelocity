import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Without a configured domain the site is a preview, and previews should not be indexed. */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_URL) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout"] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
