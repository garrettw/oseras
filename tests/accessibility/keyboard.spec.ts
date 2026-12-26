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

test("every theme keeps a visible keyboard focus indicator on controls", async ({ page }) => {
  for (const theme of THEMES) {
    const fidelity = theme === "modern-tactile" ? "" : "&fidelity=faithful";
    await page.goto(`/?theme=${theme}${fidelity}`, { waitUntil: "networkidle" });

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
  await expect(stage).not.toHaveAttribute("data-os-fidelity", /.+/);
  await expect(page.locator('[data-fidelity="default"]')).toBeVisible();
  await expect(page.locator('[data-fidelity="default"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-fidelity="faithful"]')).toBeHidden();
  await page.locator('[data-theme-id="windows-95"]').click();
  await expect(stage).toHaveAttribute("data-os-theme", "windows-95");
  await expect(stage).toHaveAttribute("data-os-fidelity", "faithful");
  await expect(page.locator('[data-fidelity="faithful"]')).toBeVisible();
  await expect(page.locator('[data-fidelity="default"]')).toBeHidden();

  await page.locator('[data-fidelity="modernized"]').click();
  await expect(stage).toHaveAttribute("data-os-fidelity", "modernized");
  await expect(page.locator('[data-enhancement="hover"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="modern-spacing"]')).not.toBeChecked();

  await page.locator('[data-enhancement="modern-spacing"]').check();
  await expect(stage).not.toHaveAttribute("data-os-fidelity", /.+/);
  await expect(stage).toHaveAttribute(
    "data-os-enhancements",
    /hover focus transitions modern-spacing modern-geometry/,
  );

  await page.locator('[data-fidelity="faithful"]').click();
  await expect(stage).toHaveAttribute("data-os-fidelity", "faithful");
  await expect(stage).not.toHaveAttribute("data-os-enhancements", /.+/);
  await expect(page.locator('[data-enhancement="hover"]')).not.toBeChecked();
});

test("preset slates vary by theme and unsupported enhancements are disabled", async ({ page }) => {
  await page.goto("/?theme=windows-7&fidelity=modernized", { waitUntil: "networkidle" });
  const stage = page.locator("#pg-stage");
  await expect(page.locator('[data-enhancement="hover"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="focus"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="transitions"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="modern-geometry"]')).not.toBeChecked();
  await expect(page.locator('[data-enhancement="modern-controls"]')).toBeDisabled();

  await page.locator('[data-theme-id="windows-3.1"]').click();
  await expect(stage).toHaveAttribute("data-os-theme", "windows-3.1");
  await expect(page.locator('[data-enhancement="hover"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="modern-geometry"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="transitions"]')).not.toBeChecked();

  await page.locator('[data-fidelity="contemporary"]').click();
  await expect(page.locator('[data-enhancement="modern-controls"]')).toBeEnabled();
  await expect(page.locator('[data-enhancement="modern-controls"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="transitions"]')).toBeChecked();

  // Switching to another theme while contemporary recomputes the slate and drops unsupported modules.
  await page.locator('[data-theme-id="windows-7"]').click();
  await expect(page.locator('[data-enhancement="modern-controls"]')).toBeDisabled();
  await expect(page.locator('[data-enhancement="modern-controls"]')).not.toBeChecked();
  await expect(page.locator('[data-enhancement="modern-geometry"]')).toBeChecked();
});

test("playground layout follows measured header height and container width", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const header = page.locator(".pg-header");
  const sidebar = page.locator(".pg-sidebar");
  const stage = page.locator(".pg-stage");

  await expect
    .poll(async () => {
      const height = await header.evaluate((el) => Math.ceil(el.getBoundingClientRect().height));
      const variable = await page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue("--pg-header-h").trim(),
      );
      return variable === `${height}px`;
    })
    .toBe(true);

  const headerHeight = await header.evaluate((el) => el.getBoundingClientRect().height);
  const sidebarTop = await sidebar.evaluate((el) => parseFloat(getComputedStyle(el).top));
  expect(sidebarTop).toBeGreaterThan(headerHeight);
  await expect(stage).toHaveCSS("border-radius", "10px");

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(stage).toHaveCSS("border-radius", "8px");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
});

test("CSS-only tabs switch panels by pointer and native radio keyboard behavior", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const general = page.locator("#demo-tab-general");
  const advanced = page.locator("#demo-tab-advanced");

  await expect(general).toBeChecked();
  await expect(page.locator('.os-tab-panel[aria-label="General settings"]')).toBeVisible();

  await page.locator('label[for="demo-tab-advanced"]').click();
  await expect(advanced).toBeChecked();
  await expect(page.locator('.os-tab-panel[aria-label="Advanced settings"]')).toBeVisible();
  await expect(page.locator('.os-tab-panel[aria-label="General settings"]')).toBeHidden();

  await advanced.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(general).toBeChecked();
  await expect(page.locator('.os-tab-panel[aria-label="General settings"]')).toBeVisible();
});

test("window controls follow platform order, optional visibility and rollup color", async ({
  page,
}) => {
  const readControls = async () =>
    page.locator("#fixture .os-window__control").evaluateAll((els) =>
      els
        .filter((el) => getComputedStyle(el).display !== "none")
        .map((el) => ({
          kind: [...el.classList].find((name) => name.startsWith("os-window__control--")),
          x: Math.round(el.getBoundingClientRect().x),
        }))
        .sort((a, b) => a.x - b.x),
    );

  await page.goto("/fixture/?theme=windows-3.1&fidelity=faithful", {
    waitUntil: "networkidle",
  });
  let controls = await readControls();
  expect(controls.map((c) => c.kind)).toEqual([
    "os-window__control--menu",
    "os-window__control--min",
    "os-window__control--max",
  ]);
  expect(controls[1].x).toBeLessThan(controls[2].x);

  for (const theme of ["windows-95", "windows-98", "windows-2000", "windows-xp", "windows-7"]) {
    await page.goto(`/fixture/?theme=${theme}&fidelity=faithful`, { waitUntil: "networkidle" });
    controls = await readControls();
    expect(
      controls.map((c) => c.kind),
      theme,
    ).toEqual(["os-window__control--min", "os-window__control--max", "os-window__control--close"]);
  }

  await page.goto("/fixture/?theme=windows-7&fidelity=faithful", { waitUntil: "networkidle" });
  await page
    .locator("#fixture .os-window__control--min, #fixture .os-window__control--max")
    .evaluateAll((els) => els.forEach((el) => el.remove()));
  await expect(page.locator("#fixture .os-window__control--close")).toBeVisible();

  for (const theme of ["macos-system-6", "macos-system-7", "macos-8", "macos-9"]) {
    await page.goto(`/fixture/?theme=${theme}&fidelity=faithful`, { waitUntil: "networkidle" });
    controls = await readControls();
    expect(
      controls.map((c) => c.kind),
      theme,
    ).toEqual(["os-window__control--close", "os-window__control--rollup"]);
    const rollup = page.locator("#fixture .os-window__control--rollup");
    await rollup.hover();
    const rollupFilter = await rollup.evaluate((el) => getComputedStyle(el).filter);
    if (theme === "macos-system-6" || theme === "macos-system-7") {
      expect(rollupFilter).toBe("none");
    } else {
      expect(rollupFilter).toContain("brightness");
    }
  }

  for (const theme of [
    "macos-aqua",
    "macos-leopard",
    "macos-lion",
    "macos-yosemite",
    "macos-big-sur",
  ]) {
    await page.goto(`/fixture/?theme=${theme}&fidelity=faithful`, { waitUntil: "networkidle" });
    controls = await readControls();
    expect(
      controls.map((c) => c.kind),
      theme,
    ).toEqual(["os-window__control--close", "os-window__control--min", "os-window__control--max"]);
    const closeControl = page.locator("#fixture .os-window__control--close");
    await closeControl.hover();
    expect(await closeControl.evaluate((el) => getComputedStyle(el).filter), theme).toContain(
      "brightness",
    );
  }

  await page.goto("/fixture/?theme=macos-big-sur&fidelity=faithful", { waitUntil: "networkidle" });
  const window = page.locator("#fixture .os-window");
  const close = page.locator("#fixture .os-window__control--close");
  await window.evaluate((el) => el.classList.add("os-window--inactive"));
  expect(await close.evaluate((el) => getComputedStyle(el).backgroundImage)).toBe("none");
  await page.locator("#fixture .os-window__controls").hover();
  expect(await close.evaluate((el) => getComputedStyle(el).backgroundImage)).toContain("gradient");
});

test("Windows 7 window close matches the dialog close and attaches min/max as one unit", async ({
  page,
}) => {
  const styleOf = (locator: ReturnType<typeof page.locator>) =>
    locator.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        width: style.width,
        height: style.height,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        color: style.color,
        backgroundImage: style.backgroundImage,
        borderTopWidth: style.borderTopWidth,
        borderBottomLeftRadius: style.borderBottomLeftRadius,
        borderBottomRightRadius: style.borderBottomRightRadius,
        boxShadow: style.boxShadow,
        textShadow: style.textShadow,
      };
    });

  await page.goto("/?theme=windows-7&fidelity=faithful", { waitUntil: "networkidle" });
  await page.locator('[data-os-dialog-open="demo-dialog"]').click();
  const dialogCloseStyle = await styleOf(page.locator("#demo-dialog .os-dialog__close"));
  await page.keyboard.press("Escape");

  await page.goto("/fixture/?theme=windows-7&fidelity=faithful", { waitUntil: "networkidle" });
  const close = page.locator("#fixture .os-window__control--close");
  const min = page.locator("#fixture .os-window__control--min");
  const max = page.locator("#fixture .os-window__control--max");
  const windowCloseStyle = await styleOf(close);

  expect(windowCloseStyle.width).toBe(dialogCloseStyle.width);
  expect(windowCloseStyle.height).toBe(dialogCloseStyle.height);
  expect(windowCloseStyle.fontSize).toBe(dialogCloseStyle.fontSize);
  expect(windowCloseStyle.fontWeight).toBe(dialogCloseStyle.fontWeight);
  expect(windowCloseStyle.backgroundImage).toBe(dialogCloseStyle.backgroundImage);
  expect(windowCloseStyle.borderTopWidth).toBe("0px");
  expect(windowCloseStyle.borderBottomRightRadius).toBe(dialogCloseStyle.borderBottomRightRadius);
  expect(windowCloseStyle.boxShadow).toBe(dialogCloseStyle.boxShadow);
  expect(windowCloseStyle.textShadow).toBe(dialogCloseStyle.textShadow);
  expect(
    await close.evaluate((el) => parseFloat(getComputedStyle(el).borderBottomLeftRadius)),
  ).toBe(0);

  const [minBox, maxBox, closeBox] = await Promise.all([
    min.boundingBox(),
    max.boundingBox(),
    close.boundingBox(),
  ]);
  expect(minBox && maxBox && closeBox).toBeTruthy();
  expect(Math.abs(maxBox!.x - (minBox!.x + minBox!.width))).toBeLessThanOrEqual(1.5);
  expect(Math.abs(closeBox!.x - (maxBox!.x + maxBox!.width))).toBeLessThanOrEqual(1.5);
  expect(
    await page.locator("#fixture .os-window").evaluate((el) => getComputedStyle(el).paddingTop),
  ).toBe("0px");

  // Faithful min/max get a raised blue-glow hover state (not only brightening).
  for (const control of [min, max]) {
    const resting = await styleOf(control);
    await control.hover();
    const hovered = await styleOf(control);
    expect(hovered.backgroundImage).not.toBe(resting.backgroundImage);
    expect(hovered.boxShadow).not.toBe(resting.boxShadow);
    expect(hovered.boxShadow).toContain("176");
  }
  await page.mouse.move(0, 0);

  // A lone close button keeps both bottom corners rounded.
  await page
    .locator("#fixture .os-window__control--min, #fixture .os-window__control--max")
    .evaluateAll((els) => els.forEach((el) => el.remove()));
  const loneCloseStyle = await styleOf(close);
  expect(loneCloseStyle.borderBottomLeftRadius).toBe(dialogCloseStyle.borderBottomLeftRadius);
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
    "/?theme=macos-9&fidelity=modernized&depth=pronounced&accent=%23aa3355&radius=8",
    { waitUntil: "networkidle" },
  );
  const stage = page.locator("#pg-stage");
  await expect(stage).toHaveAttribute("data-os-theme", "macos-9");
  await expect(stage).toHaveAttribute("data-os-fidelity", "modernized");
  await expect(stage).toHaveAttribute("data-os-depth", "pronounced");
  await expect(page.locator('[data-enhancement="hover"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="modern-geometry"]')).toBeChecked();
  await expect(page.locator('[data-enhancement="transitions"]')).not.toBeChecked();

  await page.reload({ waitUntil: "networkidle" });
  await expect(stage).toHaveAttribute("data-os-theme", "macos-9");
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
  await page.goto("/?theme=modern-tactile", { waitUntil: "networkidle" });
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

test("Windows 3.1 faithful dialog uses the left system-menu box with single-click menu and double-click close", async ({
  page,
}) => {
  await page.goto("/?theme=windows-3.1&fidelity=faithful", { waitUntil: "networkidle" });
  const opener = page.locator('[data-os-dialog-open="demo-dialog"]');
  const dialog = page.locator("#demo-dialog");
  const button = dialog.locator(".os-dialog__close");

  await opener.click();
  await expect(dialog).toHaveAttribute("open", "");
  await expect(button).toHaveAttribute("aria-label", "Window menu");
  await expect(button).toHaveAttribute("aria-haspopup", "menu");

  const buttonBox = await button.boundingBox();
  const titleBox = await dialog.locator(".os-dialog__title").boundingBox();
  expect(buttonBox).not.toBeNull();
  expect(titleBox).not.toBeNull();
  expect(buttonBox!.x).toBeLessThan(titleBox!.x + titleBox!.width / 2);

  // Single click opens the period window menu without closing the dialog.
  await button.click();
  const menu = dialog.locator(".os-dialog__menu");
  await expect(menu).toBeVisible();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(menu.locator('[role="menuitem"]')).toHaveCount(6);
  await expect(menu.locator("[data-system-menu-close]")).toContainText("Close");
  await expect(menu.locator('[role="menuitem"]:disabled').first()).toContainText("Restore");

  // Escape closes only the menu first, returning focus to the system box.
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(dialog).toHaveAttribute("open", "");
  await expect(button).toBeFocused();

  // Menu Close closes the dialog.
  await button.click();
  await expect(menu).toBeVisible();
  await menu.locator("[data-system-menu-close]").click();
  await expect(dialog).not.toHaveAttribute("open", "");

  // Double-click on the system box closes the dialog directly.
  await opener.click();
  await expect(dialog).toHaveAttribute("open", "");
  await button.dblclick();
  await expect(dialog).not.toHaveAttribute("open", "");
});

test("modern-controls moves the Windows 3.1 dialog control to a top-right X close button", async ({
  page,
}) => {
  await page.goto("/?theme=windows-3.1&fidelity=contemporary", { waitUntil: "networkidle" });
  const dialog = page.locator("#demo-dialog");
  const button = dialog.locator(".os-dialog__close");

  await page.locator('[data-os-dialog-open="demo-dialog"]').click();
  await expect(dialog).toHaveAttribute("open", "");
  await expect(button).toHaveAttribute("aria-label", "Close dialog");
  await expect(button).not.toHaveAttribute("aria-haspopup", /.+/);

  const buttonBox = await button.boundingBox();
  const titleBox = await dialog.locator(".os-dialog__title").boundingBox();
  expect(buttonBox).not.toBeNull();
  expect(titleBox).not.toBeNull();
  expect(buttonBox!.x).toBeGreaterThan(titleBox!.x + titleBox!.width);

  await button.click();
  await expect(dialog).not.toHaveAttribute("open", "");
  await expect(dialog.locator(".os-dialog__menu")).toHaveCount(0);
});

test("optional fidelity script toggles scripted behaviors in the playground", async ({ page }) => {
  await page.goto("/?theme=windows-3.1&fidelity=faithful", { waitUntil: "networkidle" });
  const dialog = page.locator("#demo-dialog");
  const close = dialog.locator(".os-dialog__close");
  const toggle = page.locator("#pg-scripted");

  await expect(toggle).toBeChecked();
  await expect(close).toHaveAttribute("aria-label", "Window menu");
  await toggle.uncheck();
  await expect(close).toHaveAttribute("aria-label", "Close dialog");
  await expect(page.locator("#demo-dialog .os-dialog__menu")).toHaveCount(0);

  await toggle.check();
  await expect(close).toHaveAttribute("aria-label", "Window menu");

  await page.goto("/?theme=windows-7&fidelity=faithful", { waitUntil: "networkidle" });
  const range = page.locator("#demo-volume");
  await expect
    .poll(async () => range.evaluate((el) => el.style.getPropertyValue("--os-range-progress")))
    .toBe("60.00%");
  await page.locator("#pg-scripted").uncheck();
  await expect
    .poll(async () => range.evaluate((el) => el.style.getPropertyValue("--os-range-progress")))
    .toBe("");
});
