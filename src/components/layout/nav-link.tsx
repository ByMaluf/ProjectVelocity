"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const navItemClass =
  "flex h-11 items-center gap-1.5 rounded-md px-4 text-[0.9375rem] font-medium text-white/80 transition-colors duration-200 hoverable:hover:text-white";

export function NavLink({ href, children }: { href: Route; children: ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={cn(navItemClass, active && "text-white underline decoration-lime decoration-2 underline-offset-8")}>
      {children}
    </Link>
  );
}
