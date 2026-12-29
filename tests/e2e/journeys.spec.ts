import { expect, test } from "@playwright/test";

const isMobile = () => test.info().project.name === "mobile";

test("bikes menu opens, closes with Escape and leads to a bike", async ({ page }) => {
  test.skip(isMobile(), "desktop only");
  await page.goto("/about");
  const trigger = page.getByRole("button", { name: "Bikes" });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.locator("#bikes-menu").getByRole("link", { name: /Rift/ }).click();
  await expect(page).toHaveURL("/bikes/trail-rift");
  await expect(page.locator("#bikes-menu")).toHaveCount(0);
});

test("mobile menu traps focus, returns it and closes on navigation", async ({ page }) => {
  test.skip(!isMobile(), "mobile only");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement?.closest("dialog")))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Technology" }).click();
  await expect(page).toHaveURL("/technology");
  await expect(menu).toBeHidden();
});

test("search finds bikes and stories and explains an empty result", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Search bikes and stories" });
  const input = dialog.getByRole("searchbox");
  await expect(input).toBeFocused();
  await input.fill("zeppelin");
  await expect(dialog.getByText("No results. Try another term.")).toBeVisible();
  await input.fill("road");
  await expect(dialog.getByRole("link", { name: /Beyond the road/ })).toBeVisible();
  await dialog.getByRole("link", { name: /Aero Vector/ }).click();
  await expect(page).toHaveURL("/bikes/aero-vector");
  await expect(dialog).toBeHidden();
});

test("catalog filters live in the address and survive a reload", async ({ page }) => {
  await page.goto("/bikes");
  const main = page.getByRole("main");
  await main.getByLabel("Frame material").selectOption("aluminum");
  await expect(page).toHaveURL("/bikes?material=aluminum");
  await expect(main.getByText("2 bikes shown")).toBeAttached();
  await page.reload();
  await expect(main.getByLabel("Frame material")).toHaveValue("aluminum");
  await expect(main.getByText("2 bikes shown")).toBeAttached();
  await main.getByRole("link", { name: "Road", exact: true }).click();
  await expect(main.getByRole("heading", { name: "No bikes match." })).toBeVisible();
  await main.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL("/bikes/road");
  await expect(main.getByText("1 bike shown")).toBeAttached();
  await page.goBack();
  await expect(page).toHaveURL("/bikes?material=aluminum");
  await expect(main.getByText("2 bikes shown")).toBeAttached();
});

test("gallery steps through eight views and enlarges the current one", async ({ page }) => {
  await page.goto("/bikes/trail-rift");
  const gallery = page.getByRole("region", { name: "Rift gallery" });
  await gallery.getByRole("button", { name: "Next view" }).click();
  await expect(gallery.getByText("2 / 8")).toBeVisible();
  await gallery.getByRole("button", { name: "View larger" }).click();
  const dialog = page.getByRole("dialog", { name: "Rift, enlarged view" });
  await expect(dialog.getByRole("img", { name: /Front three-quarter/ })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByText("3 / 8")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(gallery.getByRole("button", { name: "View larger" })).toBeFocused();
  await expect(gallery.getByText("3 / 8")).toBeVisible();
});

test("demo purchase goes from bike to confirmation without asking for data", async ({ page }) => {
  // Kaspersky, when installed, injects its own script into every page. That traffic is not the site's.
  const external: string[] = [];
  page.on("request", (request) => {
    const { protocol, hostname } = new URL(request.url());
    if (protocol.startsWith("http") && hostname !== "localhost" && !hostname.endsWith(".kaspersky-labs.com")) external.push(request.url());
  });

  await page.goto("/bikes/urban-flow");
  await page.getByRole("button", { name: "Add to demo cart" }).click();
  await expect(page.getByText("Flow added.")).toBeVisible();
  await page.getByRole("link", { name: "View your selection" }).click();
  await page.getByRole("button", { name: "Add one Flow" }).click();
  await expect(page.getByText("2 bikes", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("2 bikes", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Cart, 2 bikes" })).toBeVisible();

  await page.getByRole("link", { name: "Review selection" }).click();
  await expect(page.getByText("no order or payment will be created")).toBeVisible();
  await expect(page.locator("main input, main textarea, main select")).toHaveCount(0);
  await page.getByRole("button", { name: "Complete demo" }).click();
  await expect(page.getByRole("heading", { name: "Demo completed." })).toBeFocused();
  await expect(page.getByText("No order has been placed.")).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("velocity-demo-cart"))).toBe("[]");
  expect(external).toEqual([]);
});

test("a damaged stored cart does not break the page", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("velocity-demo-cart", '[{"slug":"__proto__","quantity":1},{"slug":'));
  await page.goto("/cart");
  await expect(page.getByRole("heading", { name: "Nothing here yet." })).toBeVisible();
});

test("bike finder moves focus with each step and explains the match", async ({ page }) => {
  await page.goto("/bike-finder");
  await page.getByRole("button", { name: /^Trail/ }).click();
  await expect(page.getByRole("heading", { name: "Whose energy?" })).toBeFocused();
  await page.getByRole("button", { name: /^My own/ }).click();
  await expect(page.getByRole("heading", { name: "What matters first?" })).toBeFocused();
  await expect(page.getByRole("button", { name: /^Assistance/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: /^Assisted/ }).click();
  await page.getByRole("button", { name: /^Control/ }).click();
  await expect(page.getByRole("heading", { name: /Your recommended model\s*Pulse/ })).toBeFocused();
  await expect(page.getByText(/For technical trails, look at the Rift/)).toBeVisible();
  await page.getByRole("button", { name: "Start again" }).click();
  await expect(page.getByRole("heading", { name: "Where do you ride most?" })).toBeFocused();
  await expect(page.getByRole("button", { name: /^Trail/ })).toHaveAttribute("aria-pressed", "false");
});
