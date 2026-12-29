"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const navItemClass =
  "group/nav relative flex h-11 items-center gap-1.5 rounded-md px-4 text-[0.9375rem] font-medium text-white/80 transition-colors duration-200 hoverable:hover:text-white";

export function NavLink({ href, children }: { href: Route; children: ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={cn(navItemClass, active && "text-white")}>
      {children}
      <NavMark active={active} />
    </Link>
  );
}

/** Underline that is drawn on hover and stays, in lime, on the current section. */
export function NavMark({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-4 bottom-1.5 h-0.5 origin-right transition-transform duration-350 ease-velocity hoverable:group-hover/nav:origin-left hoverable:group-hover/nav:scale-x-100",
        active ? "scale-x-100 bg-lime" : "scale-x-0 bg-white",
      )}
    />
  );
}
