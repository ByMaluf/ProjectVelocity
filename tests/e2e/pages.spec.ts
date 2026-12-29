import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { AUTHOR } from "../../src/lib/site";

const ROUTES = [
  "/",
  "/bikes",
  "/bikes/road",
  "/bikes/mountain",
  "/bikes/urban",
  "/bikes/electric",
  "/bikes/aero-vector",
  "/bikes/trail-rift",
  "/bikes/urban-flow",
  "/bikes/e-line-pulse",
  "/technology",
  "/stories",
  "/stories/precision-in-motion",
  "/stories/beyond-the-road",
  "/about",
  "/bike-finder",
  "/cart",
  "/checkout",
  "/privacy",
];

const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Brings every lazy image and reveal into its final state. */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) {
      scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
}

for (const route of ROUTES) {
  test(`${route} is healthy`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));

    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Velocity/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);

    await scrollThrough(page);
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(" ")).join(" | ")}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("every internal link resolves", async ({ page, request }) => {
  test.skip(test.info().project.name === "mobile", "same markup as desktop");
  const links = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(route);
    const found = await page.locator("a[href]").evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
    found.forEach((href) => links.add(href));
  }
  // The author credit is the only link that leaves the site.
  expect(links.delete(AUTHOR.url)).toBe(true);
  const origin = new URL(page.url()).origin;
  for (const href of links) {
    expect(href.startsWith(origin), `${href} leaves the site`).toBe(true);
    const { pathname, hash } = new URL(href);
    expect((await request.get(pathname)).status(), href).toBe(200);
    if (hash) {
      await page.goto(pathname);
      await expect(page.locator(hash), href).toHaveCount(1);
    }
  }
});

test("every page credits the author", async ({ page }) => {
  for (const route of ["/", "/bikes/aero-vector", "/cart"]) {
    await page.goto(route);
    const credit = page.getByRole("contentinfo").getByRole("link", { name: `Designed and developed by ${AUTHOR.name}` });
    await expect(credit).toHaveAttribute("href", AUTHOR.url);
    await expect(credit.getByRole("img", { name: AUTHOR.name })).toBeVisible();
    await expect(page.locator('meta[name="author"]')).toHaveAttribute("content", AUTHOR.name);
  }
});

test("unknown addresses get a real 404 with a way back", async ({ page }) => {
  for (const path of ["/nowhere", "/bikes/unicycle", "/stories/untold"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Off the map." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
  }
});

for (const [width, height] of [
  [320, 640],
  [768, 1024],
  [1024, 600],
  [1280, 560],
  [2560, 1080],
] as const) {
  test(`nothing overflows at ${width}x${height}`, async ({ page }) => {
    test.skip(test.info().project.name === "mobile", "sizes are set explicitly");
    await page.setViewportSize({ width, height });
    for (const route of ["/", "/bikes", "/bikes/e-line-pulse", "/technology", "/stories/precision-in-motion", "/bike-finder"]) {
      await page.goto(route);
      expect(await overflow(page), route).toBeLessThanOrEqual(0);
    }
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("content and navigation still work", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Every shift counts." })).toBeVisible();
    await expect(page.locator("[data-js-only]").first()).toBeHidden();
    await page.goto("/bikes/trail-rift");
    await expect(page.getByRole("heading", { name: "Specifications" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Add to demo cart" })).toBeHidden();
  });
});
