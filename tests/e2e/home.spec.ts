import { expect, test } from "@playwright/test";

const isMobile = () => test.info().project.name === "mobile";

test("engineering story pins and moves through four chapters with the scroll", async ({ page }) => {
  test.skip(isMobile(), "desktop only");
  await page.goto("/");
  const nav = page.getByRole("group", { name: "Chapters" });
  await nav.scrollIntoViewIfNeeded();
  const { top, height } = await nav.evaluate((element) => {
    const track = element.parentElement!.parentElement!;
    return { top: track.getBoundingClientRect().top + scrollY, height: track.offsetHeight - innerHeight };
  });
  expect(height).toBeGreaterThan(1500);

  const buttons = nav.getByRole("button");
  await expect(buttons).toHaveCount(4);
  for (const index of [0, 1, 2, 3, 1]) {
    await page.evaluate((y) => scrollTo(0, y), top + height * ((index + 0.5) / 4));
    await expect(buttons.nth(index)).toHaveAttribute("aria-current", "step");
    await expect(nav).toBeInViewport();
  }

  // The chapter buttons are a shortcut to the same scroll positions.
  await buttons.nth(3).click();
  await expect(buttons.nth(3)).toHaveAttribute("aria-current", "step");
  await expect(page.getByRole("heading", { name: "Every shift counts." })).toBeInViewport();
});

test("fast scrolling does not shift the layout", async ({ page }) => {
  test.skip(isMobile(), "the pinned layout is desktop only");
  await page.addInitScript(() => {
    const state = window as unknown as { shift: number };
    state.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) state.shift += (entry as unknown as { value: number }).value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/");
  for (const step of [600, -600]) {
    for (let i = 0; i < 30; i++) {
      await page.mouse.wheel(0, step);
      await page.waitForTimeout(50);
    }
  }
  expect(await page.evaluate(() => (window as unknown as { shift: number }).shift)).toBeLessThan(0.05);
});

test("reduced motion and small screens get the same chapters as a plain article", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("group", { name: "Chapters" })).toBeHidden();
  for (const name of ["Shaped for speed.", "Control, integrated.", "Precision at every turn.", "Every shift counts."]) {
    const heading = page.getByRole("heading", { name });
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    await expect(heading).toHaveCSS("opacity", "1");
  }
});

test("model selector works with keyboard and pointer", async ({ page }) => {
  test.skip(isMobile(), "desktop only");
  await page.goto("/");
  const tabs = page.getByRole("tablist", { name: "Choose a model" });
  const explore = (model: string) => page.getByRole("tabpanel").getByRole("link", { name: `Explore ${model}` });
  await tabs.getByRole("tab", { name: "Vector" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(tabs.getByRole("tab", { name: "Rift" })).toBeFocused();
  await expect(explore("Rift")).toBeVisible();
  await page.keyboard.press("End");
  await expect(explore("Pulse")).toBeVisible();
  await tabs.getByRole("tab", { name: "Flow" }).click();
  await explore("Flow").click();
  await expect(page).toHaveURL("/bikes/urban-flow");
});

test("names of the other models are easy to read and still step back from the chosen one", async ({ page }) => {
  test.skip(isMobile(), "desktop only");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  /** WCAG contrast between the color on screen and the background of the section. */
  const contrast = (model: string) =>
    page.getByRole("tab", { name: model }).evaluate((tab) => {
      const luminance = (color: string) => {
        const [r, g, b] = color.match(/\d+/g)!.map((value) => {
          const channel = Number(value) / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
      };
      const text = luminance(getComputedStyle(tab.firstElementChild!).color);
      return (text + 0.05) / (luminance(getComputedStyle(tab.closest("section")!).backgroundColor) + 0.05);
    });

  for (const model of ["Rift", "Flow", "Pulse"]) expect(await contrast(model), model).toBeGreaterThanOrEqual(4.5);
  const idle = await contrast("Flow");
  await page.getByRole("tab", { name: "Flow" }).hover();
  await expect.poll(() => contrast("Flow")).toBeGreaterThan(idle + 1);
  expect(await contrast("Vector")).toBeGreaterThan((await contrast("Flow")) * 2);
});

for (const [path, unit] of [
  ["/", "model"],
  ["/bikes/trail-rift", "view"],
] as const) {
  test(`arrows on ${path} are out of reach until a tap on them works`, async ({ page }) => {
    test.skip(!isMobile(), "mobile only");
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route("**/_next/static/**/*.js", async (route) => {
      await held;
      await route.continue();
    });
    await page.goto(path, { waitUntil: "commit" });
    const next = page.locator(`button[aria-label="Next ${unit}"]`).first();
    await expect(next).toBeVisible();
    expect(await next.evaluate((button) => button.closest("[inert]") !== null)).toBe(true);

    release();
    await next.click();
    await expect(page.locator(`button[aria-label="Previous ${unit}"]`).first()).toHaveAttribute("aria-disabled", "false");
  });
}

test("model carousel reaches all four bikes on touch screens", async ({ page }) => {
  test.skip(!isMobile(), "mobile only");
  await page.goto("/");
  const carousel = page.getByRole("group", { name: "Velocity models" });
  const next = carousel.getByRole("button", { name: "Next model" });
  for (const model of ["Rift", "Flow", "Pulse"]) {
    await next.click();
    await expect(carousel.getByRole("link", { name: `Explore ${model}` })).toBeInViewport();
  }
  await expect(next).toHaveAttribute("aria-disabled", "true");
  await expect(next).toBeFocused();
});
