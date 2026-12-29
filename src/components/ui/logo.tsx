import Image from "next/image";
import logo from "@assets/brand/velocity-logo.svg";
import { cn } from "@/lib/cn";

/** Official wordmark, served untouched from assets/brand. Decorative unless given a label. */
export function Logo({ className, alt = "", eager = false }: { className?: string; alt?: string; eager?: boolean }) {
  return <Image src={logo} alt={alt} unoptimized loading={eager ? "eager" : "lazy"} className={cn("h-auto", className)} />;
}
