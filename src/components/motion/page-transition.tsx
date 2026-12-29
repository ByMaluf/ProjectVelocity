import { ViewTransition, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Entrance and exit of a whole page, used once at the root of every `page.tsx` (a layout stays
 * mounted, so it would never enter or leave). Links choose the kind with `transitionTypes`;
 * without one it is the slanted cut. Styles: `src/app/transitions.css`.
 */
export function PageTransition({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition
      default="none"
      enter={{ default: "page-in", morph: "page-fade-in", filter: "none" }}
      exit={{ default: "page-out", morph: "page-fade-out", filter: "none" }}
    >
      {/* Opaque, so the page underneath never shows through during the cut. */}
      <div className={cn("bg-black", className)}>{children}</div>
    </ViewTransition>
  );
}

/** `transitionTypes` for links whose photo continues on the next page. */
export const MORPH = ["morph"];

/** The same, for links far below the opening of the page: its copy is out of sight and stays so. */
export const MORPH_FROM_BELOW = [...MORPH, "from-below"];

/** `transitionTypes` for links between views of the same catalog. */
export const FILTER = ["filter"];

/**
 * A photo that exists on both sides of a navigation. Names must be unique on the page, so where
 * a bike appears twice pass `active` only to the one that was chosen.
 */
export function SharedPhoto({ name, active = true, children }: { name: string; active?: boolean; children: ReactNode }) {
  return (
    <ViewTransition name={active ? name : undefined} default="none" share={active ? { default: "none", morph: "morph", filter: "morph" } : "none"}>
      {children}
    </ViewTransition>
  );
}
