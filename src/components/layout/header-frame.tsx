"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Transparent over the first screen, opaque graphite once content starts moving under it. */
export function HeaderFrame({ children }: { children: ReactNode }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-250 ease-out",
        "has-[[data-mega-menu]]:border-line has-[[data-mega-menu]]:bg-graphite",
        // The next page starts at its top while the last one is still underneath: clear only once it is covered.
        solid ? "border-line bg-graphite" : "border-transparent [html:active-view-transition_&]:delay-(--cut-time)",
      )}
    >
      <div className="grid h-(--header) grid-cols-[auto_1fr] items-center px-(--gutter) lg:grid-cols-[1fr_auto_1fr]">
        {children}
      </div>
    </header>
  );
}
