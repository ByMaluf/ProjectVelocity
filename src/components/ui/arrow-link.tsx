import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Secondary text link from the design system. The arrow leaves and a second one takes its place. */
export function ArrowLink<T extends string>({ href, className, children }: { href: Route<T>; className?: string; children: ReactNode }) {
  const arrow = "size-4.5 transition-transform duration-350 ease-velocity hoverable:group-hover/arrow:translate-x-full";
  return (
    <Link href={href} className={cn("group/arrow inline-flex min-h-8 items-center gap-2 font-medium", className)}>
      <span className="link-line">{children}</span>
      <span aria-hidden className="relative overflow-hidden">
        <ArrowRight className={arrow} strokeWidth={1.75} />
        <ArrowRight className={cn(arrow, "absolute inset-y-0 right-full")} strokeWidth={1.75} />
      </span>
    </Link>
  );
}
