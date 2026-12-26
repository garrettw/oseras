import AxeBuilder from "@axe-core/playwright";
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

for (const theme of THEMES) {
  const baseLabel = theme === "modern-tactile" ? "default" : "faithful";
  const baseFidelity = theme === "modern-tactile" ? "" : "&fidelity=faithful";
  test(`playground has no automated accessibility violations: ${theme} (${baseLabel})`, async ({
    page,
  }) => {
    await page.goto(`/?theme=${theme}${baseFidelity}`, { waitUntil: "networkidle" });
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
  test.setTimeout(180_000);
  for (const theme of THEMES) {
    await page.goto(`/fixture/?theme=${theme}`, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, `violations in ${theme}`).toEqual([]);
  }
});

test("Windows XP Luna variants pass automated accessibility checks", async ({ page }) => {
  test.setTimeout(120_000);
  for (const variant of ["silver", "olive", "media-center"]) {
    await page.goto(`/?theme=windows-xp&variant=${variant}&fidelity=faithful`, {
      waitUntil: "networkidle",
    });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, `violations in windows-xp variant ${variant}`).toEqual([]);
  }
});

test("the open modal dialog passes automated accessibility checks in every theme", async ({
  page,
}) => {
  test.setTimeout(180_000);
  for (const theme of THEMES) {
    const fidelity = theme === "modern-tactile" ? "" : "&fidelity=faithful";
    await page.goto(`/?theme=${theme}${fidelity}`, { waitUntil: "networkidle" });
    await page.locator('[data-os-dialog-open="demo-dialog"]').click();
    const dialog = page.locator("#demo-dialog");
    await expect(dialog).toHaveAttribute("open", "");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, `dialog violations in ${theme}`).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(dialog).not.toHaveAttribute("open", "");
  }
});

test("the faithful Windows 3.1 system menu passes automated accessibility checks", async ({
  page,
}) => {
  await page.goto("/?theme=windows-3.1&fidelity=faithful", { waitUntil: "networkidle" });
  await page.locator('[data-os-dialog-open="demo-dialog"]').click();
  await page.locator("#demo-dialog .os-dialog__close").click();
  await expect(page.locator("#demo-dialog .os-dialog__menu")).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
