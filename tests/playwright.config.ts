import { defineConfig, devices } from "@playwright/test";

const PORT = 4321;
const baseURL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: ".",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  // axe-core + full-page accessibility scans are CPU-heavy; one worker keeps
  // individual scans comfortably inside the test timeout.
  workers: 1,
  timeout: 60_000,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: `pnpm --filter @oseras/playground preview --port ${PORT} --host 127.0.0.1`,
    url: `${baseURL}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  projects: [
    {
      name: "visual",
      testMatch: /visual\/.*\.spec\.ts/,
      testDir: "./visual",
      snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 820, height: 1100 },
        deviceScaleFactor: 1,
      },
    },
    {
      name: "accessibility",
      testMatch: /accessibility\/.*\.spec\.ts/,
      testDir: "./accessibility",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 1000 },
      },
    },
  ],
});
