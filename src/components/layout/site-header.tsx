import type { Route } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { BIKES } from "@/data/bikes";
import { STORIES } from "@/data/stories";
import { MAIN_NAV } from "@/lib/site";
import { toSummary } from "@/lib/summary";
import { CartLink } from "./cart-link";
import { HeaderFrame } from "./header-frame";
import { MegaMenu } from "./mega-menu";
import { MobileNav } from "./mobile-nav";
import { NavLink } from "./nav-link";
import { SearchDialog, type SearchEntry } from "./search-dialog";

const searchEntries: SearchEntry[] = [
  ...BIKES.map((bike) => ({
    href: `/bikes/${bike.slug}` as Route,
    title: bike.name,
    meta: bike.categoryLabel,
    keywords: [bike.line, bike.materialLabel, bike.finish.name, bike.description, ...bike.highlights].join(" "),
    image: bike.images.front,
  })),
  ...STORIES.map((story) => ({
    href: `/stories/${story.slug}` as Route,
    title: story.title,
    meta: "Story",
    keywords: [story.topic, story.excerpt, story.lead].join(" "),
    image: story.teaser,
  })),
];

export function SiteHeader() {
  const bikes = BIKES.map(toSummary);

  return (
    <HeaderFrame>
      <Link href="/" aria-label="Velocity, home" className="rounded-sm py-2">
        <Logo eager className="w-30 lg:w-34" />
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
        <MegaMenu bikes={bikes} />
        {MAIN_NAV.map(({ href, label }) => (
          <NavLink key={href} href={href}>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center justify-end">
        <SearchDialog entries={searchEntries} />
        <CartLink />
        <MobileNav bikes={bikes} />
      </div>
    </HeaderFrame>
  );
}
