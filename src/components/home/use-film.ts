"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Share of the stage on screen that starts and stops the film. */
const ENTER = 0.5;
const LEAVE = 0.15;

/** The film needs about 5 Mbit/s. */
function hasRoomyConnection() {
  const { connection } = navigator as Navigator & { connection?: { saveData: boolean; effectiveType: string } };
  return !connection || (!connection.saveData && connection.effectiveType === "4g");
}

/**
 * Plays a silent film while its stage is on screen, and downloads it only when the stage is near.
 * `mayPlay` is the one place that combines the visitor's choice, autoplay and visibility, so no
 * event can undo a manual pause. The first frame must already be painted under the video.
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
    let choice: "play" | "pause" | null = null;
    let onStage = false;
    /** The browser blocked autoplay. */
    let refused = false;
    /** What the control says. At the end of the film it differs from `film.paused`. */
    let shown = false;
    let roomy: boolean | undefined;

    // The connection is judged once, when the film is first needed: a later estimate must not stop one already here.
    const startsAlone = () => !calm.matches && !refused && (roomy ??= hasRoomyConnection());
    const mayPlay = () => onStage && !document.hidden && (choice ? choice === "play" : startsAlone());
    const forgetPlay = () => {
      if (choice === "play") choice = null;
    };

    const show = (value: boolean) => {
      shown = value;
      setPlaying(value);
    };

    const load = () => {
      if (film.hasAttribute("src")) return;
      film.preload = "auto";
      film.src = src;
    };

    const start = () => {
      load();
      film.play().catch((error: DOMException) => {
        if (error.name === "NotAllowedError") refused = true;
      });
    };

    /** Enough data to reach the end, or all the browser will load before playing, as phones do. */
    const flowsFreely = () => film.readyState === film.HAVE_ENOUGH_DATA || film.networkState === film.NETWORK_IDLE;

    const sync = () => {
      if (!mayPlay()) film.pause();
      else if (choice === "play" || flowsFreely()) start();
      else load();
    };

    press.current = () => {
      choice = shown ? "pause" : "play";
      if (choice === "play") {
        // Reaching the button means the stage is in view, and a press lifts the autoplay block.
        onStage = true;
        refused = false;
      }
      sync();
    };

    /** Holds the last frame on top while the first shot arrives under it. */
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
        if (!entries.at(-1)?.isIntersecting || !startsAlone()) return;
        load();
        near.disconnect();
      },
      { rootMargin: "150% 0px" },
    );
    const presence = new IntersectionObserver(
      (entries) => {
        onStage = (entries.at(-1)?.intersectionRatio ?? 0) >= (onStage ? LEAVE : ENTER);
        if (!onStage && choice === "play" && !startsAlone()) choice = null;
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
    film.addEventListener("play", () => show(true), { signal });
    // The end also fires a pause. The next listener handles it.
    film.addEventListener("pause", () => film.ended || show(false), { signal });
    film.addEventListener(
      "ended",
      () => {
        // Reduced motion plays it once.
        if (calm.matches) forgetPlay();
        const again = mayPlay();
        if (again) dissolve();
        film.currentTime = 0;
        if (again) start();
        else show(false);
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
        // The newer preference wins over an earlier press.
        if (calm.matches) forgetPlay();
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
