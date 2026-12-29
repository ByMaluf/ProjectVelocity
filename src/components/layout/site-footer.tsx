import Link from "next/link";
import type { Route } from "next";
import { Reveal } from "@/components/motion/reveal";
import { Logo } from "@/components/ui/logo";
import { Signature } from "@/components/ui/signature";
import { BIKES, CATEGORIES } from "@/data/bikes";
import { DEMO_NOTICE } from "@/lib/site";

const columns: { title: string; links: { href: Route; label: string }[] }[] = [
  { title: "Bikes", links: BIKES.map((bike) => ({ href: `/bikes/${bike.slug}` as Route, label: `${bike.line} ${bike.model}` })) },
  { title: "Ride", links: CATEGORIES.map((category) => ({ href: `/bikes/${category.slug}` as Route, label: category.label })) },
  {
    title: "Velocity",
    links: [
      { href: "/technology", label: "Technology" },
      { href: "/stories", label: "Stories" },
      { href: "/about", label: "About" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/bike-finder", label: "Find your ride" },
      { href: "/cart", label: "Demo cart" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer id="site-footer" className="border-t border-line bg-black">
      <div className="shell pt-16 pb-10 lg:pt-24">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-sm text-steel">{title}</h2>
              <ul className="mt-3">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-10 items-center text-[0.9375rem] font-medium transition-[color,translate] duration-250 ease-velocity hoverable:hover:translate-x-1 hoverable:hover:text-lime">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <Reveal variant="wipe" className="mt-20 lg:mt-28">
          <Logo alt="Velocity" className="w-full" />
        </Reveal>

        <div className="mt-10 flex flex-col gap-6 text-sm text-steel md:flex-row md:items-end md:justify-between">
          <div className="grid gap-1.5">
            <p className="text-white">Built for Motion.</p>
            <p>{DEMO_NOTICE}</p>
          </div>
          <Signature className="md:-mb-2.5" />
        </div>
      </div>
    </footer>
  );
}
