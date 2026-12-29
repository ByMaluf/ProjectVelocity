"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Share of the stage on screen that starts the film, and the lower one that stops it. */
const ENTER = 0.5;
const LEAVE = 0.15;

/** The film asks for about 5 Mbit/s: on a slow or metered connection it waits to be asked for. */
function hasRoomyConnection() {
  const { connection } = navigator as Navigator & { connection?: { saveData: boolean; effectiveType: string } };
  return !connection || (!connection.saveData && connection.effectiveType === "4g");
}

/**
 * Plays a silent film while its stage is on screen. Nothing is downloaded until the stage is
 * near, and a pause made by hand lasts until the visitor presses play. With reduced motion or a
 * limited connection the film only starts by hand.
 *
 * Expects the first frame to be painted under the video: the video stays transparent until it
 * can show that same frame, so the handover is not noticeable.
 */
export function useFilm(src: string, stage: RefObject<HTMLElement | null>) {
  const video = useRef<HTMLVideoElement>(null);
  const cover = useRef<HTMLCanvasElement>(null);
  const press = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const film = video.current;
    if (!film || !stage.current) return;

    const calm = window.matchMedia(REDUCED_MOTION);
    const startsAlone = () => !calm.matches && hasRoomyConnection();
    let wanted = startsAlone();
    let asked = false;
    let onStage = false;

    const load = () => {
      if (film.hasAttribute("src")) return;
      film.preload = "auto";
      film.src = src;
    };

    const start = () => {
      load();
      film.play().catch((error: DOMException) => {
        // Some phones only start a film by hand, for example to save battery.
        if (error.name === "NotAllowedError") wanted = false;
      });
    };

    /**
     * By itself the film only starts when the browser expects to reach the end without stopping,
     * or when the browser will not load any further until it plays, as phones do. Until then the
     * photo stays: it looks better than a film that stutters.
     */
    const flowsFreely = () => film.readyState === film.HAVE_ENOUGH_DATA || film.networkState === film.NETWORK_IDLE;

    const sync = () => {
      if (!wanted || !onStage || document.hidden) film.pause();
      else if (asked || flowsFreely()) start();
      else load();
    };

    press.current = () => {
      asked = wanted = film.paused;
      // Whoever reached the button sees enough of the stage.
      if (wanted) onStage = true;
      sync();
    };

    /** Keeps the last frame on top while the first shot arrives under it, along the slope of the cut. */
    const dissolve = () => {
      const still = cover.current;
      const context = still?.getContext("2d");
      if (!still || !context) return;
      still.width = film.videoWidth;
      still.height = film.videoHeight;
      context.drawImage(film, 0, 0);
      const clear = () => {
        still.width = 0;
      };
      film.addEventListener(
        "seeked",
        () => {
          still.animate({ maskPosition: ["0% 0", "100% 0"] }, { duration: 1100, easing: "ease-in-out", fill: "backwards" }).finished.then(clear, clear);
        },
        { once: true, signal },
      );
    };

    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting || !wanted) return;
        load();
        near.disconnect();
      },
      { rootMargin: "150% 0px" },
    );
    const presence = new IntersectionObserver(
      (entries) => {
        onStage = (entries.at(-1)?.intersectionRatio ?? 0) >= (onStage ? LEAVE : ENTER);
        // Started by hand: it does not start again by itself.
        if (!onStage && !startsAlone()) wanted = false;
        sync();
      },
      { threshold: [LEAVE, ENTER] },
    );

    const listeners = new AbortController();
    const { signal } = listeners;
    const stop = () => {
      listeners.abort();
      near.disconnect();
      presence.disconnect();
      press.current = null;
    };

    film.addEventListener("loadeddata", () => setReady(true), { signal });
    film.addEventListener("canplaythrough", sync, { signal });
    film.addEventListener("suspend", sync, { signal });
    film.addEventListener("play", () => setPlaying(true), { signal });
    // The end is also a pause. The next listener decides what it means.
    film.addEventListener("pause", () => film.ended || setPlaying(false), { signal });
    film.addEventListener(
      "ended",
      () => {
        if (calm.matches) {
          wanted = false;
          setPlaying(false);
          film.currentTime = 0;
          return;
        }
        dissolve();
        film.currentTime = 0;
        start();
      },
      { signal },
    );
    film.addEventListener(
      "error",
      () => {
        stop();
        setFailed(true);
      },
      { signal },
    );
    calm.addEventListener(
      "change",
      () => {
        wanted = startsAlone();
        sync();
      },
      { signal },
    );
    document.addEventListener("visibilitychange", sync, { signal });

    // React sets this property only after hydration, and films with sound do not start alone.
    film.muted = true;
    near.observe(stage.current);
    presence.observe(stage.current);

    return () => {
      stop();
      film.pause();
      // Ends the download and frees the decoder.
      film.removeAttribute("src");
      film.load();
    };
  }, [src, stage]);

  return { video, cover, playing, ready, failed, toggle: () => press.current?.() };
}
