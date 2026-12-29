import { expect, test, type Page } from "@playwright/test";

const FILM = "**/trail-rift-fpv.mp4";

const film = (page: Page) => page.locator("video");
const control = (page: Page, action: "Play" | "Pause") => page.getByRole("button", { name: `${action} film` });
const poster = (page: Page) => page.getByRole("img", { name: /cyclist descending a rocky mountain trail/ });
const time = (page: Page) => film(page).evaluate((video: HTMLVideoElement) => video.currentTime);
const paused = (page: Page) => film(page).evaluate((video: HTMLVideoElement) => video.paused);

/** Addresses of the film requested so far, with the byte each request starts from. */
function watchDownloads(page: Page) {
  const starts: string[] = [];
  page.on("request", (request) => request.url().endsWith(".mp4") && starts.push(request.headers().range ?? "bytes=0-"));
  return starts;
}

/** Puts the film at the top of the window, or a number of windows away from there. */
async function scrollToFilm(page: Page, windowsAway = 0) {
  await poster(page).evaluate((image, away) => scrollTo(0, scrollY + image.getBoundingClientRect().top - innerHeight * (0.1 + away)), windowsAway);
}

async function expectMoving(page: Page) {
  await expect.poll(() => paused(page)).toBe(false);
  const before = await time(page);
  await expect.poll(() => time(page)).toBeGreaterThan(before);
}

test("downloads the film once, and only when its section is near", async ({ page }) => {
  const downloads = watchDownloads(page);
  await page.goto("/", { waitUntil: "networkidle" });
  expect(downloads).toEqual([]);

  await scrollToFilm(page, 1.2);
  await expect.poll(() => downloads.length).toBeGreaterThan(0);
  expect(await paused(page)).toBe(true);

  await scrollToFilm(page);
  await expectMoving(page);
  await expect(film(page)).toHaveCSS("opacity", "1");
  for (const away of [-3, 0, 3, 0]) await scrollToFilm(page, away);
  await expectMoving(page);
  expect(downloads.filter((range) => range === "bytes=0-")).toHaveLength(1);
});

test("plays while on screen and picks up where it stopped", async ({ page }) => {
  await page.goto("/");
  await scrollToFilm(page);
  await expectMoving(page);
  for (const away of [2, -2]) {
    await scrollToFilm(page, away);
    await expect.poll(() => paused(page)).toBe(true);
    const stopped = await time(page);
    expect(stopped).toBeGreaterThan(0);
    await scrollToFilm(page);
    await expectMoving(page);
    expect(await time(page)).toBeGreaterThanOrEqual(stopped);
  }
});

test("a pause made by hand lasts until play is pressed", async ({ page }) => {
  const switchTab = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, "hidden", { configurable: true, get: () => value });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);

  await page.goto("/");
  await scrollToFilm(page);
  await expectMoving(page);

  await switchTab(true);
  await expect(control(page, "Play")).toBeVisible();
  await switchTab(false);
  await expectMoving(page);

  await control(page, "Pause").focus();
  await page.keyboard.press("Enter");
  await expect(control(page, "Play")).toBeFocused();
  await scrollToFilm(page, 2);
  await scrollToFilm(page);
  await switchTab(true);
  await switchTab(false);
  await page.waitForTimeout(400);
  expect(await paused(page)).toBe(true);

  await page.keyboard.press("Space");
  await expectMoving(page);
});

test("starts again without showing a stopped control or an empty frame", async ({ page }) => {
  await page.goto("/");
  await scrollToFilm(page);
  await expectMoving(page);
  const seen = await film(page).evaluate(async (video: HTMLVideoElement) => {
    const labels = new Set<string | null>();
    const button = document.querySelector('[aria-label$=" film"]')!;
    new MutationObserver(() => labels.add(button.getAttribute("aria-label"))).observe(button, { attributes: true });
    const canvas = video.parentElement!.querySelector("canvas")!;
    video.currentTime = video.duration - 0.3;
    await new Promise((resolve) => video.addEventListener("ended", resolve, { once: true }));
    // This listener runs after the one of the page: the last frame is already on top.
    const { width, height } = canvas;
    const center = [...canvas.getContext("2d")!.getImageData(width / 2, height / 2, 1, 1).data];
    await new Promise((resolve) => setTimeout(resolve, 1600));
    return { labels: [...labels], width, covered: center[3], left: canvas.width };
  });
  expect(seen).toEqual({ labels: [], width: 1920, covered: 255, left: 0 });
  expect(await time(page)).toBeLessThan(6);
  await expectMoving(page);
});

test("with reduced motion the film is a photo until play is pressed, and plays once", async ({ page }) => {
  const downloads = watchDownloads(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await scrollToFilm(page);
  await expect(poster(page)).toBeInViewport();
  await page.waitForTimeout(400);
  expect(downloads).toEqual([]);

  await control(page, "Play").click();
  await expectMoving(page);
  await film(page).evaluate((video: HTMLVideoElement) => {
    video.currentTime = video.duration - 0.3;
  });
  await expect(control(page, "Play")).toBeVisible();
  await expect.poll(() => time(page)).toBe(0);
  expect(await paused(page)).toBe(true);

  // Leaving the section ends what was asked for.
  await control(page, "Play").click();
  await expectMoving(page);
  await scrollToFilm(page, 2);
  await scrollToFilm(page);
  await page.waitForTimeout(400);
  expect(await paused(page)).toBe(true);
});

test("on a metered connection the film waits to be asked for", async ({ page }) => {
  const downloads = watchDownloads(page);
  await page.addInitScript(() => Object.defineProperty(navigator, "connection", { value: { saveData: true, effectiveType: "4g" } }));
  await page.goto("/");
  await scrollToFilm(page);
  await page.waitForTimeout(400);
  expect(downloads).toEqual([]);
  await control(page, "Play").click();
  await expectMoving(page);
});

test("when the browser refuses to start the film, the control still does", async ({ page }) => {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  await page.addInitScript(() => {
    let pressed = false;
    addEventListener("click", () => (pressed = true), { capture: true });
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
      return pressed ? play.call(this) : Promise.reject(new DOMException("", "NotAllowedError"));
    };
  });
  await page.goto("/");
  await scrollToFilm(page);
  await expect(poster(page)).toBeInViewport();
  await control(page, "Play").click();
  await expectMoving(page);
  expect(problems).toEqual([]);
});

test("without the film the section is complete, and has no control that does nothing", async ({ page }) => {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  await page.route(FILM, (route) => route.abort());
  await page.goto("/");
  await scrollToFilm(page);
  await expect(film(page)).toHaveCount(0);
  await expect(page.getByRole("button", { name: / film$/ })).toHaveCount(0);
  await expect(poster(page)).toBeInViewport();
  expect(await poster(page).evaluate((image: HTMLImageElement) => image.decode().then(() => image.naturalWidth))).toBeGreaterThan(300);
  await expect(page.getByRole("heading", { name: "Beyond the road." })).toBeVisible();
  await page.getByRole("link", { name: "Explore Rift" }).last().click();
  await expect(page).toHaveURL("/bikes/trail-rift");
  expect(problems).toEqual([]);
});

test("leaving the page ends the film, and coming back starts it again", async ({ page }) => {
  await page.goto("/");
  await scrollToFilm(page);
  await expectMoving(page);
  const left = await film(page).elementHandle();
  await page.getByRole("link", { name: "Read the story" }).first().click();
  await expect(page).toHaveURL("/stories/beyond-the-road");
  await expect.poll(() => left!.evaluate((video) => [(video as HTMLVideoElement).paused, video.hasAttribute("src")])).toEqual([true, false]);
  await page.goBack();
  await scrollToFilm(page);
  await expectMoving(page);
});
