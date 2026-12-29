import { expect, test, type Page } from "@playwright/test";

const isMobile = () => test.info().project.name === "mobile";

interface MotionWindow {
  transitions: { started: number; failed: string[] };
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

const running = (page: Page) =>
  page.evaluate(() => document.getAnimations().filter(({ effect }) => (effect as KeyframeEffect).pseudoElement?.startsWith("::view-transition")).length);

const title = (page: Page) => page.getByRole("heading", { level: 1 });

test.describe("page transitions", () => {
  test("play between bikes, catalog and editorial pages, and leave nothing behind", async ({ page }) => {
    const problems = await watchTransitions(page);
    await page.goto("/bikes");
    await page.getByRole("main").getByRole("link", { name: "Velocity Trail Rift" }).click();
    await expect(title(page)).toContainText("Rift");
    await expect.poll(() => running(page)).toBe(0);

    await page.getByRole("region", { name: "Other ways to ride" }).getByRole("link", { name: /Flow/ }).click();
    await expect(title(page)).toContainText("Flow");
    await expect.poll(() => running(page)).toBe(0);
    expect(await page.evaluate(() => scrollY)).toBe(0);

    await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Bikes" }).click();
    await expect(title(page)).toHaveText("All bikes");
    await page.locator("#site-footer").getByRole("link", { name: "Technology" }).click();
    await expect(page).toHaveURL("/technology");
    await expect.poll(() => running(page)).toBe(0);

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
    await expect.poll(() => running(page)).toBe(0);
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
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["/", "/bikes", "/bikes/e-line-pulse", "/technology", "/stories", "/bike-finder"]) {
      await page.goto(route);
      const lasting = await page.evaluate(() =>
        document
          .getAnimations()
          .filter(({ effect }) => Number(effect?.getComputedTiming().activeDuration) > 1)
          .map((animation) => (animation as CSSAnimation).animationName ?? animation.constructor.name),
      );
      expect(lasting, route).toEqual([]);
    }
    await page.goto("/");
    await expect(title(page).locator("xpath=ancestor::section")).not.toHaveCSS("position", "sticky");
    await page.locator("#site-footer").getByRole("link", { name: "Stories" }).click();
    await expect(title(page)).toHaveText("Stories in motion.");
    expect(await running(page)).toBe(0);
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
