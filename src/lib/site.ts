import type { Route } from "next";

/** Set NEXT_PUBLIC_SITE_URL at deploy time. Canonicals and the sitemap stay off until then. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || undefined;

export const SITE_NAME = "Velocity";
export const SITE_TAGLINE = "Built for Motion.";
export const SITE_DESCRIPTION =
  "Four distinct bicycles for road, trail, city and electric riding. Velocity is a fictional portfolio project.";
export const DEMO_NOTICE = "Velocity is a fictional portfolio project. No real orders or payments.";

/** Who made the project. Shown in the footer, on the About page and in the metadata. */
export const AUTHOR = { name: "Brenno Maluf", url: "https://portfolio-by-maluf.vercel.app/" } as const;

export function canonical(path: string): { canonical: string } | undefined {
  return SITE_URL ? { canonical: `${SITE_URL}${path}` } : undefined;
}

export const MAIN_NAV: readonly { href: Route; label: string }[] = [
  { href: "/technology", label: "Technology" },
  { href: "/stories", label: "Stories" },
  { href: "/about", label: "About" },
];
