import { expect, test } from "@playwright/test";

const THEMES = [
  "modern-tactile",
  "windows-3.1",
  "windows-95",
  "windows-98",
  "windows-2000",
  "windows-xp",
  "macos-platinum",
  "macos-aqua",
] as const;

/*
 * Visual fixtures use the same static HTML board for every theme. Captures
 * cover the faithful appearance (no optional enhancements) and the fully
 * enhanced contemporary preset.
 */
for (const theme of THEMES) {
  test(`${theme}: faithful appearance`, async ({ page }) => {
    await page.goto(`/fixture/?theme=${theme}&fidelity=faithful`, { waitUntil: "networkidle" });
    await expect(page.locator("#fixture")).toHaveScreenshot(`${theme}-faithful.png`, {
      animations: "disabled",
    });
  });

  test(`${theme}: contemporary enhancements`, async ({ page }) => {
    await page.goto(`/fixture/?theme=${theme}&fidelity=contemporary`, { waitUntil: "networkidle" });
    await expect(page.locator("#fixture")).toHaveScreenshot(`${theme}-contemporary.png`, {
      animations: "disabled",
    });
  });
}

test("modern tactile: dimensionality levels change only intensity", async ({ page }) => {
  for (const depth of ["subtle", "balanced", "pronounced"]) {
    await page.goto(`/fixture/?theme=modern-tactile&depth=${depth}`, { waitUntil: "networkidle" });
    await expect(page.locator("#fixture")).toHaveScreenshot(`modern-tactile-depth-${depth}.png`, {
      animations: "disabled",
    });
  }
});
