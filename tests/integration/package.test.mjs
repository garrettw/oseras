import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const pkgDir = join(root, "packages/oseras");
const dist = join(pkgDir, "dist");
const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));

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
];
const ENHANCEMENTS = [
  "hover",
  "focus",
  "transitions",
  "modern-spacing",
  "modern-colors",
  "modern-geometry",
  "modern-controls",
];
const UTILITIES = ["pinstripe", "preview-states"];

const read = (rel) => readFileSync(join(dist, rel), "utf8");

test("package has no runtime JavaScript dependencies", () => {
  assert.equal(pkg.dependencies, undefined, "library must not declare runtime dependencies");
  assert.equal(pkg.peerDependencies, undefined, "library must not declare peer dependencies");
  assert.equal(pkg.main, undefined, "library core remains CSS-first, with no JS entry point");
  assert.ok(pkg.exports["./package.json"], "package.json export is required for tooling");
});

test("optional fidelity script is shipped separately and dependency-free", () => {
  const script = read("optional/fidelity.js");
  assert.ok(script.includes("export function initFidelity"));
  assert.ok(script.includes("export function destroyFidelity"));
  assert.ok(script.includes("export function refreshFidelity"));
  assert.ok(!/^\s*import\s/m.test(script), "optional script must not import dependencies");
  assert.ok(
    !/^\s*(?:const|let|var)\s+\w+\s*=\s*require\(|^\s*require\(/m.test(script),
    "optional script must not require dependencies",
  );
  assert.ok(!/https?:\/\//.test(script), "optional script must not load remote resources");
});

test("optional fidelity script is exposed as an optional export", () => {
  assert.ok(existsSync(join(dist, "optional", "fidelity.js")));
  assert.equal(pkg.exports["./optional/*"], "./dist/optional/*");
});

test("all declared export targets exist after build", () => {
  assert.ok(existsSync(join(dist, "index.css")));
  assert.ok(existsSync(join(dist, "core.css")));
  for (const theme of THEMES) assert.ok(existsSync(join(dist, "themes", `${theme}.css`)));
  for (const name of ENHANCEMENTS) assert.ok(existsSync(join(dist, "enhancements", `${name}.css`)));
  for (const name of UTILITIES) assert.ok(existsSync(join(dist, "utilities", `${name}.css`)));

  assert.equal(pkg.exports["."], "./dist/index.css");
  assert.equal(pkg.exports["./core"], "./dist/core.css");
  assert.equal(pkg.exports["./themes/*"], "./dist/themes/*.css");
  assert.equal(pkg.exports["./enhancements/*"], "./dist/enhancements/*.css");
  assert.equal(pkg.exports["./utilities/*"], "./dist/utilities/*.css");
});

test("every stylesheet opens with the cascade-layer order declaration", () => {
  const files = [
    "index.css",
    "core.css",
    ...THEMES.map((t) => `themes/${t}.css`),
    ...ENHANCEMENTS.map((e) => `enhancements/${e}.css`),
    ...UTILITIES.map((u) => `utilities/${u}.css`),
  ];
  const expected =
    "@layer os.reset, os.tokens, os.base, os.theme, os.enhancements, os.utilities, os.overrides;";
  for (const file of files) {
    const css = read(file);
    assert.ok(css.includes(expected), `${file} must declare the layer order`);
    // The @layer statement must precede every rule block.
    const firstBrace = css.indexOf("{");
    const statementIndex = css.indexOf(expected);
    assert.ok(
      statementIndex !== -1 && statementIndex < firstBrace,
      `${file}: layer statement comes first`,
    );
  }
});

test("core bundles Modern Tactile only as the default identity", () => {
  const core = read("core.css");
  assert.ok(core.includes("Modern Tactile"));
  assert.ok(core.includes("--os-color-surface"));
  assert.ok(core.includes(".os-button"));
  for (const theme of ["windows-95", "macos-9", "macos-aqua"]) {
    assert.ok(!core.includes(`data-os-theme="${theme}"`), `core.css must not include ${theme}`);
  }
});

test("index bundles every theme, enhancement and utility", () => {
  const index = read("index.css");
  for (const theme of THEMES) assert.ok(index.includes(`data-os-theme="${theme}"`), theme);
  for (const name of ENHANCEMENTS)
    assert.ok(index.includes(`data-os-enhancements~="${name}"`), name);
  assert.ok(index.includes(".os-pinstripe"));
  assert.ok(index.includes(".os-is-focus"));
});

test("theme bundles are isolated from one another", () => {
  for (const theme of THEMES) {
    const css = read(`themes/${theme}.css`);
    assert.ok(css.includes(`data-os-theme="${theme}"`), `${theme} must scope its rules`);
    for (const other of THEMES) {
      if (other === theme) continue;
      assert.ok(!css.includes(`data-os-theme="${other}"`), `${theme} must not style ${other}`);
    }
  }
});

test("theme sheets define tokens in os.tokens and skin in os.theme", () => {
  for (const theme of THEMES) {
    const css = read(`themes/${theme}.css`);
    const tokensBlock = css.indexOf("@layer os.tokens");
    const themeBlock = css.indexOf("@layer os.theme");
    assert.ok(tokensBlock !== -1, `${theme}: tokens layer present`);
    assert.ok(themeBlock > tokensBlock, `${theme}: theme layer follows tokens layer`);
    const tokens = css.slice(tokensBlock, themeBlock);
    const skin = css.slice(themeBlock);
    assert.ok(tokens.includes("--os-"), `${theme}: custom properties belong to tokens layer`);
    assert.ok(
      !/\.os-[a-z]/.test(tokens.replace(/\/\*[\s\S]*?\*\//g, "")),
      `${theme}: tokens layer must not style classes`,
    );
    if (theme === "modern-tactile") {
      assert.ok(
        skin.includes(".os-button"),
        "modern-tactile: default skin targets component classes",
      );
    } else {
      assert.ok(skin.includes(`[data-os-theme="${theme}"]`), `${theme}: skin is scoped`);
    }
  }
});

test("every theme implements the extended component families", () => {
  const selectors = [
    ".os-tabs",
    ".os-tab__input",
    ".os-tab-panel",
    ".os-progress",
    ".os-scroll",
    ".os-separator",
    ".os-groupbox",
    ".os-list__item",
    ".os-table",
    ".os-menu__item",
    ".os-menubar__item",
    ".os-window__titlebar",
    ".os-window__control",
    ".os-window__statusbar",
  ];
  const core = read("core.css");
  for (const selector of selectors) {
    assert.ok(core.includes(selector), `core provides base scaffolding for ${selector}`);
  }
  for (const theme of THEMES) {
    const css = read(`themes/${theme}.css`);
    for (const selector of selectors) {
      assert.ok(css.includes(selector), `${theme} implements ${selector}`);
    }
  }
});

test("enhancement modules live only in the enhancements layer", () => {
  for (const name of ENHANCEMENTS) {
    const css = read(`enhancements/${name}.css`);
    const layerStart = css.indexOf("@layer os.enhancements {");
    assert.ok(layerStart !== -1, `${name}: enhancements layer block`);
    const body = css.slice(layerStart);
    assert.ok(body.includes(`data-os-enhancements~="${name}"`), `${name}: opt-in selector present`);
    const rulesOnly = body.replace(/\/\*[\s\S]*?\*\//g, "");
    assert.ok(
      !rulesOnly.includes("prefers-reduced-motion"),
      `${name}: reduced-motion handling stays in the baseline layer`,
    );
  }
});

test("baseline accessibility rules are always present in core", () => {
  const core = read("core.css");
  assert.ok(core.includes(":focus-visible"), "visible focus baseline");
  assert.ok(core.includes("prefers-reduced-motion: reduce"), "reduced-motion baseline");
  assert.ok(core.includes("forced-colors: active"), "forced-colors baseline");
  assert.ok(core.includes("outline:"), "focus uses outline");
});

test("stylesheets use CSS-native effects only (no raster images or external URLs)", () => {
  const all = readdirSync(dist, { recursive: true })
    .filter((entry) => String(entry).endsWith(".css"))
    .map((entry) => [String(entry), read(String(entry))]);

  assert.ok(all.length >= 14);
  for (const [file, css] of all) {
    // Inline SVG data URIs contain the SVG namespace URL; strip them first.
    const withoutDataUris = css.replace(/data:image\/svg\+xml[^)]*\)/g, "DATA)");
    assert.ok(!/https?:\/\//.test(withoutDataUris), `${file}: no external URLs`);
    assert.ok(
      !/\.(png|jpe?g|gif|webp|bmp|ico)\b/i.test(css),
      `${file}: no raster image references`,
    );
    for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
      const target = match[1].trim().replace(/^["']|["']$/g, "");
      assert.ok(
        target.startsWith("data:image/svg+xml") || target.startsWith("#"),
        `${file}: unexpected url(${target}) — only inline SVG icons are allowed`,
      );
    }
  }
});

test("every var(--os-*) reference without a fallback resolves to a declared token", () => {
  const index = read("index.css");
  const declared = new Set([...index.matchAll(/(--os-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const missing = new Set();
  for (const match of index.matchAll(/var\(\s*(--os-[a-z0-9-]+)\s*(,[^)]*)?\)/g)) {
    const [, name, fallback] = match;
    if (!fallback && !declared.has(name)) missing.add(name);
  }
  assert.deepEqual([...missing], []);
});

test("global resets are opt-in and never style bare HTML elements", () => {
  const reset = readSource("src/base/reset.css");
  assert.ok(reset.includes(".os-scope"), "reset scoped by class");
  assert.ok(
    !/(^|\n)\s*(html|body|\*|button|input|select|textarea)\b[^{]*\{/.test(reset),
    "no bare element selectors in reset",
  );
});

test("the historical themes document their reference and provenance in source", () => {
  const expectations = {
    "windows-3.1": ["Windows 3.1", "docs/design-references/windows-3.1.md"],
    "windows-95": ["Windows 95", "docs/design-references/windows-95.md"],
    "windows-98": ["Windows 98", "docs/design-references/windows-98.md"],
    "windows-2000": ["Windows 2000", "docs/design-references/windows-2000.md"],
    "windows-xp": ["Windows XP", "docs/design-references/windows-xp.md"],
    "windows-7": ["Windows 7", "docs/design-references/windows-7.md"],
    "macos-system-6": ["System 6", "docs/design-references/macos-system-6.md"],
    "macos-system-7": ["System 7", "docs/design-references/macos-system-7.md"],
    "macos-8": ["Mac OS 8", "docs/design-references/macos-8.md"],
    "macos-9": ["Mac OS 9", "docs/design-references/macos-9.md"],
    "macos-aqua": ["Mac OS X", "docs/design-references/macos-aqua.md"],
    "macos-leopard": ["Leopard", "docs/design-references/macos-leopard.md"],
    "macos-lion": ["Lion", "docs/design-references/macos-lion.md"],
    "macos-yosemite": ["Yosemite", "docs/design-references/macos-yosemite.md"],
    "macos-big-sur": ["Big Sur", "docs/design-references/macos-big-sur.md"],
  };
  for (const [theme, needles] of Object.entries(expectations)) {
    const tokens = readSource(`src/themes/${theme}/tokens.css`);
    for (const needle of needles)
      assert.ok(tokens.includes(needle), `${theme}: tokens comment mentions ${needle}`);
    const ref = join(root, "docs/design-references", `${theme}.md`);
    assert.ok(existsSync(ref), `${ref} exists`);
    assert.ok(statSync(ref).size > 600, `${ref} is substantive`);
  }
});

function readSource(rel) {
  return readFileSync(join(pkgDir, rel), "utf8");
}
