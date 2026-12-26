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

Presets are **theme-specific slates**, not one global bundle. Historical themes use
`faithful` for their base state; Modern Tactile is original rather than historical, so it has
no `faithful` preset and uses `default` instead. Both base states add no enhancement modules
(period-native hover in Windows XP/7 and Mac OS X stays part of those themes' own rules).
`modernized` always enables `hover` and `focus`, then adds the era-appropriate extras:

| Theme(s)                                            | `modernized` adds             | `contemporary` enables                                                                                         |
| --------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Modern Tactile, Windows XP/7, Mac OS X Aqua–Big Sur | `transitions`                 | `hover focus transitions modern-spacing modern-colors modern-geometry`                                         |
| Windows 95/98/2000                                  | `transitions modern-geometry` | `hover focus transitions modern-spacing modern-colors modern-geometry`                                         |
| Windows 3.1, Mac System 6/7, Mac OS 8/9             | `modern-geometry`             | `hover focus transitions modern-spacing modern-colors modern-geometry` (plus `modern-controls` on Windows 3.1) |

| Mechanism  | Attribute                                                  | Effect                                                       |
| ---------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Preset     | `data-os-fidelity="default"` (Modern Tactile; omitted)     | Original Modern Tactile base; no enhancement modules added   |
| Preset     | `data-os-fidelity="faithful"` (historical themes; omitted) | Historical faithful appearance; no enhancement modules added |
| Preset     | `data-os-fidelity="modernized"`                            | Theme-specific modernized slate from the table above         |
| Preset     | `data-os-fidelity="contemporary"`                          | Every applicable module for that theme (see table)           |
| Individual | `data-os-enhancements="hover"`                             | hover only                                                   |
| Individual | `data-os-enhancements="transitions modern-geometry"`       | those two only                                               |
| Individual | `data-os-enhancements="none"`                              | none                                                         |

`data-os-fidelity` should be omitted when using individual enhancements so presets do not add
unwanted modules. In CSS, `modernized` selectors that add extras are scoped with
`:is([data-os-theme="…"])`; `modern-controls` is scoped to Windows 3.1 and only joins that
theme's contemporary preset.

## Modules

### `hover` (`enhancements/hover.css`)

Pointer feedback without altering resting appearance:

- Enabled, non-disabled buttons and file-picker buttons get `filter: var(--os-hover-filter)`
  (theme-specific; early classic Mac themes use a stronger darkening factor so hover reads on
  monochrome/gray surfaces).
- Editable, non-readonly inputs/textareas/selects get
  `background-color: var(--os-color-field-hover)` (a subtle tint in every theme; early Mac
  System 6/7 now use a visible gray/blue tint instead of white).
- Choice labels underline and their checkbox/radio/switch border darkens toward
  `--os-edge-strong` with a hover filter.
- `.os-is-hover` previews the same styles without a pointer.

### `focus` (`enhancements/focus.css`)

Amplifies, never enables, focus:

```css
outline: 4px solid var(--os-focus-ring-color);
outline-offset: 2px;
```

Applies on `:focus-visible` and `.os-is-focus`. Baseline visible focus is always present in
`os.base` regardless of this module; `.os-is-focus` is declared in `base/components.css` so
this later-layer rule can visibly amplify the preview too.

### `transitions` (`enhancements/transitions.css`)

Sets transition-property/duration/timing on controls from `--os-transition-duration`. All
themes now define a non-zero duration (classic Windows 100–120ms, early Mac 120ms, modern
themes 140–160ms). The module is part of every `contemporary` preset and of `modernized` only
for Modern Tactile, Windows 95–7 and Mac OS X Aqua–Big Sur. Switch/range pseudo-elements
animate their inset position. `prefers-reduced-motion: reduce` in `os.base` has `!important`
on `transition-duration`/`animation-duration`, so reduced motion is respected in every preset
and configuration.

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

Overrides accent/status tokens to a higher-contrast contemporary cobalt/crimson palette
(`#1259b0` accent, `#a8201a` danger, matching soft/selection/focus tokens) on the
enhancement-bearing element and any descendant `[data-os-theme]` element. Theme-owned
dimensional treatments — gradients, bevels, inset shadows and text shadows on danger buttons —
are left intact, so contemporary mode changes color without flattening historical depth.

### `modern-geometry` (`enhancements/modern-geometry.css`)

Softer or reconfigured corners across every theme, with explicit rules rather than relying on
generic tokens alone:

- Windows 3.1: 3px radius on buttons, fields, textarea, select, surfaces and slider thumbs;
  2px checkbox; pill switch with round knob.
- Windows 95: 4px radius on buttons, fields, textarea, select, surfaces; 3px checkbox; pill
  switches; 4px slider thumb.
- Windows 98 and Windows 2000 / Me: 4px radius on controls and surfaces, 3px checkbox, pill
  switches, 4px slider thumb.
- Windows XP: 5px radius on controls, fields and slider thumbs; 6px elevated panels and
  radius tokens; 3px checkbox; switches stay pill-shaped.
- Windows 7: 5px control / 4px field / 6px panel radii via tokens.
- Mac System 6/7: 4px corners on fields/selects/surfaces, pill switches.
- Mac OS 8: 6px control / 4px field / 6px panel radii.
- Mac OS 9: `--os-radius-control: 9px`, `--os-radius: 6px`, `--os-radius-field: 5px`.
- Aqua: field radius 7px and generic radius 8px; capsule buttons remain capsules.
- Leopard: panel radius 8px, field radius 6px, checkbox 4px; capsule buttons stay capsules.
- Lion: panel radius 8px, field radius 5px, control radius 8px, checkbox 4px.
- Yosemite: control radius 8px, field radius 5px.
- Big Sur: control radius 10px, field radius 8px, panel radius 11px.
- Modern Tactile: corners soften to 8px panels, 6px controls/fields and 5px details.

### `modern-controls` (`enhancements/modern-controls.css`)

Exchanges period-only control conventions for familiar modern equivalents without altering
the theme's palette or geometry:

- Windows 3.1 faithful dialog: `.os-dialog__close` renders as the **left-hand system-menu box**
  (beveled 20×20px square with a white horizontal bar on the gray face; the dialog title keeps
  its 26px navy bar). The period behavior is single click opens a window menu
  (`.os-dialog__menu`), double click closes the dialog.
- With `modern-controls`, `.os-dialog__close` is positioned at the **top-right** and shows the
  white outlined × glyph; any `.os-dialog__menu` is hidden. The visual swap is CSS-only; the
  optional fidelity script and playground synchronize `aria-label`,
  `aria-haspopup`/`aria-expanded` and the menu/close mode.
- Applicable only to Windows 3.1; included in that theme's `contemporary` preset and
  available individually. The playground disables this checkbox for other themes.

## Reduced motion and accessibility guarantees

- `prefers-reduced-motion` is enforced in `os.base`, not in the transitions module, and cannot
  be disabled by a preset.
- Baseline focus visibility is enforced in `os.base` and restated per theme; the `focus`
  module only amplifies it.
- Enhancements never add or remove markup and never change keyboard order or semantics.
- `modern-colors` intentionally raises contrast; other enhancements are surface/behavior only.

## Playground mapping

The playground exposes presets and individual checkboxes. `THEME_PRESETS` in
`apps/playground/src/scripts/playground.ts` mirrors the theme-specific CSS slates;
`isEnhancementSupported()` disables `modern-controls` outside Windows 3.1. Toggling a checkbox
switches the playground to `custom` (`data-os-fidelity` removed, `data-os-enhancements` set).
Selecting a preset removes `data-os-enhancements` and sets `data-os-fidelity`. Switching
themes while a preset is active recomputes that theme's slate; in custom mode unsupported
modules are dropped. The same state is encoded in URL parameters (`fidelity`, `enh`) and
restored on load. Token tuning and depth are handled separately in the playground and do not
interact with enhancement activation.

## Adding a new enhancement

1. Add `src/enhancements/<name>.css` with selectors matching the name token and applicable
   theme-scoped presets.
2. Register in `scripts/build.mjs` (`ENHANCEMENTS`).
3. Decide which `THEME_PRESETS` include it: update CSS preset selector lists, `THEME_PRESETS`
   / `PRESET_NOTES` / `isEnhancementSupported` in
   `apps/playground/src/scripts/playground.ts`, the playground checkbox list in
   `index.astro`, and docs/README tables.
4. Add a checkbox description to the playground and ensure state sync handles it (the script
   reads `[data-enhancement]` dynamically, so only the markup array needs an entry).
5. Test it on every theme in base (default/faithful), modernized, contemporary and individual mode; update
   visual snapshots and ensure axe still passes.
