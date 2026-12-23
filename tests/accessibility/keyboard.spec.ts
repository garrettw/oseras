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
  "macos-snow-leopard",
  "macos-lion",
] as const;

test("every theme keeps a visible keyboard focus indicator on controls", async ({ page }) => {
  for (const theme of THEMES) {
    await page.goto(`/?theme=${theme}&fidelity=faithful`, { waitUntil: "networkidle" });

    const button = page.locator("#buttons .os-button--primary").first();
    await button.focus();
    const focusStyle = await button.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
        outlineColor: style.outlineColor,
      };
    });
    expect(focusStyle.outlineStyle, `${theme} button outline style`).not.toBe("none");
    expect(parseFloat(focusStyle.outlineWidth), `${theme} button outline width`).toBeGreaterThan(0);

    const input = page.locator("#demo-email");
    await input.focus();
    const inputFocus = await input.evaluate((el) => {
      const style = getComputedStyle(el);
      return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
    });
    expect(inputFocus.outlineStyle, `${theme} input outline style`).not.toBe("none");
    expect(parseFloat(inputFocus.outlineWidth), `${theme} input outline width`).toBeGreaterThan(0);
  }
});

test("form controls remain keyboard operable in the faithful Windows 95 theme", async ({
  page,
}) => {
  await page.goto("/?theme=windows-95&fidelity=faithful", { waitUntil: "networkidle" });

  const checkbox = page.locator("#demo-beta");
  await checkbox.focus();
  await expect(checkbox).toBeFocused();
  await page.keyboard.press("Space");
  await expect(checkbox).toBeChecked();

  const radio = page.locator("#demo-density-compact");
  await radio.focus();
  await page.keyboard.press("Space");
  await expect(radio).toBeChecked();

  const range = page.locator("#demo-volume");
  await range.focus();
  const before = await range.inputValue();
  await page.keyboard.press("ArrowRight");
  await expect(range).not.toHaveValue(before);
});

test("select and file inputs have accessible names via label association", async ({ page }) => {
  await page.goto("/?theme=modern-tactile", { waitUntil: "networkidle" });
  await expect(page.getByLabel("Plan")).toHaveCount(2);
  await expect(page.getByLabel("Project archive")).toBeVisible();
  await expect(page.getByLabel("Email address")).toHaveCount(2);
});

test("theme, fidelity and enhancement controls update the preview stage", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const stage = page.locator("#pg-stage");

  await expect(stage).toHaveAttribute("data-os-theme", "modern-tactile");
  await page.locator('[data-theme-id="windows-95"]').click();
  await expect(stage).toHaveAttribute("data-os-theme", "windows-95");

  await page.locator('[data-fidelity="modernized"]').click();
  await expect(stage).toHaveAttribute("data-os-fidelity", "modernized");
  await expect(page.locator('[data-enhancement="hover"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="modern-spacing"]')).not.toBeChecked();

  await page.locator('[data-enhancement="modern-spacing"]').check();
  await expect(stage).not.toHaveAttribute("data-os-fidelity", /.+/);
  await expect(stage).toHaveAttribute(
    "data-os-enhancements",
    /hover focus transitions modern-spacing/,
  );

  await page.locator('[data-fidelity="faithful"]').click();
  await expect(stage).toHaveAttribute("data-os-fidelity", "faithful");
  await expect(stage).not.toHaveAttribute("data-os-enhancements", /.+/);
  await expect(page.locator('[data-enhancement="hover"]')).not.toBeChecked();
});

test("token tuning applies inline CSS custom properties and updates generated CSS", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#pg-accent").fill("#aa3355");
  await page.locator("#pg-edge").fill("70");
  await page.locator("#pg-radius").fill("9");

  const values = await page.locator("#pg-stage").evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      accent: style.getPropertyValue("--os-color-accent").trim(),
      radius: style.getPropertyValue("--os-radius-control").trim(),
    };
  });
  expect(values.accent).toBe("#aa3355");
  expect(values.radius).toBe("9px");

  const generated = await page.locator("#pg-token-css").textContent();
  expect(generated).toContain("--os-color-accent: #aa3355;");
  expect(generated).toContain("--os-radius-control: 9px;");

  await page.locator("#pg-reset-tokens").click();
  await expect(page.locator("#pg-token-css")).toContainText("No token overrides");
});

test("configuration is reflected in the URL and restored on reload", async ({ page }) => {
  await page.goto(
    "/?theme=macos-platinum&fidelity=modernized&depth=pronounced&accent=%23aa3355&radius=8",
    { waitUntil: "networkidle" },
  );
  const stage = page.locator("#pg-stage");
  await expect(stage).toHaveAttribute("data-os-theme", "macos-platinum");
  await expect(stage).toHaveAttribute("data-os-fidelity", "modernized");
  await expect(stage).toHaveAttribute("data-os-depth", "pronounced");
  await expect(page.locator('[data-enhancement="hover"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="transitions"]')).toBeChecked();

  await page.reload({ waitUntil: "networkidle" });
  await expect(stage).toHaveAttribute("data-os-theme", "macos-platinum");
  await expect(stage).toHaveAttribute("data-os-fidelity", "modernized");
});

test("reduced-motion media preference collapses transitions", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/?theme=modern-tactile&fidelity=contemporary", { waitUntil: "networkidle" });
  const duration = await page
    .locator("#buttons .os-button--primary")
    .first()
    .evaluate((el) => {
      return getComputedStyle(el).transitionDuration;
    });
  for (const part of duration.split(",")) {
    expect(parseFloat(part)).toBeLessThanOrEqual(0.001);
  }
  await context.close();
});

test("forced-colors mode keeps controls bordered and uses system colors", async ({ browser }) => {
  const context = await browser.newContext({ forcedColors: "active" });
  const page = await context.newPage();
  await page.goto("/?theme=modern-tactile&fidelity=faithful", { waitUntil: "networkidle" });
  const result = await page
    .locator("#buttons .os-button--primary")
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el);
      return { borderStyle: style.borderTopStyle, borderWidth: style.borderTopWidth };
    });
  expect(result.borderStyle).not.toBe("none");
  expect(parseFloat(result.borderWidth)).toBeGreaterThan(0);
  await context.close();
});

test("native modal dialog opens, contains focus, closes with Escape and restores focus", async ({
  page,
}) => {
  await page.goto("/?theme=windows-95&fidelity=faithful", { waitUntil: "networkidle" });
  const opener = page.locator('[data-os-dialog-open="demo-dialog"]');
  await opener.focus();
  await page.keyboard.press("Enter");

  const dialog = page.locator("#demo-dialog");
  await expect(dialog).toHaveAttribute("open", "");
  const focusInside = await page.evaluate(() => {
    const active = document.activeElement;
    return Boolean(active && active.closest("#demo-dialog"));
  });
  expect(focusInside).toBe(true);

  await page.keyboard.press("Escape");
  await expect(dialog).not.toHaveAttribute("open", "");
  await expect(opener).toBeFocused();
});

test("modal dialog close button and backdrop click dismiss the modal", async ({ page }) => {
  await page.goto("/?theme=windows-xp&fidelity=faithful", { waitUntil: "networkidle" });
  const opener = page.locator('[data-os-dialog-open="demo-dialog"]');
  const dialog = page.locator("#demo-dialog");

  await opener.click();
  await expect(dialog).toHaveAttribute("open", "");
  await dialog.locator(".os-dialog__close").click();
  await expect(dialog).not.toHaveAttribute("open", "");

  await opener.click();
  await expect(dialog).toHaveAttribute("open", "");
  await page.mouse.click(5, 5);
  await expect(dialog).not.toHaveAttribute("open", "");
});
