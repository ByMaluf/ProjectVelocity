"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Animates the children of a list to their new places when `order` changes, and brings in the
 * ones that were not there. It only runs transforms and opacity, through the Web Animations
 * API, and starts from wherever a running animation left each item. Children need `data-flip`.
 */
export function useFlip(list: RefObject<HTMLElement | null>, order: string) {
  const places = useRef<Map<string, { left: number; top: number }> | null>(null);
  const running = useRef(new Map<string, Animation>());

  useLayoutEffect(() => {
    const items = [...(list.current?.querySelectorAll<HTMLElement>("[data-flip]") ?? [])];
    const before = places.current;
    const after = new Map(items.map((item) => [item.dataset.flip!, { left: item.offsetLeft, top: item.offsetTop }]));
    places.current = after;
    if (!before || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    for (const item of items) {
      const key = item.dataset.flip!;
      const from = before.get(key);
      const to = after.get(key)!;
      const midway = new DOMMatrixReadOnly(getComputedStyle(item).transform);
      running.current.get(key)?.cancel();

      const x = from ? from.left - to.left + midway.m41 : 0;
      const y = from ? from.top - to.top + midway.m42 : 24;
      if (from && !x && !y) continue;
      const animation = item.animate(
        [{ transform: `translate(${x}px, ${y}px)`, ...(!from && { opacity: 0 }) }, { transform: "none", ...(!from && { opacity: 1 }) }],
        { duration: from ? 520 : 420, easing: EASING },
      );
      running.current.set(key, animation);
      animation.onfinish = () => running.current.delete(key);
    }
  }, [list, order]);
}
