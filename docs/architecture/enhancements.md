# Modernization architecture

Oseras separates three concerns that most UI kits merge:

1. **Visual identity** — `data-os-theme`
2. **Historical fidelity / convenience preset** — `data-os-fidelity`
3. **Individual modernization features** — `data-os-enhancements`

No JavaScript is needed to combine them. Each enhancement is one CSS file in the
`os.enhancements` layer that is activated by attribute selectors and can be imported
individually. Presets are alias selector lists inside the same files; they do not bundle or
force modules.

## Activation matrix

| Mechanism  | Attribute                                            | Module(s) activated                                                                        |
| ---------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Preset     | `data-os-fidelity="faithful"`                        | none (default when attribute absent)                                                       |
| Preset     | `data-os-fidelity="modernized"`                      | hover, focus, transitions                                                                  |
| Preset     | `data-os-fidelity="contemporary"`                    | hover, focus, transitions, modern-spacing, modern-colors, modern-geometry, modern-controls |
| Individual | `data-os-enhancements="hover"`                       | hover only                                                                                 |
| Individual | `data-os-enhancements="transitions modern-geometry"` | those two only                                                                             |
| Individual | `data-os-enhancements="none"`                        | none                                                                                       |

`data-os-fidelity` should be omitted when using individual enhancements so presets do not add
unwanted modules.

## Modules

### `hover` (`enhancements/hover.css`)

Pointer feedback without altering resting appearance:

- Enabled, non-disabled buttons and file-picker buttons get `filter: var(--os-hover-filter)`
  (theme-specific, typically `brightness(1.03)`–`1.04`).
- Editable, non-readonly inputs/textareas/selects get
  `background-color: var(--os-color-field-hover)` (a subtle cool tint in historical themes,
  near-white in Aqua).
- Choice labels underline and their checkbox/radio/switch border darkens toward
  `--os-edge-strong` when available.
- `.os-is-hover` previews the same styles without a pointer.

### `focus` (`enhancements/focus.css`)

Amplifies, never enables, focus:

```css
outline: 3px solid var(--os-focus-ring-color);
outline-offset: 2px;
```

Applies on `:focus-visible` and `.os-is-focus`. Baseline visible focus is always present in
`os.base` regardless of this module.

### `transitions` (`enhancements/transitions.css`)

Sets transition-property/duration/timing on controls from `--os-transition-duration` (theme
defaults: Modern Tactile 140ms, Platinum 90ms, Aqua 120ms, Windows 95 0ms though the module
still animates because it references the token). Switch pseudo-element animates its inset
position. `prefers-reduced-motion: reduce` in `os.base` has `!important` on
`transition-duration`/`animation-duration`, so reduced motion is respected in every preset and
configuration. On module load, the generated CSS still passes under reduced motion.

### `modern-spacing` (`enhancements/modern-spacing.css`)

Increases density comfort:

- `--os-control-height: 2.4rem`, `--os-control-padding-x: 0.85rem`,
  `--os-control-padding-y: 0.45rem`.
- `min-height: 2.4rem` and horizontal padding on buttons, inputs, selects and file buttons;
  inputs/selects get `height: auto` so historical fixed heights grow.
- Field gap 0.45rem, field-row gap 1rem, choice min-height 2rem and gap 0.55rem, textarea
  min-height 6.5rem and larger padding, range height 2.25rem, icon button width 2.4rem.
- Does not change fonts, colors, borders or radii.

### `modern-colors` (`enhancements/modern-colors.css`)

Overrides accent/status tokens to a higher-contrast contemporary palette (`#2c67ad` accent,
`#a92a22` danger, matching soft/selection/focus tokens) on the enhancement-bearing element and
any descendant `[data-os-theme]` element. Applied in `os.enhancements` it wins over theme
tokens without changing layout or physical treatments. Theme-specific capsule gradients (Aqua)
remain part of the identity; only tokens change.

### `modern-geometry` (`enhancements/modern-geometry.css`)

Only where period geometry is square or nearly square:

- Generic radius defaults: `--os-radius: 6px`, `--os-radius-field: 5px`.
- Windows 3.1: 3px radius on buttons, fields, textarea, select, surfaces and slider thumbs;
  2px checkbox; pill switch with round knob.
- Windows 95: 4px radius on buttons, fields, textarea, select, surfaces; 3px on checkbox; pill
  switches; 4px slider thumb.
- Windows 98 and Windows 2000 / Me: 4px radius on controls and surfaces, 3px checkbox, pill
  switches, 4px slider thumb.
- Windows XP: 5px radius on controls, fields and slider thumbs; 6px elevated panels and generic
  radius tokens; 3px checkbox; switches stay pill-shaped.
- Platinum: `--os-radius-control: 9px`, `--os-radius: 6px`, `--os-radius-field: 5px`.
- Aqua: field radius 7px and generic radius 8px; capsule buttons remain capsules.
- Snow Leopard: panel radius 8px, field radius 6px, checkbox 4px; capsule buttons remain
  capsules.
- Lion: panel radius 8px, field radius 5px, control radius 8px, checkbox 4px — rounder
  rectangles, never capsules.
- Modern Tactile: generic radius tokens shift slightly, button/field radii follow their tokens.

### `modern-controls` (`enhancements/modern-controls.css`)

Exchanges period-only control conventions for familiar modern equivalents without altering
the theme's palette or geometry:

- Windows 3.1 faithful dialog: `.os-dialog__close` renders as the **left-hand system-menu box**
  (beveled 20×20px square with a white horizontal bar on the gray face; the dialog title keeps
  its 26px navy bar). The period behavior is single click opens a window menu
  (`.os-dialog__menu`), double click closes the dialog.
- With `modern-controls`, `.os-dialog__close` is positioned at the **top-right** and shows the
  white outlined × glyph; any `.os-dialog__menu` is hidden. The visual swap is CSS-only; the
  playground mirrors the behavior switch in its demo JavaScript (synchronizes
  `aria-label`/`aria-haspopup`/`aria-expanded` and disables the menu/close-mode mismatch).
- Included in the `contemporary` preset only; individual opt-in via
  `data-os-enhancements="modern-controls"`. Other themes are unaffected.

## Reduced motion and accessibility guarantees

- `prefers-reduced-motion` is enforced in `os.base`, not in the transitions module, and cannot
  be disabled by a preset.
- Baseline focus visibility is enforced in `os.base` and restated per theme; the `focus`
  module only amplifies it.
- Enhancements never add or remove markup and never change keyboard order or semantics.
- `modern-colors` intentionally raises contrast; other enhancements are surface/behavior only.

## Playground mapping

The playground exposes presets and individual checkboxes. Toggling a checkbox switches the
playground to `custom` (`data-os-fidelity` removed, `data-os-enhancements` set). Selecting a
preset removes `data-os-enhancements` and sets `data-os-fidelity`. The same state is encoded
in URL parameters (`fidelity`, `enh`) and restored on load. Token tuning and depth are handled
separately in the playground and do not interact with enhancement activation.

## Adding a new enhancement

1. Add `src/enhancements/<name>.css` with selectors matching the name token and applicable
   presets.
2. Register in `scripts/build.mjs` (`ENHANCEMENTS`).
3. Decide whether built-in presets should include it: update preset selector lists in every
   relevant module, `PRESETS`/`PRESET_NOTES` in `apps/playground/src/scripts/playground.ts`,
   the playground checkbox list in `index.astro`, and docs/README tables.
4. Add a checkbox description to the playground and ensure state sync handles it (the script
   reads `[data-enhancement]` dynamically, so only the markup array needs an entry).
5. Test it on every theme; update visual snapshots for the `contemporary` preset if included;
   ensure axe still passes.
