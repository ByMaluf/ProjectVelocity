import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SearchState, WRITE_DELAY } from "@/features/catalog/search-state";

const setup = () => {
  const written: string[] = [];
  const state = new SearchState((search) => written.push(search));
  const renders = vi.fn();
  const unsubscribe = state.subscribe(renders);
  const type = (text: string) => [...text].forEach((_, index) => state.set(`?q=${text.slice(0, index + 1)}`, { defer: true }));
  return { state, written, renders, unsubscribe, type };
};

describe("catalog search state", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("shows every keystroke at once and writes the address once", () => {
    const { state, written, type } = setup();
    type("vector");
    expect(state.get()).toBe("?q=vector");
    expect(written).toEqual([]);
    vi.advanceTimersByTime(WRITE_DELAY);
    expect(written).toEqual(["?q=vector"]);
  });

  it("ignores its own writes when the router reports them late and out of step", () => {
    const { state, type } = setup();
    type("ve");
    vi.advanceTimersByTime(WRITE_DELAY);
    type("vect");
    vi.advanceTimersByTime(WRITE_DELAY);
    state.set("?q=vecto", { defer: true });
    state.adopt("?q=ve"); // first write commits only now
    expect(state.get()).toBe("?q=vecto");
    state.adopt("?q=vect");
    expect(state.get()).toBe("?q=vecto");
  });

  it("adopts a real navigation, even back to a value it wrote before", () => {
    const { state, written, type } = setup();
    type("ve");
    vi.advanceTimersByTime(WRITE_DELAY);
    state.adopt("?q=ve"); // settled
    state.adopt("");
    expect(state.get()).toBe("");
    state.adopt("?q=ve");
    expect(state.get()).toBe("?q=ve");
    vi.runAllTimers();
    expect(written).toEqual(["?q=ve"]);
  });

  it("lets a navigation win over a write that has not happened yet", () => {
    const { state, written, type } = setup();
    type("ri");
    state.adopt("?material=aluminum");
    vi.runAllTimers();
    expect(state.get()).toBe("?material=aluminum");
    expect(written).toEqual([]);
  });

  it("writes discrete filters immediately and together with pending text", () => {
    const { state, written, type } = setup();
    type("v");
    state.set("?q=v&material=carbon");
    expect(written).toEqual(["?q=v&material=carbon"]);
    vi.runAllTimers();
    expect(written).toHaveLength(1);
  });

  it("flushes on demand, cancels when unmounted and stays quiet without changes", () => {
    const { state, written, renders, unsubscribe, type } = setup();
    type("v");
    state.flush();
    state.flush();
    expect(written).toEqual(["?q=v"]);
    state.set("?q=v");
    expect(renders).toHaveBeenCalledTimes(1);
    type("vx");
    unsubscribe();
    vi.runAllTimers();
    expect(written).toEqual(["?q=v"]);
  });
});
