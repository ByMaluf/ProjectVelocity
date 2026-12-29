"use client";

import { useCallback, useSyncExternalStore } from "react";

/** False on the server and during hydration, so SSR always renders the static layout. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Wide screens whose user has not asked for reduced motion. */
export const RICH_MOTION = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";
