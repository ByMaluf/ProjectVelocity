import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const iconButtonClass =
  "relative inline-flex size-11 shrink-0 items-center justify-center rounded-md text-white transition-colors duration-200 hoverable:hover:bg-white/10 active:scale-95";

/** Icon-only control. `aria-label` is required so it always has a name. */
export function IconButton({ className, type = "button", ...props }: ComponentProps<"button"> & { "aria-label": string }) {
  return <button type={type} className={cn(iconButtonClass, className)} {...props} />;
}
