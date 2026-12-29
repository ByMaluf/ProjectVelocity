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

/** The rest of the page changes height with the preference, so the film is brought back into view. */
async function setReducedMotion(page: Page, reduced: boolean) {
  await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
  await expect.poll(() => page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(reduced);
  await scrollToFilm(page);
}

test("turning reduced motion on and off does not undo a pause made by hand", async ({ page }) => {
  await page.goto("/");
  await scrollToFilm(page);
  await expectMoving(page);
  await control(page, "Pause").click();
  for (const reduced of [true, false]) {
    await setReducedMotion(page, reduced);
    await page.waitForTimeout(500);
    expect(await paused(page)).toBe(true);
    await expect(control(page, "Play")).toBeVisible();
  }
  await control(page, "Play").click();
  await expectMoving(page);
});

test("turning reduced motion on stops the film, and turning it off starts it again", async ({ page }) => {
  await page.goto("/");
  await scrollToFilm(page);
  await expectMoving(page);

  await setReducedMotion(page, true);
  await expect(control(page, "Play")).toBeVisible();
  await page.waitForTimeout(400);
  expect(await paused(page)).toBe(true);

  await setReducedMotion(page, false);
  await expectMoving(page);

  // The same for a film that was started by hand before the preference changed.
  await control(page, "Pause").click();
  await control(page, "Play").click();
  await expectMoving(page);
  await setReducedMotion(page, true);
  await expect.poll(() => paused(page)).toBe(true);
});

test("the end of the film restarts nothing that was paused or is out of sight", async ({ page }) => {
  const jumpToEnd = () =>
    film(page).evaluate((video: HTMLVideoElement) => {
      video.currentTime = video.duration;
    });
  await page.goto("/");
  await scrollToFilm(page);
  await expectMoving(page);

  await scrollToFilm(page, 2);
  await expect.poll(() => paused(page)).toBe(true);
  await jumpToEnd();
  await page.waitForTimeout(500);
  expect(await paused(page)).toBe(true);

  await scrollToFilm(page);
  await expectMoving(page);
  await control(page, "Pause").click();
  await jumpToEnd();
  await page.waitForTimeout(500);
  expect(await paused(page)).toBe(true);
  await control(page, "Play").click();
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

test("the control stays readable over the brightest scene, with and without the pointer", async ({ page }) => {
  await page.goto("/");
  await scrollToFilm(page);
  const button = page.getByRole("button", { name: / film$/ });

  /** Opacity of the background on screen, and WCAG contrast of the icon with pure white behind the control. */
  const look = () =>
    button.evaluate((element) => {
      const { backgroundColor, color } = getComputedStyle(element);
      const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d")!;
      const pixel = (...layers: string[]) => {
        context.clearRect(0, 0, 1, 1);
        for (const layer of layers) {
          context.fillStyle = layer;
          context.fillRect(0, 0, 1, 1);
        }
        return [...context.getImageData(0, 0, 1, 1).data] as [number, number, number, number];
      };
      const luminance = (rgb: number[]) => {
        const [r, g, b] = rgb.map((value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
      };
      const own = pixel(backgroundColor);
      return {
        opacity: own[3] / 255,
        dark: Math.max(own[0], own[1], own[2]) < 40,
        contrast: (luminance(pixel(color)) + 0.05) / (luminance(pixel("#fff", backgroundColor)) + 0.05),
      };
    });

  const idle = await look();
  expect(idle.dark).toBe(true);
  expect(idle.opacity).toBeLessThan(1);
  expect(idle.contrast).toBeGreaterThanOrEqual(4.5);

  const box = (await button.boundingBox())!;
  expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);

  if (await page.evaluate(() => matchMedia("(hover: hover) and (pointer: fine)").matches)) {
    await button.hover();
    await expect.poll(async () => (await look()).opacity).toBeGreaterThan(idle.opacity + 0.15);
    const hover = await look();
    expect(hover.dark).toBe(true);
    expect(hover.contrast).toBeGreaterThan(idle.contrast);
  }

  await button.focus();
  await page.keyboard.press("Shift");
  await expect(button).toHaveCSS("outline-color", "rgb(215, 251, 4)");
  await expect(button).toHaveCSS("outline-style", "solid");
});

/** Left edge of the rider, as a share of the width of the film, in the shots that come closest to the title (5 to 7 s). */
const RIDER = 0.377;

for (const [width, height] of [
  [1280, 720],
  [1366, 600],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1080],
  [3440, 1440],
  [768, 1024],
  [390, 844],
  [360, 800],
  [844, 390],
] as const) {
  test(`the title, the rider and the control have room at ${width}x${height}`, async ({ page }) => {
    test.skip(test.info().project.name === "mobile", "sizes are set explicitly");
    await page.setViewportSize({ width, height });
    await page.goto("/");
    // From the opening of the frame to the film leaving: the title moves with the scroll.
    for (const away of [0.5, 0.25, 0, -0.25]) {
      await scrollToFilm(page, away);
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const { overflow, gap, tall } = await page.evaluate((rider) => {
        const video = document.querySelector("video")!.getBoundingClientRect();
        const lines = [...document.querySelectorAll("#campaign-title > span")].map((line) => {
          const text = document.createRange();
          text.selectNodeContents(line);
          return text.getBoundingClientRect();
        });
        // The film is held on the left and covers the frame, so its width is the one of the frame or more.
        const filmWidth = Math.max(video.width, (video.height * 16) / 9);
        const beside = lines.some(({ bottom }) => bottom > video.top);
        return {
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          gap: beside ? (video.left + rider * filmWidth - Math.max(...lines.map(({ right }) => right))) / innerWidth : null,
          tall: video.height / innerHeight,
        };
      }, RIDER);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(tall).toBeLessThanOrEqual(1.001);
      if (width >= 1024) expect(gap, `${away} windows away`).toBeGreaterThan(0.03);
      else expect(gap).toBeNull();
    }

    await scrollToFilm(page);
    const button = page.getByRole("button", { name: / film$/ });
    await expect(button).toBeInViewport({ ratio: 1 });
    // A click that nothing covers.
    await button.click({ trial: true });
  });
}
