"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { SearchState } from "./search-state";

const EMPTY = () => "";

const toSearch = (params: string) => (params ? `?${params}` : "");

/** Prerendered HTML has no query string, so hydration starts empty and applies it before paint. */
export function useSearchState(pathname: string): { state: SearchState; search: string } {
  const [state] = useState(
    () =>
      new SearchState((search) => {
        // A write that arrives after leaving the page would corrupt another page's address.
        if (window.location.pathname === pathname) window.history.replaceState(null, "", pathname + search);
      }),
  );
  const search = useSyncExternalStore(state.subscribe, state.get, EMPTY);

  useLayoutEffect(() => state.adopt(window.location.search), [state]);

  useEffect(() => {
    window.addEventListener("popstate", state.cancel);
    window.addEventListener("pagehide", state.flush);
    return () => {
      window.removeEventListener("popstate", state.cancel);
      window.removeEventListener("pagehide", state.flush);
    };
  }, [state]);

  return { state, search };
}

/**
 * Reports router navigations to the state. It is a separate component because
 * `useSearchParams` opts its Suspense boundary out of prerendering, and the search field
 * must stay in the server HTML to keep focus and text through hydration.
 */
export function RouterEcho({ state }: { state: SearchState }) {
  const search = toSearch(useSearchParams().toString());
  // The address was already read on mount, and the visitor may have typed since then.
  const last = useRef(search);
  useEffect(() => {
    if (last.current === search) return;
    last.current = search;
    state.adopt(search);
  }, [state, search]);
  return null;
}
