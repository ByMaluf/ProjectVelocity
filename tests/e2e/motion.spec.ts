import { expect, test, type Locator, type Page } from "@playwright/test";

const isMobile = () => test.info().project.name === "mobile";

interface MotionWindow {
  transitions: { started: number; failed: string[] };
  motion: { moved: Set<string>; playing: Promise<unknown>[] };
}

/** Counts view transitions and keeps the reason of any that could not play, such as a repeated name. */
async function watchTransitions(page: Page) {
  const problems: string[] = [];
  page.on("console", (message) => ["error", "warning"].includes(message.type()) && problems.push(message.text()));
  page.on("pageerror", (error) => problems.push(error.message));
  await page.addInitScript(() => {
    const log = { started: 0, failed: [] as string[] };
    (window as unknown as MotionWindow).transitions = log;
    const start = document.startViewTransition;
    document.startViewTransition = function (this: Document, ...args: Parameters<typeof start>) {
      log.started += 1;
      const transition = start.apply(this, args);
      transition.ready.catch((error: DOMException) => log.failed.push(`${error.name}: ${error.message}`));
      return transition;
    };
  });
  return problems;
}

const transitions = (page: Page) => page.evaluate(() => (window as unknown as MotionWindow).transitions);

const title = (page: Page) => page.getByRole("heading", { level: 1 });

/** View transition records still registered, moving or not. Zero once a transition is completely gone. */
const remaining = (page: Page) =>
  page.evaluate(() => document.getAnimations().filter(({ effect }) => (effect as KeyframeEffect).pseudoElement?.startsWith("::view-transition")).length);

/**
 * Writes down everything that moves, frame by frame, so motion that is over by the time of the
 * assertion still counts. Records without a duration do not move anything: on every navigation
 * React adds two of them (`::view-transition` and its root group) to hide the root snapshot, and
 * they stay registered until the transition ends.
 */
async function recordMotion(page: Page) {
  await page.addInitScript(() => {
    const log = { moved: new Set<string>(), playing: [] as Promise<unknown>[] };
    (window as unknown as MotionWindow).motion = log;

    const collect = () => {
      for (const { effect } of document.getAnimations()) {
        const { target, pseudoElement } = effect as KeyframeEffect;
        // The end includes the delay: a late jump is as noticeable as a slow one.
        if (Number(effect!.getComputedTiming().endTime) <= 1) continue;
        const properties = Object.keys((effect as KeyframeEffect).getKeyframes()[0] ?? {}).filter((key) => !/offset|easing|composite/i.test(key));
        log.moved.add(`${target?.id || target?.className || target?.nodeName}${pseudoElement ?? ""}: ${properties.join(", ")}`);
      }
    };
    const everyFrame = () => {
      collect();
      requestAnimationFrame(everyFrame);
    };
    requestAnimationFrame(everyFrame);

    const start = document.startViewTransition;
    document.startViewTransition = function (this: Document, ...args: Parameters<typeof start>) {
      const transition = start.apply(this, args);
      transition.ready.then(collect, () => {});
      log.playing.push(transition.finished);
      return transition;
    };

    // Libraries can also animate by writing styles themselves, which the browser does not list.
    const written = new WeakMap<Node, Set<string>>();
    new MutationObserver((changes) => {
      for (const { target } of changes) {
        const { style, id, className } = target as HTMLElement;
        const looks = written.get(target) ?? new Set();
        written.set(target, looks.add([style.opacity, style.transform, style.translate, style.scale, style.clipPath].join()));
        if (looks.size > 3) log.moved.add(`${id || className}: written by script`);
      }
    }).observe(document, { subtree: true, attributeFilter: ["style"] });
  });
}

/** What moved since the last call. Page transitions finish first, then two frames show what the page just started. */
const takeMotion = (page: Page) =>
  page.evaluate(async () => {
    const { moved, playing } = (window as unknown as MotionWindow).motion;
    await Promise.all(playing.splice(0));
    for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
    const seen = [...moved];
    moved.clear();
    return seen;
  });

/** Passes through the whole page, so entrances tied to the scroll have their chance to play. */
const scrollThrough = (page: Page) =>
  page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
      scrollTo(0, y);
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
    }
  });

/** Starts each kind of motion a visitor can cause. Reports, with its final state on screen, what should have moved. */
async function explore(page: Page, report: (step: string, moves: RegExp) => Promise<void>) {
  await page.goto("/");
  if (isMobile()) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
    await report("mobile menu", /^sheet.*: .*transform/);
    await page.getByRole("button", { name: "Close menu" }).click();
  } else {
    const trigger = page.getByRole("banner").getByRole("button", { name: "Bikes" });
    await trigger.click();
    await expect(page.locator("#bikes-menu")).toBeVisible();
    await report("bikes menu opens", /^bikes-menu: clipPath/);
    await trigger.click();
    await expect(page.locator("#bikes-menu")).toHaveCount(0);
    await report("bikes menu closes", /^bikes-menu: clipPath/);
    await page.getByRole("tab", { name: "Rift" }).click();
    await expect(page.getByRole("tabpanel").getByRole("link", { name: "Explore Rift" })).toBeVisible();
    await report("model selector", /layer.*: clipPath/);
  }
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByRole("dialog", { name: /Search/ })).toBeVisible();
  await report("search", /^sheet.*: .*transform/);
  await page.keyboard.press("Escape");

  await page.locator("#site-footer").getByRole("link", { name: "Stories" }).click();
  await expect(title(page)).toHaveText("Stories in motion.");
  await report("cut between pages", /::view-transition-new.*: clipPath/);

  await page.goto("/bikes");
  await page.getByRole("main").getByRole("link", { name: "Velocity Aero Vector" }).click();
  await expect(title(page)).toContainText("Vector");
  await report("photo carried into the product page", /::view-transition-group\(bike-aero-vector\): .*transform/);

  await page.goto("/bike-finder");
  await page.getByRole("button", { name: /Road/ }).click();
  await expect(page.getByRole("heading", { name: "Whose energy?" })).toBeVisible();
  await report("finder step", /: opacity/);
}

test.describe("page transitions", () => {
  test("play between bikes, catalog and editorial pages, and leave nothing behind", async ({ page }) => {
    const problems = await watchTransitions(page);
    await page.goto("/bikes");
    await page.getByRole("main").getByRole("link", { name: "Velocity Trail Rift" }).click();
    await expect(title(page)).toContainText("Rift");
    await expect.poll(() => remaining(page)).toBe(0);

    await page.getByRole("region", { name: "Other ways to ride" }).getByRole("link", { name: /Flow/ }).click();
    await expect(title(page)).toContainText("Flow");
    await expect.poll(() => remaining(page)).toBe(0);
    expect(await page.evaluate(() => scrollY)).toBe(0);

    await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Bikes" }).click();
    await expect(title(page)).toHaveText("All bikes");
    await page.locator("#site-footer").getByRole("link", { name: "Technology" }).click();
    await expect(page).toHaveURL("/technology");
    await expect.poll(() => remaining(page)).toBe(0);

    const { started, failed } = await transitions(page);
    expect(started).toBeGreaterThanOrEqual(4);
    expect(failed).toEqual([]);
    expect(problems).toEqual([]);
  });

  test("never hold the visitor back: a second choice works while the first one plays", async ({ page }) => {
    await watchTransitions(page);
    await page.goto("/bikes");
    await page.getByRole("main").getByRole("link", { name: "Velocity Aero Vector" }).click();
    await page.waitForURL("/bikes/aero-vector");
    // The overlay lets clicks through to the page that is already there.
    await page.getByRole("banner").getByRole("link", { name: /cart/i }).click();
    await expect(page).toHaveURL("/cart");
    await expect(title(page)).toHaveText("Your selection");
    await page.goBack();
    await expect(title(page)).toContainText("Vector");
    await expect.poll(() => remaining(page)).toBe(0);
  });

  test("keep the header opaque until the next page has covered the last one", async ({ page }) => {
    await page.goto("/bikes/aero-vector");
    const header = page.getByRole("banner");
    await page.evaluate(() => scrollTo(0, 900));
    await expect(header).toHaveCSS("background-color", "rgb(24, 24, 24)");
    // The background of the header on every frame of the cut but the last ones, when the old page is gone.
    const backgrounds = page.evaluate(async () => {
      const seen = new Set<string>();
      for (let progress = 0; progress < 0.8; ) {
        await new Promise(requestAnimationFrame);
        const cut = document.getAnimations().find((animation) => (animation as CSSAnimation).animationName === "page-in");
        if (!cut) continue;
        progress = cut.effect!.getComputedTiming().progress ?? 1;
        seen.add(getComputedStyle(document.querySelector("header")!).backgroundColor);
      }
      return [...seen];
    });
    await page.locator("#site-footer").getByRole("link", { name: "Technology" }).evaluate((link: HTMLElement) => link.click());
    expect(await backgrounds).toEqual(["rgb(24, 24, 24)"]);
    await expect(page).toHaveURL("/technology");
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("are optional: browsers without the API just change page", async ({ page }) => {
    await page.addInitScript(() => {
      Reflect.deleteProperty(Document.prototype, "startViewTransition");
    });
    await page.goto("/bikes");
    expect(await page.evaluate(() => "startViewTransition" in document)).toBe(false);
    await page.getByRole("main").getByRole("link", { name: "Velocity Urban Flow" }).click();
    await expect(title(page)).toContainText("Flow");
    await expect(title(page)).toBeInViewport();
  });

  test("reduced motion stops every animation, not just some", async ({ page }) => {
    await recordMotion(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["/", "/bikes", "/bikes/e-line-pulse", "/technology", "/stories", "/bike-finder"]) {
      await page.goto(route);
      await scrollThrough(page);
      expect(await takeMotion(page), route).toEqual([]);
    }
    await page.goto("/");
    await expect(title(page).locator("xpath=ancestor::section")).not.toHaveCSS("position", "sticky");
  });

  test("reduced motion also covers menus, dialogs, the selector, the finder and page changes", async ({ page }) => {
    await recordMotion(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await explore(page, async (step) => expect(await takeMotion(page), step).toEqual([]));
  });

  test("the reduced motion checks are not blind: without the preference they see every step move", async ({ page }) => {
    await recordMotion(page);
    await page.goto("/");
    await scrollThrough(page);
    expect(await takeMotion(page), "home").not.toEqual([]);
    await explore(page, async (step, moves) => expect(await takeMotion(page), step).toContainEqual(expect.stringMatching(moves)));
  });
});

test.describe("home", () => {
  test.beforeEach(() => test.skip(isMobile(), "these sequences exist on wide screens only"));

  test("engineering depends only on the scroll position: forward, reverse, jumps and resizing", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("group", { name: "Chapters" });
    // The sequence arrives in its own chunk, after the page is readable.
    await expect(page.locator("[data-photo]").last()).toHaveAttribute("style", /--cut/);

    /** Everything the sequence draws, once it has caught up with the scroll. */
    const frameAt = async (progress: number, steps = 1) => {
      await page.evaluate(
        async ([to, count]) => {
          const track = document.querySelector('[aria-label="Chapters"]')!.parentElement!.parentElement!;
          const top = track.getBoundingClientRect().top + scrollY + (track.offsetHeight - innerHeight) * to!;
          const from = scrollY;
          for (let i = 1; i <= count!; i++) {
            scrollTo(0, from + ((top - from) * i) / count!);
            await new Promise(requestAnimationFrame);
          }
        },
        [progress, steps],
      );
      const read = () =>
        nav.evaluate((element) => {
          const panel = element.parentElement!;
          const cuts = [...panel.querySelectorAll<HTMLElement>("[data-photo]")].map(({ style }) => Math.round(parseFloat(style.getPropertyValue("--cut"))));
          const states = [...panel.querySelectorAll<HTMLElement>("[data-state]")].map(({ dataset }) => dataset.state);
          const fills = [...panel.querySelectorAll<HTMLElement>("[data-fill]")].map((fill) => Math.round(new DOMMatrix(getComputedStyle(fill).transform).a * 50));
          return JSON.stringify({ cuts, states, fills });
        });
      let previous = "";
      await expect
        .poll(
          async () => {
            const current = await read();
            const settled = current === previous;
            previous = current;
            return settled;
          },
          { intervals: [250] },
        )
        .toBe(true);
      return previous;
    };

    const stops = [0.1, 0.36, 0.5, 0.63, 0.9];
    const forward: string[] = [];
    for (const stop of stops) forward.push(await frameAt(stop, 12));
    expect(new Set(forward).size).toBe(stops.length);
    expect(forward[2]).toContain('"cuts":[0,0,50,100]');

    const reverse: string[] = [];
    for (const stop of stops.toReversed()) reverse.unshift(await frameAt(stop, 12));
    expect(reverse).toEqual(forward);

    expect(await frameAt(stops[4]!)).toBe(forward[4]);
    expect(await frameAt(stops[0]!)).toBe(forward[0]);

    await page.setViewportSize({ width: 900, height: 900 });
    await expect(nav).toBeHidden();
    await expect(page.getByRole("heading", { name: "Precision at every turn." })).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(nav).toBeVisible();
    expect(await frameAt(stops[3]!, 12)).toBe(forward[3]);
  });

  test("changing your mind in the model selector ends on the last choice", async ({ page }) => {
    await page.goto("/");
    const list = page.getByRole("tablist", { name: "Choose a model" });
    await list.scrollIntoViewIfNeeded();
    const tabs = list.getByRole("tab");
    for (const index of [1, 2, 3, 2, 0, 1]) await tabs.nth(index).click({ delay: 0 });

    const panel = page.getByRole("tabpanel");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(panel.getByRole("link")).toHaveText("Explore Rift");
    // The photos under the last one are gone, not hidden and piling up.
    const shown = panel.locator("img:not([alt=''])");
    await expect(shown).toHaveCount(1);
    await expect(shown).toHaveAttribute("alt", /Rift/);
  });

  for (const [change, apply] of [
    ["a rotated tablet", (page: Page) => page.setViewportSize({ width: 820, height: 1180 })],
    ["reduced motion turned on", (page: Page) => page.emulateMedia({ reducedMotion: "reduce" })],
  ] as const) {
    test(`${change} leaves nothing cut or hidden by the wide layout`, async ({ page }) => {
      await page.setViewportSize({ width: 1180, height: 820 });
      await page.goto("/");
      const film = page.locator("video");
      /** What is left of an element after every opacity and clip above it. */
      const seen = (target: Locator) =>
        target.evaluate((element) => {
          let opacity = 1;
          const clips: string[] = [];
          for (let node: Element | null = element; node; node = node.parentElement) {
            const style = getComputedStyle(node);
            opacity *= Number(style.opacity);
            if (style.clipPath !== "none") clips.push(style.clipPath);
          }
          return { opacity, clips };
        });

      // The hero is leaving and the film has not opened yet: both are at their most hidden.
      const button = page.getByRole("main").getByRole("link", { name: "Explore bikes" });
      const specs = page.getByRole("list", { name: "Aero Vector highlights" });
      await expect.poll(async () => (await seen(film)).clips.length).toBeGreaterThan(0);
      await page.evaluate(() => scrollTo(0, innerHeight * 0.9));
      await expect.poll(async () => (await seen(button)).opacity).toBe(0);

      await apply(page);
      await expect.poll(async () => (await seen(film)).clips).toEqual([]);
      await expect.poll(async () => (await seen(button)).opacity).toBe(1);
      await expect.poll(async () => (await seen(specs)).opacity).toBe(1);

      // And back: the sequence of the wide layout still works.
      await page.setViewportSize({ width: 1180, height: 820 });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await expect.poll(async () => (await seen(film)).clips.length).toBeGreaterThan(0);
      await page.evaluate(() => scrollTo(0, innerHeight * 0.9));
      await expect.poll(async () => (await seen(button)).opacity).toBe(0);
    });
  }

  test("keyboard focus brings the covered opening back", async ({ page }) => {
    await page.goto("/");
    const link = page.getByRole("link", { name: "Discover Vector" });
    await link.focus();
    await page.mouse.wheel(0, 700);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(700);
    await page.keyboard.press("Shift+Tab");

    const target = page.getByRole("main").getByRole("link", { name: "Explore bikes" });
    await expect(target).toBeFocused();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    const onTop = () =>
      target.evaluate((element) => {
        const { left, top, width, height } = element.getBoundingClientRect();
        return element.contains(document.elementFromPoint(left + width / 2, top + height / 2));
      });
    await expect.poll(onTop).toBe(true);
  });
});
