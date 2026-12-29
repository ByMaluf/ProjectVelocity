import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3200);
// Uses the installed Chrome. For Playwright's own build: `npx playwright install chromium` and PW_CHANNEL=chromium.
const channel = process.env.PW_CHANNEL ?? "chrome";

/** Runs against the production build, so run `npm run build` first. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: process.env.CI ? 2 : 6,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, channel, trace: "retain-on-failure" },
  webServer: {
    command: `npm run start -- --port ${PORT}`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel, viewport: { width: 390, height: 844 } } },
  ],
});
