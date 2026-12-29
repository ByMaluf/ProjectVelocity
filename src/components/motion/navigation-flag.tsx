"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

/**
 * Marks `<html data-navigated>` after the first client navigation. Page entrances meant for a
 * cold load step aside then, because the page transition already brings the page in.
 */
export function NavigationFlag() {
  const pathname = usePathname();
  const first = useRef(pathname);

  useLayoutEffect(() => {
    if (pathname !== first.current) document.documentElement.dataset.navigated = "";
  }, [pathname]);

  return null;
}
