import { expect, test, type Page } from "@playwright/test";

/**
 * Regression: the field used to be controlled by the URL, which Next.js updates in a
 * low-priority transition, so fast typing lost characters ("vector" became "vecor").
 */
const main = (page: Page) => page.getByRole("main");
const field = (page: Page) => main(page).getByRole("searchbox", { name: "Search bikes" });

async function throttle(page: Page, rate: number) {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setCPUThrottlingRate", { rate });
}

for (const cpu of [1, 6]) {
  for (const delay of [0, 10, 30, 80, 200]) {
    test(`typing keeps every character: ${delay} ms apart, CPU ${cpu}x slower`, async ({ page }) => {
      await page.goto("/bikes?material=carbon");
      await expect(main(page).getByText("2 bikes shown")).toBeAttached();
      await throttle(page, cpu);
      await field(page).click();
      await field(page).pressSequentially("aero vector", { delay });
      expect(await field(page).inputValue()).toBe("aero vector");
      await expect(main(page).getByText("1 bike shown")).toBeAttached();
      await expect(page).toHaveURL("/bikes?material=carbon&q=aero+vector");
      await expect(field(page)).toHaveValue("aero vector");
    });
  }
}

test("fast correction and typing in the middle keep the caret and the text", async ({ page }) => {
  await page.goto("/bikes");
  await field(page).click();
  await field(page).pressSequentially("vectr");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.type("o");
  await expect(field(page)).toHaveValue("vector");
  expect(await field(page).evaluate((input: HTMLInputElement) => input.selectionStart)).toBe(5);
  await page.keyboard.press("End");
  for (let i = 0; i < 6; i++) await page.keyboard.press("Backspace");
  await page.keyboard.type("rift");
  await expect(field(page)).toHaveValue("rift");
  await expect(page).toHaveURL("/bikes?q=rift");
  await expect(main(page).getByRole("link", { name: "Velocity Trail Rift" })).toBeVisible();
});

test("typing survives a change of another filter before the address is updated", async ({ page }) => {
  await page.goto("/bikes?sort=za");
  await field(page).click();
  await field(page).pressSequentially("flow");
  await main(page).getByLabel("Frame material").selectOption("aluminum");
  await expect(page).toHaveURL("/bikes?sort=za&q=flow&material=aluminum");
  await expect(field(page)).toHaveValue("flow");
  await expect(main(page).getByLabel("Sort by")).toHaveValue("za");
});

test("search survives reload, category links, Back and Forward", async ({ page }) => {
  await page.goto("/bikes");
  await field(page).click();
  await field(page).pressSequentially("vector");
  // Leaves immediately: the pending address update must not be lost or land on the next page.
  await main(page).getByRole("link", { name: "Road", exact: true }).click();
  await expect(page).toHaveURL("/bikes/road?q=vector");
  await expect(field(page)).toHaveValue("vector");
  await page.reload();
  await expect(field(page)).toHaveValue("vector");
  await expect(main(page).getByText("1 bike shown")).toBeAttached();

  await main(page).getByRole("link", { name: "Mountain", exact: true }).click();
  await expect(page).toHaveURL("/bikes/mountain?q=vector");
  await expect(main(page).getByRole("heading", { name: "No bikes match." })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL("/bikes/road?q=vector");
  await expect(field(page)).toHaveValue("vector");
  await page.goBack();
  await expect(page).toHaveURL("/bikes?q=vector");
  await expect(field(page)).toHaveValue("vector");
  await page.goForward();
  await expect(page).toHaveURL("/bikes/road?q=vector");
  await expect(main(page).getByText("1 bike shown")).toBeAttached();
});

test("a link without filters clears those of the open catalog", async ({ page }) => {
  await page.goto("/bikes?q=pulse");
  await expect(field(page)).toHaveValue("pulse");
  await page.locator("#site-footer").getByRole("link", { name: "Road", exact: true }).click();
  await expect(page).toHaveURL("/bikes/road");
  await expect(field(page)).toHaveValue("");
});

test("text typed before the page is interactive is kept", async ({ page }) => {
  // Holds the scripts back until the visitor has already typed.
  let release = () => {};
  const typed = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\/_next\/static\/.+\.js/, async (route) => {
    await typed;
    await route.continue();
  });
  await page.goto("/bikes", { waitUntil: "commit" });
  await field(page).click();
  await field(page).pressSequentially("pulse");
  release();
  await expect(main(page).getByText("1 bike shown")).toBeAttached();
  await expect(field(page)).toHaveValue("pulse");
  await expect(field(page)).toBeFocused();
});
