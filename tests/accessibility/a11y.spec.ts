import AxeBuilder from "@axe-core/playwright";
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

for (const theme of THEMES) {
  test(`playground has no automated accessibility violations: ${theme} (faithful)`, async ({
    page,
  }) => {
    await page.goto(`/?theme=${theme}&fidelity=faithful`, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test(`playground has no automated accessibility violations: ${theme} (contemporary)`, async ({
    page,
  }) => {
    await page.goto(`/?theme=${theme}&fidelity=contemporary`, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("fixture page passes automated accessibility checks in every theme", async ({ page }) => {
  for (const theme of THEMES) {
    await page.goto(`/fixture/?theme=${theme}`, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, `violations in ${theme}`).toEqual([]);
  }
});
