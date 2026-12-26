# AGENTS.md — Oseras operational guide

This file is for AI coding agents and contributors who need to change the repository safely.
Read it before editing. It does not repeat the user-facing introduction in `README.md`.

## 1. Repository map

```text
packages/oseras/                 @oseras/css — the only publishable package
  src/
    base/
      reset.css                  opt-in (.os-scope) box-sizing + base typography
      base.css                   shared low-level conventions (selection, boxing)
      components.css             structural/accessibility scaffolding for all components
    primitives/
      surfaces.css               .os-raised/.os-recessed/.os-well/.os-elevated/.os-divider
    themes/
      modern-tactile/{tokens,components}.css   default visual identity
      windows-3.1/{tokens,components}.css
      windows-95/{tokens,components}.css
      windows-98/{tokens,components}.css
      windows-2000/{tokens,components}.css      Windows 2000 / Me shared late-classic theme
      windows-xp/{tokens,components}.css
      windows-7/{tokens,components}.css
      macos-system-6/{tokens,components}.css
      macos-system-7/{tokens,components}.css
      macos-8/{tokens,components}.css
      macos-9/{tokens,components}.css
      macos-aqua/{tokens,components}.css
      macos-leopard/{tokens,components}.css
      macos-lion/{tokens,components}.css
      macos-yosemite/{tokens,components}.css
      macos-big-sur/{tokens,components}.css
    enhancements/
      hover.css focus.css transitions.css modern-spacing.css modern-colors.css modern-geometry.css
      modern-controls.css
    utilities/
      pinstripe.css preview-states.css
    optional/
      fidelity.js                optional dependency-free progressive JS helpers
  scripts/build.mjs              fragment concatenation -> dist/ + lightningcss validation + optional JS copy
  dist/                          generated; never edit by hand
apps/playground/                 @oseras/playground — Astro static documentation/preview site
  astro.config.mjs               static output; honours BASE_PATH for subpath hosting (GH Pages)
  src/
    layouts/Base.astro           imports "@oseras/css" (full bundle) + playground.css
    pages/index.astro            the playground UI and all component examples
    pages/fixture.astro          stable visual-regression fixture (theme via query string)
    scripts/playground.ts        vanilla TS controller: config, tokens, URL, copy helpers
    styles/playground.css        chrome styles using pg-* classes and --pg-* variables
.github/workflows/deploy-pages.yml  builds + deploys apps/playground/dist to GitHub Pages
tests/
  playwright.config.ts           projects: visual, accessibility
  integration/*.test.mjs         Node test runner; package/CSS architecture invariants
  accessibility/*.spec.ts        axe-core + keyboard/a11y behavior
  visual/*.spec.ts               per-theme screenshots of /fixture/
docs/
  architecture/                  css-architecture.md, enhancements.md, browser-support.md
  design-references/             modern-tactile.md, windows-3.1.md, windows-95.md, windows-98.md,
                                 windows-2000.md, windows-xp.md, windows-7.md,
                                 macos-system-6.md, macos-system-7.md, macos-8.md, macos-9.md,
                                 macos-aqua.md, macos-leopard.md, macos-lion.md,
                                 macos-yosemite.md, macos-big-sur.md
  fonts.md                       user-facing font stacks, vendor links and substitutes
  optional-javascript.md         optional fidelity script benefits, API and playground toggle
  contributing/extending.md      procedures for components/themes/enhancements
```

## 2. Commands

Run from the repository root. pnpm is required (pinned to `pnpm@10.34.10` via `packageManager`).

```bash
pnpm install
pnpm build            # builds @oseras/css then the static playground
pnpm build:css        # library only
pnpm dev              # builds CSS, runs Astro dev server (apps/playground)
pnpm preview          # serves apps/playground/dist
pnpm lint:css         # stylelint on library src + playground styles
pnpm format           # prettier --write .
pnpm format:check
pnpm test:unit        # node --test tests/integration/*.test.mjs  (no build; run pnpm build:css first if dist is stale)
pnpm test:a11y        # builds, runs Playwright project "accessibility" (starts preview server)
pnpm test:visual      # builds, runs Playwright project "visual"
pnpm test:e2e         # builds, runs both Playwright projects
pnpm test             # unit + e2e
```

Playwright config: `tests/playwright.config.ts`. It starts `pnpm --filter @oseras/playground
preview --port 4321` automatically and reuses an existing server locally. If no browser is
installed: `pnpm exec playwright install chromium`.

Updating visual snapshots intentionally:

```bash
pnpm build
pnpm exec playwright test -c tests/playwright.config.ts --project=visual --update-snapshots
```

Snapshots live in `tests/visual/__screenshots__/`. Review changed PNGs before committing.
First visual run creates baselines (tests fail until baselines exist or `--update-snapshots` is
used).

## 3. Hard architectural constraints

1. **CSS-first.** `@oseras/css` has no `dependencies`, no `peerDependencies`, no `main`/`module`
   JS entry, and no _required_ runtime JavaScript. Components must work as native HTML + CSS.
   The only JS shipped is the optional, dependency-free progressive-enhancement module
   `src/optional/fidelity.js` (copied to `dist/optional/fidelity.js` and exported under
   `./optional/*`); it must never be required for appearance, layout, semantics or basic
   interaction, and must not replace native controls.
2. **No build pipeline complexity.** The build is deterministic concatenation + validation in
   `packages/oseras/scripts/build.mjs`. Do not add PostCSS/Sass/LightningCSS transforms to the
   output; lightningcss is used only to parse/validate.
3. **Source files are unwrapped; dist files are wrapped per layer.** Never write `@layer { }`
   blocks inside `packages/oseras/src/**`. The build script wraps each fragment in its declared
   layer. If you add a source fragment, register it in the manifest in `scripts/build.mjs`
   (`CORE_FRAGMENTS`, `THEMES`, `ENHANCEMENTS`, `UTILITIES`, `ALL_FRAGMENTS`).
4. **Cascade layer order is fixed:**
   `os.reset, os.tokens, os.base, os.theme, os.enhancements, os.utilities, os.overrides`.
   Every dist file begins with that `@layer` statement.
5. **Modern Tactile is the default skin.** Core contains Modern Tactile token + component rules
   on bare `.os-*` classes. Historical themes scope every rule under
   `[data-os-theme="<id>"]` (tokens may use `:root[data-os-theme=...], [data-os-theme=...]`).
   Because theme rules have higher specificity and come later in `os.theme`, they override
   Modern Tactile without `!important`.
6. **Themes are independent implementations, not token recolors.** Do not force a historical
   theme to use Modern Tactile's visual logic. A theme may set `--os-border-width: 0` and draw
   bevels with `box-shadow`, use fixed pixel heights, override fonts, use component-specific
   gradients, etc. Only names/token interfaces need to stay consistent.
7. **Enhancements only live in `os.enhancements`.** Each enhancement module is opt-in through
   selectors combining `[data-os-enhancements~="<name>"]` and theme-scoped preset attributes
   (`[data-os-fidelity="modernized"]` / `[data-os-fidelity="contemporary"]`). Preset slates
   are theme-specific: see `THEME_PRESETS` in `apps/playground/src/scripts/playground.ts` and
   the matching selectors in `src/enhancements/*.css`. Enhancements must not restyle resting
   appearance, must not require each other, and must not change markup. Presets are defined by
   CSS selectors, not by JavaScript.
8. **Accessibility baseline is not an enhancement.** Keyboard operation, semantic native
   controls, visible focus in every theme, `prefers-reduced-motion: reduce` collapse and
   `forced-colors: active` handling belong in `os.base` and/or themes. Never move them into an
   optional module, never add `outline: none` without an equivalent replacement, never make
   the baseline focus style depend on a preset.
9. **No rasterized/exported UI assets.** Never reference png/jpg/gif/webp/ico or remote URLs in
   CSS. `url()` is only allowed for inline `data:image/svg+xml` icons (check marks, arrows,
   search glyph) or local `#` refs. Structural depth must be CSS (borders, box-shadow,
   gradients, pseudo-elements). No generated images, no background art simulating bevels.
   This is enforced by `tests/integration/package.test.mjs`.
10. **Global leakage is forbidden.** Never style bare HTML elements globally. The reset is
    opt-in via `.os-scope`. Only `.os-*` classes (and `.os-scope` descendants) may be styled.
    The playground chrome uses `.pg-*` classes / `--pg-*` tokens and must not depend on the
    previewed theme.
11. **Do not conflate fidelity and modernization.** Historical themes default to faithful
    (no hover, transitions, modern spacing/colors/geometry). Any optional enhancement must be
    gated by the enhancement selectors. When historical appearance conflicts with minimum
    accessibility (e.g. invisible focus on Windows 95 inputs), keep accessibility and document
    the visual compromise in the theme's design reference.

## 4. Naming and token conventions

- Component classes: `os-` prefix, BEM-like with single-dash elements and `--` modifiers:
  `.os-button`, `.os-button--primary`, `.os-button__icon`, `.os-choice__text`.
- State/utility hooks: `.os-is-active`, `.os-is-hover`, `.os-is-focus`. Use `:is()`/`:where()`
  rather than adding new state class names.
- Private/theme-local variables: `--win-*`, `--win7-*`, `--win31-*`, `--win98-*`, `--win2k-*`, `--xp-*`, `--mac-*`,
  `--aqua-*`, `--leopard-*`, `--lion-*`, `--yos-*`, `--bigsur-*`. Shared design tokens:
  `--os-*`, defined in a theme's `tokens.css` (never in `components.css`).
- Token groups in every theme: typography (`--os-font-*`), surfaces (`--os-color-canvas`,
  `-surface`, `-raised`, `-raised-hover`, `-recessed`, `-field`, `-field-hover`,
  `-field-readonly`, `-field-disabled`), text (`--os-color-text*`, `-placeholder`), accent and
  status (`-accent*`, `-danger*`, `-selection-bg/-text`), edges (`--os-edge-*`,
  `--os-border-width`), dimensionality (`--os-shadow-*`, `--os-highlight`), radii
  (`--os-radius*`), control metrics (`--os-control-*`), focus (`--os-focus-ring-*`),
  enhancement hooks (`--os-hover-filter`, `--os-transition-duration`).
- Any `var(--os-*)` reference without a fallback must be declared in `index.css`; a test
  enforces this. Prefer fallbacks for hook tokens that only enhancements use.
- **Unit policy:** Modern Tactile tokens/components and playground chrome use `rem` for
  spacing/control sizing and `clamp()` with `rem` bounds; historical themes keep period `px`
  values where pixel fidelity matters. Playground layout tracks use `minmax()`/`clamp()` and
  stage internals use container queries; sticky offsets derive from the measured
  `--pg-header-h` variable. Borders/bevels keep integer `px` widths (normally `1px`); avoid
  fractional, `rem`, or keyword (`thin`) borders. The fixture's fixed regression board and
  theme-preview swatches intentionally stay in `px`.
- Stylelint enforces class pattern `^(os|pg|is)-...` and custom property pattern
  `^(os|win|win7|win31|win98|win2k|mac|macos|aqua|xp|leopard|lion|yos|bigsur|pg)-...` (note: theme-local vars like
  `--win-face`, `--xp-hover-glow`, `--leopard-ink`, `--lion-blue-face`, `--mac-*`, `--aqua-*`, `--pg-*`
  are in CSS but stylelint's
  `custom-property-pattern` checks declarations;
  if stylelint flags a new variable prefix, adjust the config deliberately rather than
  disabling the rule silently). Run `pnpm lint:css` after CSS edits.

## 5. Procedures

### Add a component

1. Add structural/accessibility scaffolding (layout, disabled/readonly/invalid hooks, native
   control normalization) to `src/base/components.css` if it is theme-independent.
2. Add Modern Tactile visuals to `src/themes/modern-tactile/components.css` (use tokens; add new
   tokens to its `tokens.css` and to every other theme's `tokens.css` with appropriate values).
3. Add independent rules to each historical theme's `components.css`, scoped with that theme's
   attribute. Do not assume Modern Tactile's rules should merely be recolored.
4. Add enhancement behavior only to the relevant file(s) in `src/enhancements/`, gated by the
   enhancement selectors and `:focus-visible`/hover etc. Add `.os-is-hover`/`.os-is-focus`/active
   preview support where the state cannot be triggered statically.
5. Add `forced-colors` handling in base or the theme if custom-painted controls lose meaning.
6. Add an example + markup snippet to `apps/playground/src/pages/index.astro` (use unique `id`s
   for every demo control, labels, help/error text) and to the fixture
   `apps/playground/src/pages/fixture.astro` if it belongs in visual regression coverage.
7. Run `pnpm build`, update visual snapshots after review, and run `pnpm lint:css`,
   `pnpm format`, `pnpm test`.

### Add a theme variant (e.g. Windows XP color scheme)

1. Add token override blocks in the theme's `tokens.css` keyed by
   `[data-os-theme="<id>"][data-os-variant="<name>"]` (plus `:root[...]` and ancestor form
   `[data-os-variant="<name>"] [data-os-theme="<id>"]`). Override shared tokens and private
   theme variables that the component sheet already reads.
2. Keep component rules variant-agnostic; if a component needs a new variant-sensitive color,
   introduce a private variable with a default in the base token block.
3. Add the variant to the playground control (`[data-variant]` buttons, `XP_VARIANTS`,
   labels/notes, URL `variant` param), fixture query handling, Playwright visual/a11y lists,
   README and the theme design reference.
4. Never create separate theme ids for palette variants of the same visual style; variants belong
   under `data-os-variant`.

### Add a theme

1. Create `src/themes/<id>/tokens.css` and `components.css`. Header comment must state the exact
   historical version/era reference and the `docs/design-references/<id>.md` path.
2. Define the full token contract in `tokens.css`, scoped to
   `:root[data-os-theme="<id>"], [data-os-theme="<id>"]`.
3. Implement every existing component in `components.css`, scoped under `[data-os-theme="<id>"]`.
   Preserve historical quirks that matter; explicitly document deliberate deviations for
   accessibility or native-control limitations.
4. Register the theme in the build manifest (`packages/oseras/scripts/build.mjs`, `THEMES`), add
   its `docs/design-references/<id>.md`, add it to `tests/integration/package.test.mjs`
   (`THEMES`, reference checks), add it to Playwright test lists and to the playground theme
   list in `apps/playground/src/pages/index.astro`.
5. Check that `tests/integration/package.test.mjs` confirms isolation from other themes.
6. Do not feel obligated to implement a theme until the existing three are right. Document new
   themes as future work instead of shipping half-accurate skins.

### Add an enhancement module

1. Create `src/enhancements/<name>.css`. Root selectors must match:
   `:is([data-os-enhancements~="<name>"], [data-os-fidelity="modernized"], [data-os-fidelity="contemporary"])`
   as appropriate for its preset membership.
2. Register the file in `build.mjs` `ENHANCEMENTS`; add the token to the playground checkbox
   list (`enhancements` array), mirror preset membership in
   `apps/playground/src/scripts/playground.ts` (`ENHANCEMENT_IDS`, `THEME_PRESETS`,
   `isEnhancementSupported`, `PRESET_NOTES` if behavior changes), README table and AGENTS.
3. Keep it compatible with all themes; if a theme needs adjustment, add a scoped rule inside
   the enhancement file (still in `os.enhancements`) rather than editing the theme's resting
   rules. Never move essential accessibility into it.
4. Add/extend tests if the enhancement affects state previews, motion, or contrast.

## 6. Playground conventions

- The preview stage is `#pg-stage` inside `index.astro`; it carries `data-os-theme`,
  `data-os-fidelity`/`data-os-enhancements`, `data-os-depth` and (for Windows XP)
  `data-os-variant`. Do not put theme attributes on the playground chrome; chrome stays Modern
  Tactile.
- Presets are resolved per theme through `THEME_PRESETS` in `playground.ts`; the CSS selectors
  in `src/enhancements/*.css` must agree with that table (e.g. early Mac `modernized` includes
  `modern-geometry` but not `transitions`; `modern-controls` is Windows 3.1 only). When
  switching themes with a preset active, recompute the theme's slate; in custom mode drop
  unsupported modules.
- State lives in vanilla TypeScript (`src/scripts/playground.ts`). URL parameters:
  `theme`, `fidelity` (`default|faithful|modernized|contemporary|custom`), `enh` (comma list, only with
  custom), `depth`, `variant` (Windows XP: `blue|silver|olive|media-center`), `scripted` (`0`
  disables the optional fidelity script; on by default), `surface`, `accent`, `edge`, `shadow`,
  `radius` (tokens only when Modern Tactile is active; hex colors without `#` or encoded `#` both parse because URLSearchParams
  decodes).
- Token sliders create CSS variable overrides using `color-mix`-like hex mixing helpers in TS
  (pure JS) and apply inline custom properties on `#pg-stage` only for Modern Tactile. Clear
  inline token props for other themes so historical tokens are not overridden.
- Copy buttons: use the existing `copyText` helper and toast. Generated CSS comes from
  `buildTokenCss()`; keep it in sync with any new token controls.
- Demo markup in `index.astro` must use real library classes only (no fake/screenshot-only
  controls). The visual fixture page is `/fixture/` and reads its theme/preset/enhancement/variant
  from the query string in an inline script. The modal dialog demo uses a real `<dialog>` inside
  the stage; JS calls `showModal()` / `close()` and handles backdrop clicks. The optional
  fidelity script (`src/optional/fidelity.js`, imported by `playground.ts`) owns draggable
  dialogs, Enter default-button activation, range fill and faithful Windows 3.1 system-menu
  behavior (single click opens `.os-dialog__menu`, double click closes, ARIA synchronized).
  `modern-controls` (included in `contemporary`) swaps it to a top-right X close button and the
  script disables the system menu for that configuration. The sidebar **Optional JavaScript**
  checkbox (`#pg-scripted`, URL `scripted=0`) calls `initFidelity()`/`destroyFidelity()` so the
  user can compare with the CSS-only baseline; keep this toggle, script and CSS modes in sync.
- Playground CSS uses `.pg-*` classes and `--pg-*` variables. Never put playground-only styles
  in the library, and never style `.os-*` from playground.css except through documented
  tokens/states.

## 7. Testing expectations

- Any CSS architecture change: run `pnpm lint:css`, `pnpm build`, `pnpm test:unit`.
- Any component/theme/enhancement/playground change: run `pnpm test:e2e` (or at least
  `test:a11y` plus `test:visual`). Refresh snapshots only after inspecting the diff.
- New themes/enhancements must be added to the Playwright test matrices (theme lists in
  `tests/visual/states.spec.ts`, `tests/accessibility/a11y.spec.ts`, `keyboard.spec.ts`) and
  snapshots generated.
- Never weaken accessibility assertions or `axe` rules to make a change pass. Fix contrast,
  labeling or semantics instead. If a rule must be excluded, document why next to the scan.
- Integration tests assert: layer statements, theme isolation, dependency-free package, no
  raster/external assets, token reference resolution, opt-in reset, and presence of docs.
  Keep these invariants in mind when adding files.

## 8. Known limitations & decisions to preserve

- Native `<select>` and date pickers have browser/OS-drawn popups; only the closed control is
  themed. This is documented rather than replacing native controls.
- Switch controls have no direct historical counterpart in Windows 95/Platinum/Aqua (or XP
  Luna); they are library extensions styled in each theme's vocabulary. Do not claim historical
  accuracy for them.
- Windows XP Luna color variants (Blue, Silver, Olive Green, Media Center Energy Blue):
  palette/glow/title-bar tokens are documented approximations, especially Energy Blue's exact
  Royale-derived art. Variants are token overrides under `data-os-variant`, not separate themes.
  Title-bar gradients, switches, dialogs and badges inherit the variant's accent; green
  checks/radio dots/slider thumbs stay green across variants (Luna common-control convention),
  and shapes/layout do not change.
- Modal dialogs use the native `<dialog>` element. The library ships dialog CSS plus the optional
  dependency-free fidelity script; `showModal()` and `close()` wiring remains application
  JavaScript. Dialog `::backdrop` is a dark scrim, not a historical screenshot/pattern. Do not
  replace native `<dialog>` with a div-based modal without a complete accessible interaction
  model.
- Faithful Windows 3.1 dialogs use the period **top-left system-menu box** (beveled square with
  a horizontal white bar): single click opens the window menu, double click closes the dialog.
  Do not put a top-right X on faithful Win3.1 dialogs. The `modern-controls` enhancement
  (contemporary preset) swaps the same `.os-dialog__close` element to a top-right × close button
  and hides `.os-dialog__menu`; `modernized` keeps the faithful system box. Keep the button's
  accessible name as "Window menu" in system-box mode and "Close dialog" in close mode. The
  optional fidelity script provides the faithful single-click menu/double-click close behavior.
- Slider fill left of the thumb is provided by the optional fidelity script through
  `--os-range-progress`; CSS-only rendering keeps the documented plain groove. Keep this
  optional behavior and its toggle out of the required CSS baseline.
- Windows 98 controls use a three-pixel default-button bevel, 75px button minimum, pressed
  text-shadow shift instead of padding shift, 21px fields, navy-on-focus selects with a white
  inner focus frame, embossed disabled fields, compact check marks, a thin dark slider track,
  beveled window borders, 20×18 caption buttons in a 22px title bar, and a white/face 2px
  checkerboard on latched (`aria-pressed="true"`) toggles. WindowFrame/ButtonDkShadow is
  `#000000` (not #0a0a0a). Keep native inputs and accessible focus rings.
- Windows XP controls use green check/radio indicators on a radial silver face with a hover ring
  glow, 9×20px silver slider thumbs with green (or hover-orange/pressed-dark-green) top and
  bottom bands, 90px/4px-radius gradient buttons with outer highlight/shadow layers, 23px
  fields/selects, a blue-gradient arrow segment, a 2px white inner select focus frame, and
  skin-framed 28px title-bar dialogs (Blue/Silver/Olive/Energy Blue). Green checks/dots/stripes
  stay green across variants; skin-specific surfaces, title bars, frames, selection and button
  faces come from variant tokens. Keep Tahoma and inline CSS/SVG markup rather than bundled
  fonts or image sprites.
- Mac OS X Leopard and Lion are distinct themes after the earlier Aqua theme. Leopard
  keeps glossy capsule controls on unified pinstripe-free chrome; Lion uses rounded-rectangle
  buttons, flatter cooler gradients and squarer chrome. Their gradient stops, exact control
  heights and dialog chrome are informed approximations from period screenshots, not asset
  extractions. Do not merge them into `macos-aqua` or into each other; keep `macos-aqua`
  frozen as the 10.1–10.4 pinstriped era.
- Windows 95 focus indicators: the historical UI used a dotted inner rectangle on buttons and
  no visible focus ring on text fields. Oseras keeps the dotted button treatment and adds a
  minimal 1px visible outline on fields/selects to satisfy accessibility; this is a documented
  intentional deviation.
- Windows 7 (`windows-7`) simulates Aero with CSS gradients only: translucent blue glass
  dialog frame, Segoe UI 12px text, glossy gray buttons with native blue hover/pressed
  gradients, airy white fields and blue focus accents. Danger is a library extension in
  Aero red; selects keep dual-layer arrow/face backgrounds in disabled and invalid states.
- Mac System 6 is strictly monochrome: danger/invalid states map to black, grey and extra
  outlines rather than colour. System 7 keeps 1-bit chrome but uses a blue highlight for
  selection/focus and a muted red for modern danger/invalid states. Both use inline CSS/SVG
  marks and never bundle Chicago/Geneva or OS icons.
- Mac OS 8 (`macos-8`) approximates the earlier 8.0–8.1 darker gray Platinum (black-center
  radios, 4px controls, square-ish fields); Mac OS 9 (`macos-9`) is the single final Platinum
  theme covering the 8.5–9.2.2 evolution centered on Mac OS 9.2.2 (blue ring radios, 7px
  gradient buttons, pinstripe chrome, dual-chevron selects).
- Mac OS 8/9 selects use a gray gradient pop-up face with dual black chevrons; disabled and
  invalid selects must keep their chevrons and pop-up form rather than collapsing into plain
  text fields.
- Mac OS X Leopard (`macos-leopard`) covers both 10.5 Leopard and 10.6 Snow Leopard because
  10.6 did not introduce a distinct UI theme; do not split them again. Yosemite
  (`macos-yosemite`) uses Helvetica Neue and the flat translucent 2014 language; Big Sur
  (`macos-big-sur`) uses San Francisco, 10px rounded windows and the 2020 rounded light chrome.
- Mac OS 9 Platinum (`macos-9`) reference details (e.g., default-button ring geometry and highlight blue)
  are approximations where trusted offline references were limited; the design reference lists
  what was verified and what is an assumption. Refine only with trustworthy references.
- Aqua is referenced to the early 10.1–10.4 era before the 10.5 Leopard flattening. Do not mix
  in later macOS styling. The glossy blue is CSS gradients, not images.
- Fonts are never bundled. Theme font stacks fall back gracefully; original system fonts
  (MS Sans Serif, Charcoal, Geneva, Lucida Grande) are not distributed.
- Modern Tactile is an original identity, not a historical recreation, so it has no
  `faithful` preset; its base state is `default` (`data-os-fidelity` omitted or `"default"`).
  Historical themes use `faithful`.
- Package name `@oseras/css` is provisional; nothing is published to npm. Do not assume
  ownership or publish without verifying.
- When changing token values, remember `apps/playground/src/scripts/playground.ts` has default
  token control values (surface `#eef0f2`, accent `#2c67ad`, radius 5, edge 50, shadow 35) that
  intentionally approximate the Modern Tactile defaults; update them together if defaults
  move.

## 9. Style of work

- Prefer small, buildable increments; run the build after each structural change.
- Match surrounding code style: double quotes in JS/TS/Astro, 2-space indentation in Astro/TS,
  Prettier handles formatting.
- Do not reintroduce frameworks into the playground; Astro + vanilla TypeScript is deliberate.
- When making a decision that affects future work, update this file and the relevant doc in
  `docs/architecture/` or `docs/contributing/`.
