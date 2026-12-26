/*
 * Oseras playground controller (vanilla TypeScript, no framework).
 *
 * State is mirrored into DOM data-attributes on the preview stage, into the
 * URL query string (for sharing), and into the generated CSS snippet.
 */

import { destroyFidelity, initFidelity, refreshFidelity } from "@oseras/css/optional/fidelity.js";

type Fidelity = "faithful" | "default" | "modernized" | "contemporary" | "custom";
type Depth = "subtle" | "balanced" | "pronounced";
type XpVariant = "blue" | "silver" | "olive" | "media-center";

interface TokenOverrides {
  surface: string | null;
  accent: string | null;
  edge: number | null;
  shadow: number | null;
  radius: number | null;
}

interface State {
  theme: string;
  fidelity: Fidelity;
  enhancements: string[];
  depth: Depth;
  variant: XpVariant;
  scripted: boolean;
  tokens: TokenOverrides;
}

const XP_VARIANTS: XpVariant[] = ["blue", "silver", "olive", "media-center"];
const XP_VARIANT_LABELS: Record<XpVariant, string> = {
  blue: "Luna Blue",
  silver: "Luna Silver",
  olive: "Luna Olive Green",
  "media-center": "Media Center · Energy Blue",
};
const XP_VARIANT_NOTES: Record<XpVariant, string> = {
  blue: "Luna Blue: warm beige chrome with blue title bars and blue glows.",
  silver: "Luna Silver: cool neutral gray chrome with slate-blue glows.",
  olive: "Luna Olive Green: cream/olive chrome with green-gold glows.",
  "media-center": "Media Center Edition (Energy Blue): pale blue chrome with teal-blue glows.",
};

const ENHANCEMENT_IDS = [
  "hover",
  "focus",
  "transitions",
  "modern-spacing",
  "modern-colors",
  "modern-geometry",
  "modern-controls",
] as const;

const CONTEMPORARY_BASE = [
  "hover",
  "focus",
  "transitions",
  "modern-spacing",
  "modern-colors",
  "modern-geometry",
] as const;

const CLASSIC_GEOMETRY_MODERNIZED = ["hover", "focus", "transitions", "modern-geometry"] as const;

const INSTANT_GEOMETRY_MODERNIZED = ["hover", "focus", "modern-geometry"] as const;
const STANDARD_MODERNIZED = ["hover", "focus", "transitions"] as const;

const THEME_PRESETS: Record<string, Record<"base" | "modernized" | "contemporary", string[]>> = {
  "modern-tactile": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "windows-3.1": {
    base: [],
    modernized: [...INSTANT_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE, "modern-controls"],
  },
  "windows-95": {
    base: [],
    modernized: [...CLASSIC_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "windows-98": {
    base: [],
    modernized: [...CLASSIC_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "windows-2000": {
    base: [],
    modernized: [...CLASSIC_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "windows-xp": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "windows-7": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-system-6": {
    base: [],
    modernized: [...INSTANT_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-system-7": {
    base: [],
    modernized: [...INSTANT_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-8": {
    base: [],
    modernized: [...INSTANT_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-9": {
    base: [],
    modernized: [...INSTANT_GEOMETRY_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-aqua": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-leopard": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-lion": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-yosemite": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
  "macos-big-sur": {
    base: [],
    modernized: [...STANDARD_MODERNIZED],
    contemporary: [...CONTEMPORARY_BASE],
  },
};

function normalizeFidelity(theme: string, fidelity: Fidelity): Fidelity {
  if (fidelity === "custom" || fidelity === "modernized" || fidelity === "contemporary") {
    return fidelity;
  }
  if (theme === "modern-tactile") return "default";
  return "faithful";
}

function presetEnhancements(theme: string, fidelity: string): string[] {
  const presets = THEME_PRESETS[theme] ?? THEME_PRESETS["modern-tactile"];
  if (fidelity === "modernized") return [...presets.modernized];
  if (fidelity === "contemporary") return [...presets.contemporary];
  return [...presets.base];
}

function isEnhancementSupported(theme: string, id: string): boolean {
  return id !== "modern-controls" || theme === "windows-3.1";
}

const PRESET_NOTES: Record<string, string> = {
  default:
    "Default: original Modern Tactile appearance; optional enhancements are off. This is not a historical recreation.",
  faithful:
    "Faithful: historical appearance and interaction conventions. Accessibility focus remains.",
  modernized:
    "Modernized: theme-specific slate — hover and amplified focus, plus transitions or geometry where appropriate.",
  contemporary: "Contemporary: every enhancement applicable to the current theme is enabled.",
  custom: "Custom: an explicit combination of independently enabled enhancements.",
};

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
const DEPTHS: Depth[] = ["subtle", "balanced", "pronounced"];
const DEFAULT_SURFACE = "#eef0f2";
const DEFAULT_ACCENT = "#2c67ad";
const INK = "#1b1f26";

const stage = document.getElementById("pg-stage") as HTMLElement;

const state: State = {
  theme: "modern-tactile",
  fidelity: "default",
  enhancements: [],
  depth: "balanced",
  variant: "blue",
  scripted: true,
  tokens: { surface: null, accent: null, edge: null, shadow: null, radius: null },
};

/* Color helpers ----------------------------------------------------------- */

function hexToRgb(hex: string): [number, number, number] {
  let value = hex.replace("#", "").trim();
  if (value.length === 3) {
    value = value
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const num = Number.parseInt(value, 16);
  if (Number.isNaN(num)) return [238, 240, 242];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mix(a: string, b: string, weightB: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  const w = Math.min(1, Math.max(0, weightB));
  const r = Math.round(ar + (br - ar) * w);
  const g = Math.round(ag + (bg - ag) * w);
  const bl = Math.round(ab + (bb - ab) * w);
  return `#${[r, g, bl].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

/* Token application ------------------------------------------------------- */

const TOKEN_PROPS = [
  "--os-color-surface",
  "--os-color-raised",
  "--os-color-recessed",
  "--os-color-accent",
  "--os-color-accent-strong",
  "--os-color-selection-bg",
  "--os-focus-ring-color",
  "--os-edge-mid",
  "--os-edge-dark",
  "--os-edge-strong",
  "--os-shadow-tint",
  "--os-inner-shadow-tint",
  "--os-highlight",
  "--os-radius",
  "--os-radius-small",
  "--os-radius-field",
  "--os-radius-control",
];

function clearTokenStyles() {
  for (const prop of TOKEN_PROPS) stage.style.removeProperty(prop);
}

function applyTokenStyles() {
  clearTokenStyles();
  if (state.theme !== "modern-tactile") return;

  const surface = state.tokens.surface;
  const accent = state.tokens.accent;
  const edge = state.tokens.edge;
  const shadow = state.tokens.shadow;
  const radius = state.tokens.radius;

  if (surface) {
    stage.style.setProperty("--os-color-surface", surface);
    stage.style.setProperty("--os-color-raised", mix(surface, "#ffffff", 0.55));
    stage.style.setProperty("--os-color-recessed", mix(surface, INK, 0.045));
  }

  if (accent) {
    stage.style.setProperty("--os-color-accent", accent);
    stage.style.setProperty("--os-color-accent-strong", mix(accent, INK, 0.24));
    stage.style.setProperty("--os-color-selection-bg", accent);
    stage.style.setProperty("--os-focus-ring-color", accent);
  }

  if (edge !== null) {
    const base = surface ?? DEFAULT_SURFACE;
    stage.style.setProperty("--os-edge-mid", mix(base, INK, 0.2 + 0.34 * (edge / 100)));
    stage.style.setProperty("--os-edge-dark", mix(base, INK, 0.4 + 0.38 * (edge / 100)));
    stage.style.setProperty("--os-edge-strong", mix(base, INK, 0.68 + 0.28 * (edge / 100)));
  }

  if (shadow !== null) {
    const alpha = shadow * 0.004;
    stage.style.setProperty("--os-shadow-tint", `rgb(18 25 38 / ${(alpha * 100).toFixed(1)}%)`);
    stage.style.setProperty(
      "--os-inner-shadow-tint",
      `rgb(18 25 38 / ${(alpha * 125).toFixed(1)}%)`,
    );
    stage.style.setProperty(
      "--os-highlight",
      `rgb(255 255 255 / ${Math.min(100, Math.round(55 + shadow * 0.9))}%)`,
    );
  }

  if (radius !== null) {
    stage.style.setProperty("--os-radius", `${radius}px`);
    stage.style.setProperty("--os-radius-small", `${Math.max(0, radius - 2)}px`);
    stage.style.setProperty("--os-radius-field", `${radius}px`);
    stage.style.setProperty("--os-radius-control", `${radius}px`);
  }
}

/* Optional JavaScript fidelity ------------------------------------------- */

let fidelityActive = false;

function syncFidelityScript() {
  if (state.scripted) {
    if (!fidelityActive) {
      initFidelity();
      fidelityActive = true;
    } else {
      refreshFidelity();
    }
  } else if (fidelityActive) {
    destroyFidelity();
    fidelityActive = false;
  }
}

/* Stage application -------------------------------------------------------- */

function applyStage() {
  stage.dataset.osTheme = state.theme;
  stage.dataset.osDepth = state.depth;

  if (state.theme === "windows-xp") {
    stage.dataset.osVariant = state.variant;
  } else {
    delete stage.dataset.osVariant;
  }

  if (state.fidelity === "custom" || state.fidelity === "default") {
    delete stage.dataset.osFidelity;
    if (state.enhancements.length > 0) {
      stage.dataset.osEnhancements = state.enhancements.join(" ");
    } else {
      delete stage.dataset.osEnhancements;
    }
  } else {
    stage.dataset.osFidelity = state.fidelity;
    delete stage.dataset.osEnhancements;
  }

  applyTokenStyles();
  syncFidelityScript();
  syncUI();
  updateGeneratedCss();
  updateComputedTokens();
  syncUrl();
}

function syncUI() {
  document.querySelectorAll<HTMLButtonElement>("[data-theme-id]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.themeId === state.theme));
    if (btn.dataset.themeId === state.theme) {
      setText("pg-theme-title", btn.dataset.themeLabel ?? "");
      setText("pg-theme-desc", btn.dataset.themeDesc ?? "");
      setText("pg-theme-ref", btn.dataset.themeRef ?? "");
    }
  });

  document.querySelectorAll<HTMLButtonElement>("[data-fidelity]").forEach((btn) => {
    const preset = btn.dataset.fidelity ?? "";
    const isBaseForTheme = preset === (state.theme === "modern-tactile" ? "default" : "faithful");
    if (preset === "faithful" || preset === "default") {
      btn.hidden = !isBaseForTheme;
    }
    btn.setAttribute("aria-pressed", String(preset === state.fidelity));
  });
  setText("pg-fidelity-note", PRESET_NOTES[state.fidelity]);

  document.querySelectorAll<HTMLInputElement>("[data-enhancement]").forEach((input) => {
    const id = input.dataset.enhancement ?? "";
    const supported = isEnhancementSupported(state.theme, id);
    input.disabled = !supported;
    input.checked = supported && state.enhancements.includes(id);
    input.closest(".pg-check")?.classList.toggle("is-unsupported", !supported);
  });

  const scriptedInput = document.getElementById("pg-scripted") as HTMLInputElement | null;
  if (scriptedInput) scriptedInput.checked = state.scripted;

  document.getElementById("pg-scripted")?.addEventListener("change", (event) => {
    state.scripted = (event.currentTarget as HTMLInputElement).checked;
    applyStage();
  });

  document.querySelectorAll<HTMLButtonElement>("[data-depth]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.depth === state.depth));
  });

  document.querySelectorAll<HTMLButtonElement>("[data-variant]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.variant === state.variant));
  });
  setText("pg-variant-note", XP_VARIANT_NOTES[state.variant]);

  setText("pg-badge-theme", state.theme);
  setText("pg-badge-variant", XP_VARIANT_LABELS[state.variant]);
  setText(
    "pg-badge-fidelity",
    state.fidelity === "custom" ? `custom: ${state.enhancements.length} enh.` : state.fidelity,
  );
  setText("pg-badge-depth", `depth: ${state.depth}`);

  document.querySelectorAll<HTMLElement>("[data-pg-only]").forEach((el) => {
    el.hidden = el.dataset.pgOnly !== state.theme;
  });

  // Reflect token control values (only Modern Tactile tokens are editable).
  const surfaceInput = document.getElementById("pg-surface") as HTMLInputElement;
  const accentInput = document.getElementById("pg-accent") as HTMLInputElement;
  surfaceInput.value = state.tokens.surface ?? DEFAULT_SURFACE;
  accentInput.value = state.tokens.accent ?? DEFAULT_ACCENT;

  const controls: [string, number | null, number, (v: number) => string][] = [
    ["pg-edge", state.tokens.edge, 50, (v) => String(v)],
    ["pg-shadow", state.tokens.shadow, 35, (v) => String(v)],
    ["pg-radius", state.tokens.radius, 5, (v) => `${v}px`],
  ];
  for (const [id, value, fallback, format] of controls) {
    const input = document.getElementById(id) as HTMLInputElement;
    input.value = String(value ?? fallback);
    const out = document.querySelector<HTMLOutputElement>(`output[for="${id}"]`);
    if (out) out.textContent = format(Number(input.value));
  }
}

function setText(id: string, text: string) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/* Generated CSS ------------------------------------------------------------ */

function buildTokenCss(): string {
  const lines: string[] = [];
  lines.push("/* Oseras CSS — paste into your stylesheet */");
  const fidelityPart =
    state.fidelity === "custom"
      ? state.enhancements.length
        ? ` data-os-enhancements="${state.enhancements.join(" ")}"`
        : ""
      : state.fidelity === "default"
        ? ""
        : ` data-os-fidelity="${state.fidelity}"`;
  lines.push(
    `/* <html data-os-theme="${state.theme}"` +
      (state.theme === "windows-xp" ? ` data-os-variant="${state.variant}"` : "") +
      ` data-os-depth="${state.depth}"` +
      fidelityPart +
      "> */",
  );
  lines.push("");
  lines.push(":root {");

  if (state.theme === "modern-tactile") {
    const s = state.tokens;
    if (s.surface) {
      lines.push(`  --os-color-surface: ${s.surface};`);
      lines.push(`  --os-color-raised: ${mix(s.surface, "#ffffff", 0.55)};`);
      lines.push(`  --os-color-recessed: ${mix(s.surface, INK, 0.045)};`);
    }
    if (s.accent) {
      lines.push(`  --os-color-accent: ${s.accent};`);
      lines.push(`  --os-color-accent-strong: ${mix(s.accent, INK, 0.24)};`);
      lines.push(`  --os-focus-ring-color: ${s.accent};`);
    }
    if (s.edge !== null) {
      const base = s.surface ?? DEFAULT_SURFACE;
      lines.push(`  --os-edge-mid: ${mix(base, INK, 0.2 + 0.34 * (s.edge / 100))};`);
      lines.push(`  --os-edge-dark: ${mix(base, INK, 0.4 + 0.38 * (s.edge / 100))};`);
    }
    if (s.shadow !== null) {
      const alpha = s.shadow * 0.004;
      lines.push(`  --os-shadow-tint: rgb(18 25 38 / ${(alpha * 100).toFixed(1)}%);`);
      lines.push(`  --os-inner-shadow-tint: rgb(18 25 38 / ${(alpha * 125).toFixed(1)}%);`);
    }
    if (s.radius !== null) {
      lines.push(`  --os-radius: ${s.radius}px;`);
      lines.push(`  --os-radius-control: ${s.radius}px;`);
      lines.push(`  --os-radius-field: ${s.radius}px;`);
    }
    if (!s.surface && !s.accent && s.edge === null && s.shadow === null && s.radius === null) {
      lines.push("  /* No token overrides — defaults from themes/modern-tactile.css */");
    }
  } else {
    lines.push(`  /* Token tuning in the sidebar applies to Modern Tactile. */`);
    lines.push(`  /* Override this theme by redefining its documented --os-* tokens here. */`);
  }

  lines.push("}");
  return lines.join("\n");
}

function updateGeneratedCss() {
  const el = document.getElementById("pg-token-css");
  if (el) el.textContent = buildTokenCss();
}

/* Computed tokens list ----------------------------------------------------- */

const COMPUTED_TOKENS = [
  "--os-color-surface",
  "--os-color-raised",
  "--os-color-recessed",
  "--os-color-field",
  "--os-color-text",
  "--os-color-text-muted",
  "--os-color-accent",
  "--os-color-accent-text",
  "--os-edge-mid",
  "--os-edge-dark",
  "--os-shadow-tint",
  "--os-inner-shadow-tint",
  "--os-highlight",
  "--os-radius-control",
  "--os-radius-field",
  "--os-focus-ring-color",
  "--os-focus-ring-width",
  "--os-control-height",
  "--os-font-family",
  "--os-font-size",
];

function updateComputedTokens() {
  const list = document.getElementById("pg-computed-tokens");
  if (!list) return;
  const style = getComputedStyle(stage);
  const fragment = document.createDocumentFragment();
  for (const token of COMPUTED_TOKENS) {
    const value = style.getPropertyValue(token).trim();
    if (!value) continue;

    const dt = document.createElement("dt");
    dt.textContent = token;
    const dd = document.createElement("dd");
    const isColor =
      value.startsWith("#") ||
      value.startsWith("rgb") ||
      value.startsWith("hsl") ||
      value.startsWith("oklch");
    if (isColor) {
      const swatch = document.createElement("span");
      swatch.className = "pg-swatch";
      swatch.style.background = value;
      swatch.setAttribute("aria-hidden", "true");
      dd.append(swatch);
    }
    const code = document.createElement("code");
    code.textContent = value;
    dd.append(code);
    fragment.append(dt, dd);
  }
  list.replaceChildren(fragment);
}

/* URL sharing -------------------------------------------------------------- */

function syncUrl() {
  const params = new URLSearchParams();
  if (state.theme !== "modern-tactile") params.set("theme", state.theme);
  if (state.fidelity !== "faithful" && state.fidelity !== "default") {
    params.set("fidelity", state.fidelity);
  }
  if (state.fidelity === "custom" && state.enhancements.length > 0) {
    params.set("enh", state.enhancements.join(","));
  }
  if (state.depth !== "balanced") params.set("depth", state.depth);
  if (!state.scripted) params.set("scripted", "0");
  if (state.theme === "windows-xp" && state.variant !== "blue") {
    params.set("variant", state.variant);
  }
  if (state.tokens.surface) params.set("surface", state.tokens.surface);
  if (state.tokens.accent) params.set("accent", state.tokens.accent);
  if (state.tokens.edge !== null) params.set("edge", String(state.tokens.edge));
  if (state.tokens.shadow !== null) params.set("shadow", String(state.tokens.shadow));
  if (state.tokens.radius !== null) params.set("radius", String(state.tokens.radius));

  const query = params.toString();
  const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
  window.history.replaceState(null, "", url);
}

function parseUrl() {
  const params = new URLSearchParams(window.location.search);
  const theme = params.get("theme");
  if (theme && THEMES.includes(theme)) state.theme = theme;
  state.fidelity = normalizeFidelity(state.theme, state.fidelity);

  const depth = params.get("depth");
  if (depth && DEPTHS.includes(depth as Depth)) state.depth = depth as Depth;

  const variant = params.get("variant");
  if (variant && XP_VARIANTS.includes(variant as XpVariant)) {
    state.variant = variant as XpVariant;
  }

  if (params.get("scripted") === "0") state.scripted = false;

  const fidelity = params.get("fidelity");
  const enh = params.get("enh");
  const knownEnh: readonly string[] = ENHANCEMENT_IDS;

  if (fidelity && ["faithful", "default", "modernized", "contemporary"].includes(fidelity)) {
    state.fidelity = normalizeFidelity(state.theme, fidelity as Fidelity);
    state.enhancements = presetEnhancements(state.theme, state.fidelity);
  } else if (fidelity === "custom" || enh !== null) {
    state.fidelity = "custom";
    const list = (enh ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(
        (s) => s && s !== "none" && knownEnh.includes(s) && isEnhancementSupported(state.theme, s),
      );
    state.enhancements = [...new Set(list)];
  }

  const colorParam = (name: string): string | null => {
    const v = params.get(name);
    return v && /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : null;
  };
  const numberParam = (name: string, min: number, max: number): number | null => {
    const raw = params.get(name);
    if (raw === null || raw.trim() === "") return null;
    const n = Number(raw);
    if (!Number.isFinite(n)) return null;
    return Math.min(max, Math.max(min, Math.round(n)));
  };

  state.tokens.surface = colorParam("surface");
  state.tokens.accent = colorParam("accent");
  state.tokens.edge = numberParam("edge", 0, 100);
  state.tokens.shadow = numberParam("shadow", 0, 100);
  state.tokens.radius = numberParam("radius", 0, 12);
}

/* Event wiring ------------------------------------------------------------- */

function setFidelity(fidelity: Fidelity) {
  state.fidelity = normalizeFidelity(state.theme, fidelity);
  if (state.fidelity !== "custom") {
    state.enhancements = presetEnhancements(state.theme, state.fidelity);
  }
  applyStage();
}

document.querySelectorAll<HTMLButtonElement>("[data-theme-id]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.theme = btn.dataset.themeId ?? "modern-tactile";
    if (state.fidelity !== "custom") {
      state.fidelity = normalizeFidelity(state.theme, state.fidelity);
      state.enhancements = presetEnhancements(state.theme, state.fidelity);
    } else {
      state.enhancements = state.enhancements.filter((id) =>
        isEnhancementSupported(state.theme, id),
      );
    }
    applyStage();
  });
});

document.querySelectorAll<HTMLButtonElement>("[data-fidelity]").forEach((btn) => {
  btn.addEventListener("click", () => setFidelity((btn.dataset.fidelity ?? "default") as Fidelity));
});

document.querySelectorAll<HTMLInputElement>("[data-enhancement]").forEach((input) => {
  input.addEventListener("change", () => {
    const checked = Array.from(
      document.querySelectorAll<HTMLInputElement>("[data-enhancement]:checked"),
    )
      .map((el) => el.dataset.enhancement ?? "")
      .filter((id) => isEnhancementSupported(state.theme, id));
    state.fidelity = "custom";
    state.enhancements = checked;
    applyStage();
  });
});

document.querySelectorAll<HTMLButtonElement>("[data-depth]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.depth = (btn.dataset.depth ?? "balanced") as Depth;
    applyStage();
  });
});

document.querySelectorAll<HTMLButtonElement>("[data-variant]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.variant as XpVariant | undefined;
    if (value && XP_VARIANTS.includes(value)) {
      state.variant = value;
      applyStage();
    }
  });
});

/* Token controls: any manual change moves to "custom" only for tokens, not enhancements. */

const surfaceInput = document.getElementById("pg-surface") as HTMLInputElement;
surfaceInput.addEventListener("input", () => {
  state.tokens.surface = surfaceInput.value;
  applyStage();
});

const accentInput = document.getElementById("pg-accent") as HTMLInputElement;
accentInput.addEventListener("input", () => {
  state.tokens.accent = accentInput.value;
  applyStage();
});

function bindRange(id: string, key: "edge" | "shadow" | "radius", format: (v: number) => string) {
  const input = document.getElementById(id) as HTMLInputElement;
  const out = document.querySelector<HTMLOutputElement>(`output[for="${id}"]`);
  input.addEventListener("input", () => {
    const value = Number(input.value);
    state.tokens[key] = Number.isFinite(value) ? value : null;
    if (out) out.textContent = format(value);
    applyStage();
  });
}

bindRange("pg-edge", "edge", (v) => String(v));
bindRange("pg-shadow", "shadow", (v) => String(v));
bindRange("pg-radius", "radius", (v) => `${v}px`);

function resetTokens() {
  state.tokens = { surface: null, accent: null, edge: null, shadow: null, radius: null };
  applyStage();
}

document.getElementById("pg-reset-tokens")?.addEventListener("click", resetTokens);

document.getElementById("pg-reset-config")?.addEventListener("click", () => {
  state.theme = "modern-tactile";
  state.fidelity = "default";
  state.enhancements = presetEnhancements(state.theme, "default");
  state.depth = "balanced";
  state.variant = "blue";
  state.scripted = true;
  resetTokens();
  showToast("Configuration reset");
});

/* Clipboard ---------------------------------------------------------------- */

let toastTimer: number | undefined;

function showToast(message: string) {
  const toast = document.getElementById("pg-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

async function copyText(text: string, okMessage: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error("Clipboard API unavailable");
    }
    showToast(okMessage);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    showToast(ok ? okMessage : "Copy failed — select the text manually");
  }
}

document.addEventListener("click", (event) => {
  const origin = event.target as HTMLElement;

  const opener = origin.closest<HTMLElement>("[data-os-dialog-open]");
  if (opener) {
    const dialog = document.getElementById(opener.dataset.osDialogOpen ?? "");
    if (dialog instanceof HTMLDialogElement && !dialog.open) {
      dialog.showModal();
    }
    return;
  }

  const closer = origin.closest<HTMLElement>("[data-os-dialog-close]");
  if (closer) {
    const dialog = closer.closest("dialog");
    if (dialog instanceof HTMLDialogElement) {
      // The optional fidelity script owns system-menu single/double-click behavior.
      if (closer.classList.contains("os-dialog__close") && closer.dataset.osSystemMenu === "true") {
        return;
      }
      dialog.close();
    }
    return;
  }

  // Clicking the backdrop (anywhere outside the dialog box) closes the modal.
  if (origin instanceof HTMLDialogElement && origin.open) {
    const rect = origin.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (outside) origin.close();
  }
});

document.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-copy-code]");
  if (!target) return;
  const code = target.closest(".pg-code")?.querySelector("code")?.textContent ?? "";
  void copyText(code, "Markup copied");
});

document.getElementById("pg-copy-css")?.addEventListener("click", () => {
  const css = buildTokenCss();
  void copyText(css, "CSS copied");
});

document.getElementById("pg-share")?.addEventListener("click", () => {
  void copyText(window.location.href, "Configuration link copied");
});

/* Header measurement ------------------------------------------------------- */

function measureHeaderHeight() {
  const header = document.querySelector<HTMLElement>(".pg-header");
  if (!header) return;
  const height = Math.ceil(header.getBoundingClientRect().height);
  document.documentElement.style.setProperty("--pg-header-h", `${height}px`);
}

let headerObserver: ResizeObserver | null = null;

function observeHeaderHeight() {
  measureHeaderHeight();
  const header = document.querySelector<HTMLElement>(".pg-header");
  if (!header) return;
  if ("ResizeObserver" in window) {
    headerObserver = new ResizeObserver(measureHeaderHeight);
    headerObserver.observe(header);
  } else {
    window.addEventListener("resize", measureHeaderHeight);
  }
}

/* Boot ---------------------------------------------------------------------- */

document.querySelectorAll<HTMLInputElement>("[data-indeterminate]").forEach((el) => {
  el.indeterminate = true;
});

observeHeaderHeight();
parseUrl();
applyStage();
