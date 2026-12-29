"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, type MouseEvent } from "react";

/**
 * Native modal dialog: the browser provides the focus trap, Escape, inertness and
 * focus restore. This adds backdrop dismissal and closing on route change.
 */
export function useDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const open = useCallback(() => ref.current?.showModal(), []);
  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => close(), [pathname, close]);

  const onBackdropClick = useCallback((event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }, []);

  return { ref, open, close, onBackdropClick };
}
