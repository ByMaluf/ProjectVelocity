import Image from "next/image";
import logo from "@assets/author/bymaluf-logo.svg";
import { cn } from "@/lib/cn";
import { AUTHOR } from "@/lib/site";

/** Credit for the person behind the project. The logo is the author's own file, untouched. */
export function Signature({ className }: { className?: string }) {
  return (
    <a
      href={AUTHOR.url}
      target="_blank"
      rel="author noopener"
      className={cn("group inline-flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 text-sm text-steel transition-colors duration-200 hoverable:hover:text-white", className)}
    >
      Designed and developed by
      <Image
        src={logo}
        alt={AUTHOR.name}
        unoptimized
        className="h-7 w-auto transition-transform duration-350 ease-velocity hoverable:group-hover:translate-x-1"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
