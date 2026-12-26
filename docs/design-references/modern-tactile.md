# Design reference: Modern Tactile

**Type:** original design system (no historical OS reference)
**Role:** Oseras' default visual identity and the language the playground chrome uses.
**Source of truth:** `packages/oseras/src/themes/modern-tactile/{tokens,components}.css`

## Intent

Modern Tactile brings back the informational use of depth without reproducing any existing
operating system. It should feel like a well-made contemporary tool: calm neutral surfaces, clear
hierarchy, and controls whose physicality tells you what they do.

The design test for every component: _does the depth tell the user something true?_

- A button is raised because it can be pressed.
- A field is recessed because you type into it.
- A pressed button loses its shadow because the press happened.
- Disabled controls lose their lift because they are unavailable.
- Read-only fields keep their well but drop the editable white.

Nothing is beveled merely to look ornate.

## Palette

| Token                       | Default   | Use                                |
| --------------------------- | --------- | ---------------------------------- |
| `--os-color-canvas`         | `#e8eaed` | Desktop/background behind panels   |
| `--os-color-surface`        | `#eef0f2` | Panel and control-section surface  |
| `--os-color-raised`         | `#f7f8f9` | Pressable surfaces, cards          |
| `--os-color-recessed`       | `#e3e6ea` | Pressed controls, wells, badges    |
| `--os-color-field`          | `#fdfdfe` | Editable input surfaces            |
| `--os-color-field-readonly` | `#e9ebee` | Read-only fields                   |
| `--os-color-field-disabled` | `#e6e8eb` | Disabled fields                    |
| `--os-color-text`           | `#1b1f26` | Primary text                       |
| `--os-color-text-muted`     | `#545c68` | Help and secondary text            |
| `--os-color-text-disabled`  | `#818894` | Disabled text                      |
| `--os-color-accent`         | `#2c67ad` | Primary actions, selection, focus  |
| `--os-color-accent-strong`  | `#23538d` | Pressed primary                    |
| `--os-color-danger`         | `#a92a22` | Destructive actions, invalid state |
| `--os-edge-light`           | white 92% | Top highlight, divider light side  |
| `--os-edge-mid`             | `#c5c9d0` | Standard raised border             |
| `--os-edge-dark`            | `#8d94a0` | Field border, stronger edges       |
| `--os-edge-strong`          | `#666e7b` | Hover edge emphasis                |
| `--os-shadow-tint`          | ink 10%   | Outer shadow color                 |
| `--os-inner-shadow-tint`    | ink 14%   | Inset shadow color                 |
| `--os-highlight`            | white 88% | Inset top highlight                |

All text/background pairs meet WCAG AA in the default palette (`--os-color-text` on surfaces,
white on `--os-color-accent` and `--os-color-danger`).

## Edges and depth

Depth is built from four ingredients, tuned by the dimensionality level:

1. A 1px border (`--os-edge-mid` for raised, `--os-edge-dark` for recessed).
2. A 1px inset top highlight (`--os-highlight`).
3. A tight, low-opacity shadow (`--os-shadow-tint`).
4. A shallow inset shadow for recessed surfaces (`--os-inner-shadow-tint`).

No gradients are required for the Modern Tactile identity; field/button surfaces are solid
colors plus edge treatment. Borders, box-shadows and pseudo-elements do all the work.

### Dimensionality levels

Set with `data-os-depth="subtle|balanced|pronounced"` on the same element as
`data-os-theme="modern-tactile"` (or on `<html>` with no theme attribute).

| Level                | Shadow tint | Inner tint | Highlight | Raised shadow                           | Recessed shadow         |
| -------------------- | ----------- | ---------- | --------- | --------------------------------------- | ----------------------- |
| `subtle`             | 6%          | 9%         | white 70% | 1px contact shadow + 1px highlight      | 1px inset               |
| `balanced` (default) | 10%         | 14%        | white 88% | 1px contact + 2px soft drop + highlight | 1px inset + 1px ring    |
| `pronounced`         | 16%         | 22%        | white 96% | 1px contact + 3px drop + 2px highlight  | 2px inset + deeper ring |

Levels adjust only the strength of depth tokens; component design, geometry and color identity
are unchanged.

## Geometry and typography

- Control radius: 5px (0.3125rem default token), small 3px; radii use `rem` tokens so they scale with root type. Pills for switches (999px).
- Default control height: 2rem; text inputs, selects and buttons share the same height and 0.35rem
  × 0.65rem padding so rows align.
- Font: contemporary system sans stack (`ui-sans-serif, system-ui, …`); 0.875rem base, 0.8125rem
  small, 1.45 line height. Labels are 600 weight; buttons 550.
- Spacing is modern: field gap 0.3rem, control gaps 0.5–0.75rem, field rows 0.75rem.

## Component behavior

### Buttons

- **Default/secondary:** raised surface with border, highlight and tight shadow.
- **Primary:** accent fill with slightly stronger border; pressed state fills with the strong
  accent and uses an inset shadow.
- **Danger:** danger fill with the same physical model.
- **Ghost:** no surface at rest; when pressed it recesses to the recessed fill.
- **Pressed:** native `:active`, `.os-is-active` or `aria-pressed="true"` bury the button
  (recessed fill, inset shadow).
- **Disabled:** flat surface, muted text, no shadow; cursor `not-allowed`.
- Sizes: small (1.65rem), default (2rem), large (2.5rem), icon (square, 1em SVG icon tracks
  `currentColor`).

### Fields

- **Inputs/textarea/select:** white field, 1px `--os-edge-dark` border, 5px radius, shallow
  inset shadow.
- **Hover:** not part of the faithful look; available via the `hover` enhancement (subtle cool
  tint `--os-color-field-hover`).
- **Focus-visible:** 2px outline in `--os-focus-ring-color` (accent), 2px offset. Editable state
  is never indicated by color alone.
- **Read-only:** gray field surface, mid edge, softer inset — still keyboard-selectable.
- **Disabled:** disabled field surface, no shadow, muted text, `not-allowed` cursor.
- **Invalid:** danger border plus a soft danger-tinted field (`--os-color-danger-soft`);
  expected to be paired with visible error text via `aria-describedby` and `aria-invalid`.
  Invalid selects keep their right-hand arrow overlay so they remain recognizably selects.
- **Search:** leading magnifier icon drawn as inline SVG, rendered via background-image.
- **Number/date:** tabular numerals; date keeps native picker button (`::-webkit-calendar-picker-indicator`)
  and is left at a comfortable min-width.

### Checkbox, radio, switch

- Checkbox: 1.05rem, 3px radius, recessed white well; checked fills with accent and a white SVG
  check; indeterminate fills with accent and a white dash.
- Radio: 1.05rem circle; checked shows an accent disc inside a white inner ring.
- Switch: 2.4rem × 1.35rem recessed pill with a raised circular thumb; checked fills accent and
  moves the thumb right.
- Disabled states dim/shift to disabled surfaces; checked-disabled retains a muted state
  indication.

### Range

Recessed pill track; raised circular thumb with border and shadow. Track/thumb styling uses
vendor pseudo-elements for WebKit and Firefox.

### File

Native file input; `::file-selector-button` is styled as a raised button with pressed state.

## Accessibility notes

- Focus is always visible (`:focus-visible`) with a 2px accent outline, independent of the
  optional `focus` enhancement (which widens to 3px).
- `prefers-reduced-motion` is honored globally in `os.base`.
- `forced-colors` gets 1px CanvasText borders and system button/field colors. Custom-painted
  checkbox/radio/switch marks are supplemented by native rendering in forced-colors mode at
  the base layer.
- Native controls only; no ARIA widgets are introduced. Switch uses `<input type="checkbox"
role="switch">`.
- Color is never the sole indicator: invalid adds border + background + expected message; checked
  adds a mark/fill/shift; disabled changes cursor and elevation.

## Customization

Every value above is a `--os-*` custom property in the `os.tokens` layer and can be overridden
by consumers. The playground exposes surface color, accent color, edge contrast, shadow
intensity, corner radius and dimensionality interactively and generates the CSS override block.

## Preset membership

Modern Tactile has no `faithful` preset: it is an original design language rather than a
historical recreation, so its base state is `default` (or omit `data-os-fidelity`), with
optional enhancements off. `modernized` adds hover, amplified focus and transitions;
`contemporary` adds hover, focus, transitions, modern spacing, modern colors and modern
geometry. `modern-controls` is not applicable. The playground labels the base state
**Default** for Modern Tactile and swaps in **Faithful** only for historical themes.
