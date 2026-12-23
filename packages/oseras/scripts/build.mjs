#!/usr/bin/env node
/*
 * Oseras CSS build.
 *
 * The build is a deterministic concatenation step: source files are small,
 * ordered fragments. Each fragment is emitted inside its cascade layer so
 * that subpath imports (core, one theme, one enhancement) behave identically
 * to the combined `index.css`. lightningcss parses every fragment and every
 * output as a validation step.
 */

import { existsSync, mkdirSync, readFileSync, rmSync, watch, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "lightningcss";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SRC = join(ROOT, "src");
const DIST = join(ROOT, "dist");
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

const LAYERS = [
  "os.reset",
  "os.tokens",
  "os.base",
  "os.theme",
  "os.enhancements",
  "os.utilities",
  "os.overrides",
];
const LAYER_STATEMENT = `@layer ${LAYERS.join(", ")};`;

/** @param {string} file path relative to src */
const src = (file, layer) => ({ file, layer });

const THEMES = [
  {
    name: "modern-tactile",
    fragments: [
      src("themes/modern-tactile/tokens.css", "os.tokens"),
      src("themes/modern-tactile/components.css", "os.theme"),
    ],
  },
  {
    name: "windows-3.1",
    fragments: [
      src("themes/windows-3.1/tokens.css", "os.tokens"),
      src("themes/windows-3.1/components.css", "os.theme"),
    ],
  },
  {
    name: "windows-95",
    fragments: [
      src("themes/windows-95/tokens.css", "os.tokens"),
      src("themes/windows-95/components.css", "os.theme"),
    ],
  },
  {
    name: "windows-98",
    fragments: [
      src("themes/windows-98/tokens.css", "os.tokens"),
      src("themes/windows-98/components.css", "os.theme"),
    ],
  },
  {
    name: "windows-2000",
    fragments: [
      src("themes/windows-2000/tokens.css", "os.tokens"),
      src("themes/windows-2000/components.css", "os.theme"),
    ],
  },
  {
    name: "windows-xp",
    fragments: [
      src("themes/windows-xp/tokens.css", "os.tokens"),
      src("themes/windows-xp/components.css", "os.theme"),
    ],
  },
  {
    name: "windows-7",
    fragments: [
      src("themes/windows-7/tokens.css", "os.tokens"),
      src("themes/windows-7/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-system-6",
    fragments: [
      src("themes/macos-system-6/tokens.css", "os.tokens"),
      src("themes/macos-system-6/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-system-7",
    fragments: [
      src("themes/macos-system-7/tokens.css", "os.tokens"),
      src("themes/macos-system-7/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-8",
    fragments: [
      src("themes/macos-8/tokens.css", "os.tokens"),
      src("themes/macos-8/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-9",
    fragments: [
      src("themes/macos-9/tokens.css", "os.tokens"),
      src("themes/macos-9/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-aqua",
    fragments: [
      src("themes/macos-aqua/tokens.css", "os.tokens"),
      src("themes/macos-aqua/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-leopard",
    fragments: [
      src("themes/macos-leopard/tokens.css", "os.tokens"),
      src("themes/macos-leopard/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-lion",
    fragments: [
      src("themes/macos-lion/tokens.css", "os.tokens"),
      src("themes/macos-lion/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-yosemite",
    fragments: [
      src("themes/macos-yosemite/tokens.css", "os.tokens"),
      src("themes/macos-yosemite/components.css", "os.theme"),
    ],
  },
  {
    name: "macos-big-sur",
    fragments: [
      src("themes/macos-big-sur/tokens.css", "os.tokens"),
      src("themes/macos-big-sur/components.css", "os.theme"),
    ],
  },
];

const ENHANCEMENTS = [
  "hover",
  "focus",
  "transitions",
  "modern-spacing",
  "modern-colors",
  "modern-geometry",
  "modern-controls",
].map((name) => src(`enhancements/${name}.css`, "os.enhancements"));

const UTILITIES = [
  src("utilities/pinstripe.css", "os.utilities"),
  src("utilities/preview-states.css", "os.overrides"),
];

const CORE_FRAGMENTS = [
  src("base/reset.css", "os.reset"),
  src("base/base.css", "os.base"),
  src("primitives/surfaces.css", "os.base"),
  src("base/components.css", "os.base"),
  ...THEMES.find((theme) => theme.name === "modern-tactile").fragments,
];

const ALL_FRAGMENTS = [
  ...CORE_FRAGMENTS,
  ...THEMES.filter((t) => t.name !== "modern-tactile").flatMap((t) => t.fragments),
  ...ENHANCEMENTS,
  ...UTILITIES,
];

function banner(title) {
  return `/*! ${title} | Oseras CSS v${pkg.version} | MIT License */\n`;
}

function wrapLayer(css, layer, file) {
  return `/* ${file} */\n@layer ${layer} {\n${css.trim()}\n}\n`;
}

function validate(css, label) {
  try {
    transform({ filename: label, code: Buffer.from(css), minify: false });
  } catch (error) {
    throw new Error(`Invalid CSS in ${label}: ${error.message}`);
  }
}

function render(name, title, fragments) {
  const parts = [banner(title), LAYER_STATEMENT, ""];
  for (const { file, layer } of fragments) {
    const path = join(SRC, file);
    if (!existsSync(path)) throw new Error(`Missing source file: ${file}`);
    const css = readFileSync(path, "utf8");
    validate(css, `src/${file}`);
    parts.push(wrapLayer(css, layer, file));
  }
  const output = parts.join("\n");
  validate(output, name);
  return output;
}

function build() {
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(join(DIST, "themes"), { recursive: true });
  mkdirSync(join(DIST, "enhancements"), { recursive: true });
  mkdirSync(join(DIST, "utilities"), { recursive: true });
  mkdirSync(join(DIST, "optional"), { recursive: true });

  const files = new Map();
  files.set(
    "core.css",
    render("core.css", "Oseras CSS core (Modern Tactile is the default theme)", CORE_FRAGMENTS),
  );
  files.set(
    "index.css",
    render(
      "index.css",
      "Oseras CSS complete bundle (all themes, enhancements and utilities)",
      ALL_FRAGMENTS,
    ),
  );
  for (const theme of THEMES) {
    files.set(
      `themes/${theme.name}.css`,
      render(`themes/${theme.name}.css`, `Oseras CSS theme: ${theme.name}`, theme.fragments),
    );
  }
  for (const enhancement of ENHANCEMENTS) {
    const short = enhancement.file.split("/").pop().replace(".css", "");
    files.set(
      `enhancements/${short}.css`,
      render(`enhancements/${short}.css`, `Oseras CSS enhancement: ${short}`, [enhancement]),
    );
  }
  for (const utility of UTILITIES) {
    const short = utility.file.split("/").pop().replace(".css", "");
    files.set(
      `utilities/${short}.css`,
      render(`utilities/${short}.css`, `Oseras CSS utility: ${short}`, [utility]),
    );
  }

  for (const [file, content] of files) {
    const path = join(DIST, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }

  // Optional progressive-enhancement script (not loaded by any CSS).
  const optionalScriptPath = join(SRC, "optional", "fidelity.js");
  if (existsSync(optionalScriptPath)) {
    const optionalScript = readFileSync(optionalScriptPath, "utf8");
    files.set(
      "optional/fidelity.js",
      `/*! Oseras CSS optional fidelity script | MIT License */\n${optionalScript}`,
    );
    writeFileSync(join(DIST, "optional", "fidelity.js"), files.get("optional/fidelity.js"));
  }

  const list = [...files.keys()]
    .sort()
    .map((f) => `  - ${f}`)
    .join("\n");
  console.log(`Built @oseras/css v${pkg.version} -> packages/oseras/dist\n${list}`);
}

build();

if (process.argv.includes("--watch")) {
  console.log("Watching packages/oseras/src ...");
  let timer;
  watch(SRC, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
      } catch (error) {
        console.error(error.message);
      }
    }, 80);
  });
}
