/** How long typing may pause before the address bar is updated. */
export const WRITE_DELAY = 180;

/**
 * Live query string of the catalog. The UI reads and writes it synchronously; the address bar
 * follows. That direction matters: Next.js applies `history.replaceState` in a low-priority
 * transition and rewrites the URL again when it commits, so both `useSearchParams` and
 * `window.location` can briefly report an older value while someone is typing.
 *
 * Every value written here comes back later through the router. Those echoes are remembered
 * and ignored, which leaves only real navigations (links, Back, Forward) to be adopted.
 */
export class SearchState {
  private live = "";
  private dirty = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly echoes = new Set<string>();
  private readonly listeners = new Set<() => void>();

  constructor(private readonly write: (search: string) => void) {}

  readonly get = () => this.live;

  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size === 0) this.cancel();
    };
  };

  /** Applies a change now. `defer` groups the URL writes of fast typing into one. */
  set(search: string, { defer = false } = {}) {
    if (search === this.live) return;
    this.live = search;
    this.dirty = true;
    clearTimeout(this.timer);
    if (defer) this.timer = setTimeout(this.flush, WRITE_DELAY);
    else this.flush();
    this.notify();
  }

  /** Writes a pending change at once, e.g. before the visitor leaves the field. */
  readonly flush = () => {
    clearTimeout(this.timer);
    if (!this.dirty) return;
    this.dirty = false;
    this.echoes.add(this.live);
    this.write(this.live);
  };

  /** Drops a pending write, e.g. when Back is pressed before it happens. */
  readonly cancel = () => {
    clearTimeout(this.timer);
    this.dirty = false;
  };

  /** The router reported a query string: either an echo of ours or a real navigation. */
  adopt(search: string) {
    const echo = this.echoes.has(search);
    if (!echo || (search === this.live && !this.dirty)) this.echoes.clear();
    if (echo || search === this.live) return;
    this.cancel();
    this.live = search;
    this.notify();
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }
}
