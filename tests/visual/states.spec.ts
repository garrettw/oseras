import { expect, test } from "@playwright/test";

const THEMES = [
  "modern-tactile",
  "windows-3.1",
  "windows-95",
  "windows-98",
  "windows-2000",
  "windows-xp",
  "windows-7",
  "macos-system-6",
  "macos-system-7",
  "macos-8",
  "macos-9",
  "macos-aqua",
  "macos-leopard",
  "macos-lion",
  "macos-yosemite",
  "macos-big-sur",
] as const;

/*
 * Visual fixtures use the same static HTML board for every theme. Captures
 * cover the base appearance (Default for Modern Tactile, Faithful for
 * historical themes; no optional enhancements), the theme-specific modernized
 * slate, and the fully enhanced contemporary preset.
 */
for (const theme of THEMES) {
  const isModern = theme === "modern-tactile";
  test(`${theme}: ${isModern ? "default" : "faithful"} appearance`, async ({ page }) => {
    const fidelity = isModern ? "" : "&fidelity=faithful";
    await page.goto(`/fixture/?theme=${theme}${fidelity}`, { waitUntil: "networkidle" });
    await expect(page.locator("#fixture")).toHaveScreenshot(
      `${theme}-${isModern ? "default" : "faithful"}.png`,
      { animations: "disabled" },
    );
  });

  test(`${theme}: modernized enhancements`, async ({ page }) => {
    await page.goto(`/fixture/?theme=${theme}&fidelity=modernized`, { waitUntil: "networkidle" });
    await expect(page.locator("#fixture")).toHaveScreenshot(`${theme}-modernized.png`, {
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

const XP_VARIANTS = ["silver", "olive", "media-center"] as const;

/*
 * Windows XP Luna color schemes (Blue is covered above as "windows-xp").
 * Media Center Edition uses the Energy Blue scheme.
 */
for (const variant of XP_VARIANTS) {
  test(`windows-xp ${variant}: faithful appearance`, async ({ page }) => {
    await page.goto(`/fixture/?theme=windows-xp&variant=${variant}&fidelity=faithful`, {
      waitUntil: "networkidle",
    });
    await expect(page.locator("#fixture")).toHaveScreenshot(`windows-xp-${variant}-faithful.png`, {
      animations: "disabled",
    });
  });
}

/* Modal dialog chrome for every theme, opened through the playground demo. */
for (const theme of THEMES) {
  test(`${theme}: modal dialog`, async ({ page }) => {
    const fidelity = theme === "modern-tactile" ? "" : "&fidelity=faithful";
    await page.goto(`/?theme=${theme}${fidelity}`, { waitUntil: "networkidle" });
    await page.locator('[data-os-dialog-open="demo-dialog"]').click();
    const dialog = page.locator("#demo-dialog");
    await expect(dialog).toHaveAttribute("open", "");
    await expect(dialog).toHaveScreenshot(`${theme}-dialog.png`, { animations: "disabled" });
  });
}

for (const variant of XP_VARIANTS) {
  test(`windows-xp ${variant}: modal dialog`, async ({ page }) => {
    await page.goto(`/?theme=windows-xp&variant=${variant}&fidelity=faithful`, {
      waitUntil: "networkidle",
    });
    await page.locator('[data-os-dialog-open="demo-dialog"]').click();
    const dialog = page.locator("#demo-dialog");
    await expect(dialog).toHaveAttribute("open", "");
    await expect(dialog).toHaveScreenshot(`windows-xp-${variant}-dialog.png`, {
      animations: "disabled",
    });
  });
}
