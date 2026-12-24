# CSS architecture

## Goals

- Framework-independent, CSS-first; core CSS requires zero runtime JavaScript. An optional
  separately exported fidelity script provides non-essential progressive enhancements.
- One publishable package with subpath exports for core, themes, enhancements and utilities.
- Predictable cascade: a theme cannot accidentally restyle unrelated components, and consumers
  can override the library without specificity wars.
- Historical themes are full implementations, not token swaps of the modern identity.
- Fidelity, visual identity and modernization are independent axes.

## Layers

Every built file begins with:

```css
@layer os.reset, os.tokens, os.base, os.theme, os.enhancements, os.utilities, os.overrides;
```

| Layer             | Owns                                                                                                                           | Examples                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `os.reset`        | Opt-in box-sizing and base typography under `.os-scope`                                                                        | `reset.css`                             |
| `os.tokens`       | Custom property declarations for Modern Tactile and every theme                                                                | `themes/*/tokens.css`                   |
| `os.base`         | Structural/accessibility scaffolding shared by all themes, primitives, baseline focus/reduced-motion/forced-colors             | `base/*.css`, `primitives/surfaces.css` |
| `os.theme`        | Component skinning: Modern Tactile defaults + historical overrides                                                             | `themes/*/components.css`               |
| `os.enhancements` | Optional hover/focus/transitions/spacing/colors/geometry modules                                                               | `enhancements/*.css`                    |
| `os.utilities`    | Decorative/opt-in helpers                                                                                                      | `utilities/pinstripe.css`               |
| `os.overrides`    | Reserved utility/preview-state layer (baseline `.os-is-focus` hook lives in `os.base` so the focus enhancement can amplify it) | `utilities/preview-states.css`          |

Rules inside a source fragment are not wrapped in `@layer` manually. `scripts/build.mjs` wraps
each fragment with its declared layer, and validates both fragments and outputs using
lightningcss as a parser. `dist/` is generated and should not be edited.

### Why Modern Tactile lives on bare `.os-*` selectors

`core.css` is the default import and must work with no configuration. Therefore:

- Modern Tactile token declarations apply at `:root` and `[data-os-theme="modern-tactile"]`.
- Modern Tactile visual rules target `.os-*` directly in `os.theme`.
- Historical themes scope both tokens and visuals under `[data-os-theme="<id>"]`.

Because a historical selector has higher specificity and appears in the same `os.theme` layer
(later in source order), it wins over Modern Tactile without `!important`. When a theme needs
different geometry (e.g., `border-radius: 0`, no border, fixed 23px height, alternate font), its
own scoped rules simply declare those values.

Theme tokens are declared on both `:root[data-os-theme="<id>"]` and `[data-os-theme="<id>"]`
so a theme can be placed on `<html>` or on a nested container (multiple themes on one page).

### Where enhancements win

Enhancement modules live in `os.enhancements`, which comes after `os.tokens`, `os.base` and
`os.theme`. They are gated by selectors on the configuration element:

```css
:is(
    [data-os-enhancements~="hover"],
    [data-os-fidelity="modernized"],
    [data-os-fidelity="contemporary"]
  )
  .os-button:not(:disabled):is(:hover, .os-is-hover) { … }
```

Because the layer is later, an enhancement can adjust token values or a component's visual
state even for historical themes without touching their resting rules. Presets are pure CSS
selector lists; the playground only mirrors them in JavaScript for UI state and URL sharing.

Preset membership is theme-specific: selectors such as
`:is([data-os-fidelity="modernized"]) :is([data-os-theme="windows-95"])` are scoped per
theme, matching `THEME_PRESETS` in the playground.

The configuration element and the theme element should normally be the same element
(typically `<html>`). If you put `data-os-theme` on an inner container while the enhancement
attributes live on an ancestor, token-based enhancements still inherit into the container unless
the container re-declares those tokens in the lower `os.tokens` layer; component-state
enhancements (hover outlines, spacing overrides) work because their selectors match descendants.
For fully predictable token-level enhancements, place theme and enhancement attributes on the
same element.

### Consumer overrides

- Unlayered styles always beat layered styles. A plain `.os-button { … }` in an application
  stylesheet overrides the library regardless of layer order (unless the app uses a lower
  specificity selector than the library's; prefer component classes or `:root` token overrides).
- For layered applications, declare a custom layer after `os.overrides`, e.g.
  `@layer app { … }` registered after the Oseras `@layer` statement, or use unlayered styles.
- Tokens are the intended first line of customization; component selectors are the second.
- Specificity stays low in the source: `[data-os-theme="…"] .os-button` rather than nested
  `!important` chains. A few intentional exceptions exist where native pseudo-elements need
  vendor selectors (`::-webkit-slider-thumb`, `::-moz-range-thumb`, `::file-selector-button`) and
  in the `prefers-reduced-motion` baseline (documented `!important` to defeat arbitrary user
  animations).

## Units, scaling and layout resilience

- Modern Tactile tokens/components and the playground chrome express spacing, type,
  control sizing and radii in `rem`, with fluid values using `clamp()` and `rem` bounds.
- Historical themes retain period-faithful `px` values where pixel fidelity matters
  (especially Windows 3.1/95/98 and early Mac scales). Existing flexible dialog dimensions
  may use `rem`, but don't convert period metrics to `rem` merely to chase display scaling.
- Layouts avoid brittle fixed offsets: the playground shell uses a clamped sidebar track
  (`minmax()`/`clamp()`), stage internals respond with container queries, and the sticky
  sidebar offset/max-height derive from a JS-measured `--pg-header-h` (with a rem fallback).
- Borders and bevels use integer `px` widths, normally `1px`; avoid `0.5px`, `thin`, or
  `rem` borders. Use CSS shadows, gradients and inline SVG for depth and detail. The fixed
  visual-regression fixture and theme-preview swatches intentionally keep `px` dimensions.

Fractional DPR/OS scaling cannot be cancelled reliably from CSS; these conventions make
layouts resilient and avoid introducing extra blur rather than pretending to normalize DPR.

## Build and exports

`scripts/build.mjs` defines the manifest:

- `CORE_FRAGMENTS`: reset → base → primitives → base components → modern-tactile tokens →
  modern-tactile components. Emitted as `dist/core.css`.
- `THEMES`: each theme emits `dist/themes/<id>.css` containing its tokens and component skin.
- `ENHANCEMENTS`: each module emits `dist/enhancements/<name>.css` containing only its own file
  (already wrapped in `os.enhancements`).
- `UTILITIES`: pinstripe (`os.utilities`) and preview states (`os.overrides`) emit
  `dist/utilities/*.css`.
- `ALL_FRAGMENTS`: core + remaining themes + enhancements + utilities → `dist/index.css`.

Each output starts with the banner and the layer-order statement, and is validated by
lightningcss. Build is deterministic; `--watch` re-runs on source changes.

`package.json` exports:

```json
{
  ".": "./dist/index.css",
  "./core": "./dist/core.css",
  "./themes/*": "./dist/themes/*.css",
  "./enhancements/*": "./dist/enhancements/*.css",
  "./utilities/*": "./dist/utilities/*.css",
  "./optional/*": "./dist/optional/*",
  "./src/*": "./src/*",
  "./package.json": "./package.json"
}
```

No JavaScript entry point exists for the CSS package; `sideEffects` lists CSS files so bundlers
retain CSS imports. The optional `dist/optional/fidelity.js` module is shipped separately and
is never loaded by CSS. It has no dependencies and can be omitted entirely.

## Data attributes

| Attribute              | Values                                                                                                                                                            | Meaning                                                                                                        |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `data-os-theme`        | `modern-tactile` (default when absent); `windows-3.1`/`95`/`98`/`2000`/`xp`/`7`; `macos-system-6`/`system-7`/`8`/`9`/`aqua`/`leopard`/`lion`/`yosemite`/`big-sur` | Visual identity                                                                                                |
| `data-os-fidelity`     | `faithful` (default), `modernized`, `contemporary`                                                                                                                | Theme-specific enhancement preset (see `docs/architecture/enhancements.md`)                                    |
| `data-os-enhancements` | space-separated: `hover focus transitions modern-spacing modern-colors modern-geometry modern-controls` (or `none`)                                               | Individual enhancements; overrides preset behavior only when `data-os-fidelity` is absent                      |
| `data-os-depth`        | `subtle`, `balanced` (default), `pronounced`                                                                                                                      | Modern Tactile intensity only                                                                                  |
| `data-os-variant`      | `blue` (default), `silver`, `olive`, `media-center`                                                                                                               | Windows XP Luna color scheme; ignored by other themes. Put on the same element as `data-os-theme="windows-xp"` |

If both `data-os-fidelity` (a preset) and `data-os-enhancements` are present, preset selectors
and explicit token selectors both apply; the playground avoids this by removing
`data-os-fidelity` when in custom mode.

## Token contract

Each theme defines the full `--os-*` token set in its `tokens.css`:

- Typography: `--os-font-family`, `--os-font-mono`, `--os-font-size`,
  `--os-font-size-small`, `--os-line-height`, `--os-font-weight-label`
- Surfaces: `--os-color-canvas`, `--os-color-surface`, `--os-color-raised`,
  `--os-color-raised-hover`, `--os-color-recessed`, `--os-color-field`,
  `--os-color-field-hover`, `--os-color-field-readonly`, `--os-color-field-disabled`
- Text: `--os-color-text`, `--os-color-text-muted`, `--os-color-text-disabled`,
  `--os-color-text-placeholder`
- Accent/status: `--os-color-accent`, `--os-color-accent-strong`, `--os-color-accent-text`,
  `--os-color-accent-soft`, `--os-color-danger`, `--os-color-danger-soft`,
  `--os-color-selection-bg`, `--os-color-selection-text`
- Edges: `--os-border-width`, `--os-edge-light`, `--os-edge-mid`, `--os-edge-dark`,
  `--os-edge-strong`
- Depth: `--os-shadow-raised`, `--os-shadow-control`, `--os-shadow-control-active`,
  `--os-shadow-recessed`, `--os-shadow-field`, `--os-shadow-overlay`, plus (for Modern
  Tactile) `--os-shadow-tint`, `--os-inner-shadow-tint`, `--os-highlight`
- Radii: `--os-radius`, `--os-radius-small`, `--os-radius-field`,
  `--os-radius-control`, `--os-radius-pill`
- Metrics: `--os-control-height`, `--os-control-padding-x`, `--os-control-padding-y`,
  `--os-control-font-size`, `--os-control-gap`
- Focus: `--os-focus-ring-width`, `--os-focus-ring-color`, `--os-focus-ring-offset`
- Enhancement hooks: `--os-hover-filter`, `--os-transition-duration`
- Optional utility: `--os-color-pinstripe` (Platinum/Aqua)

Historical themes may add private variables prefixed with their own namespace (`--win-*`,
`--win31-*`, `--win98-*`, `--win2k-*`, `--xp-*`, `--mac-*`, `--aqua-*`, `--leopard-*`, `--lion-*`, `--yos-*`, `--bigsur-*`) for gradients and bevels
that are not part of the public token contract. Windows XP color variants are implemented by
re-declaring shared `--os-*` tokens and these `--xp-*` private variables under
`[data-os-theme="windows-xp"][data-os-variant="…"]` (and ancestor variant forms), so component
rules stay variant-agnostic.
A test ensures every `var(--os-*)` without a fallback is declared somewhere in `index.css`.

## Modal dialogs

`.os-dialog` is built on the native `<dialog>` element. Shared structure lives in `os.base`
(flex column when `[open]`, header/body/footer layout, close button reset, `::backdrop` default
and forced-colors fallback). Each theme styles the window chrome in its own `components.css`.
Native `showModal()` provides top-layer stacking, inert background, focus containment, Escape
dismissal, `::backdrop` and focus return; the CSS package ships no required JavaScript (the
optional fidelity module adds dragging, Enter-default activation and Windows 3.1 system-menu
behavior). Top-layer dialogs
remain DOM descendants of their theme scope, so `[data-os-theme] .os-dialog` selectors and
inherited custom properties continue to apply. Ctrl/Cmd-click/backdrop dismissal is the
application's choice; the playground demo wires open/close and backdrop click in a few lines.

## Accessibility layers

Baseline rules in `os.base/components.css` guarantee:

- Focus-visible outline on all interactive controls (`:where(...)`, zero specificity so themes
  can restyle it).
- Reduced-motion collapse with `!important`.
- Forced-colors borders, system colors and visible focus; custom-painted checks/radios/switches
  fall back to native system rendering so checked state remains perceivable. (The forced-colors
  rule set is part of the shared base layer; theme-specific forced-colors overrides may be added
  in `os.theme`.)

Theme layers may replace the focus style with a period-correct one (Windows 95 dotted rectangle,
Platinum halo, Aqua glow) but must keep a visible indicator. The optional `focus` enhancement
only amplifies it.

## Adding files

See `docs/contributing/extending.md` for step-by-step procedures and `AGENTS.md` for agent
constraints. Summary: add source in the correct directory, register it in `scripts/build.mjs`,
add tests/docs/playground examples, build, lint and update snapshots only after review.
