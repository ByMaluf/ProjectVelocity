import Image from "next/image";
import logo from "@assets/brand/velocity-logo.svg";
import { cn } from "@/lib/cn";

export function Logo({ className, alt = "", eager = false }: { className?: string; alt?: string; eager?: boolean }) {
  return <Image src={logo} alt={alt} unoptimized loading={eager ? "eager" : "lazy"} className={cn("h-auto", className)} />;
}
