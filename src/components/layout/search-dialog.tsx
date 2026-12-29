"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { useState } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { useDialog } from "@/components/ui/use-dialog";
import { matches } from "@/features/search/match";
import type { AssetImage } from "@/lib/assets";

export interface SearchEntry {
  href: Route;
  title: string;
  meta: string;
  keywords: string;
  image: AssetImage;
}

export function SearchDialog({ entries }: { entries: SearchEntry[] }) {
  const { ref, open, close, onBackdropClick } = useDialog();
  const [query, setQuery] = useState("");
  const [visited, setVisited] = useState(false);
  const results = entries.filter((entry) => matches(query, entry.title, entry.meta, entry.keywords));

  return (
    <>
      <IconButton
        aria-label="Search"
        aria-haspopup="dialog"
        data-js-only
        onClick={() => {
          setVisited(true);
          open();
        }}
      >
        <Search aria-hidden className="size-5" strokeWidth={1.75} />
      </IconButton>

      <dialog
        ref={ref}
        aria-label="Search bikes and stories"
        onClick={onBackdropClick}
        onClose={() => setQuery("")}
        className="sheet inset-x-0 top-0 max-h-dvh w-full overflow-y-auto overscroll-contain"
      >
        {visited && (
          <div className="shell pt-4 pb-10">
            <form role="search" onSubmit={(event) => event.preventDefault()} className="flex items-center gap-3 border-b border-line-strong focus-within:border-lime">
              <Search aria-hidden className="size-5 shrink-0 text-steel" strokeWidth={1.75} />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search bikes and stories"
                placeholder="Search bikes and stories"
                autoComplete="off"
                className="h-16 min-w-0 flex-1 bg-transparent text-xl outline-none placeholder:text-steel [&::-webkit-search-cancel-button]:hidden"
              />
              <IconButton aria-label="Close search" onClick={close} className="-mr-2.5">
                <X aria-hidden className="size-5" strokeWidth={1.75} />
              </IconButton>
            </form>

            <p role="status" className="mt-5 text-sm text-steel">
              {results.length === 0 ? "No results. Try another term." : `${results.length} ${results.length === 1 ? "result" : "results"}`}
            </p>

            <ul className="mt-3 grid gap-x-6 md:grid-cols-2">
              {results.map((entry) => (
                <li key={entry.href}>
                  <Link href={entry.href} onClick={close} className="group flex items-center gap-4 rounded-md p-2 transition-colors duration-200 hoverable:hover:bg-carbon">
                    <Image src={entry.image.src} alt="" sizes="6rem" className="aspect-[3/2] w-24 shrink-0 rounded-sm object-cover" />
                    <span className="min-w-0">
                      <span className="block font-medium">{entry.title}</span>
                      <span className="block text-sm text-steel">{entry.meta}</span>
                    </span>
                    <ArrowRight
                      aria-hidden
                      strokeWidth={1.75}
                      className="mr-2 ml-auto size-4.5 -translate-x-2 text-lime opacity-0 transition-[translate,opacity] duration-250 ease-velocity group-focus-visible:translate-x-0 group-focus-visible:opacity-100 hoverable:group-hover:translate-x-0 hoverable:group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </>
  );
}
