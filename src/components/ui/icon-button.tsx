import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const BASE = "relative inline-flex size-11 shrink-0 items-center justify-center rounded-md text-white transition-colors duration-200 active:scale-95";

/**
 * Backgrounds live here and not in `className`: `cn` only joins names, so of two backgrounds the
 * one that comes later in the style sheet wins, whatever the order in the markup.
 */
const VARIANTS = {
  /** On the dark surfaces of the interface. */
  plain: "hoverable:hover:bg-white/10",
  /** On photos and films: readable over snow or sky, and a black gap keeps the focus ring apart from them. */
  media:
    "border border-line-strong bg-black/65 hoverable:hover:border-white hoverable:hover:bg-black/90 focus-visible:shadow-[0_0_0_0.25rem_var(--color-black)]",
};

/** For links that look like an icon button. */
export const iconButtonClass = cn(BASE, VARIANTS.plain);

interface IconButtonProps extends ComponentProps<"button"> {
  "aria-label": string;
  variant?: keyof typeof VARIANTS;
}

/** Icon-only control. `aria-label` is required so it always has a name. */
export function IconButton({ variant = "plain", className, type = "button", ...props }: IconButtonProps) {
  return <button type={type} className={cn(BASE, VARIANTS[variant], className)} {...props} />;
}
