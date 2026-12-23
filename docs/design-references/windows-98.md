# Design reference: Windows 98

**Theme id:** `windows-98`
**Reference:** Microsoft Windows 98 (1998) and Windows 98 Second Edition (1999), default
"Windows Standard" color scheme at 96 DPI.
**Implementation:** `packages/oseras/src/themes/windows-98/{tokens,components}.css`
**Relationship to Windows 95:** deliberately a separate theme. Windows 98's common controls are
visually very close to Windows 95's — that is a historical fact, not a design shortcut. Where the
period differed, this file records it, and the implementation has its own token and component
sheet so future refinements do not have to destabilize Windows 95.

## Reference summary

Windows 98 kept the 3D gray desktop metaphor and MS Sans Serif 11px UI while introducing
gradient title bars, richer shell integration and the Windows Standard color scheme. In the
form-control scope covered by Oseras, the observable traits are:

| System color               | Value used            | Usage                                                                |
| -------------------------- | --------------------- | -------------------------------------------------------------------- |
| Button face                | `#c0c0c0`             | Buttons, dialogs                                                     |
| Button highlight           | `#ffffff`             | Outer top/left bevel                                                 |
| Button light               | `#dfdfdf`             | Inner top/left bevel                                                 |
| Button shadow              | `#808080`             | Inner bottom/right bevel                                             |
| Button dark shadow         | `#000000`             | Outer bottom/right bevel (pure black in Win98)                       |
| Window / field             | `#ffffff`             | Edits, lists                                                         |
| Selection                  | `#000080` / `#ffffff` | Navy selection with white text                                       |
| Active title gradient refs | `#000080 → #1084d0`   | Documented palette constants; title-bar chrome is a future component |
| Disabled text              | `#808080`             | Etched white shadow on disabled buttons                              |

## Typography and metrics

- MS Sans Serif 11px fallback stack; labels and group legends regular weight (group legends are
  bold), matching Win98 dialogs.
- Push button: 23px high, 4×12px padding, 11px label, square corners, 2px bevel.
- Text field: 23px high, white, 2px sunken bevel.
- Checkbox 13×13px, radio 12–13px. Control gap 5px.
- All geometry square (0 radius).

## Control treatments

### Buttons

- Gray face, 2px raised bevel with `#ffffff`, `#dfdfdf`, `#808080` and **pure `#000000`** dark
  outer shadow (Windows 95 used `#0a0a0a`; the pure black is Windows 98's documented dark
  shadow color).
- Pressed/active: reversed bevel and a 1px label shift implemented via padding, also triggered
  by `.os-is-active` and `aria-pressed="true"`.
- **Default button (`--primary`):** standard raised button plus a 1px black outer ring
  (`box-shadow: 0 0 0 1px #000000, …`) and 1px margin.
- Disabled: gray text with a 1px white emboss shadow; raised bevel retained. No hover state in
  the faithful default.
- `--secondary` and `--danger` use the gray face (Win98 had no colored danger button). `--ghost`
  is a library toolbar/menu convenience that presses into the regular sunken face.
- Keyboard focus: 1px dotted black inner rectangle, 4px inset.

### Fields

- White field with 2px sunken bevel; 23px height, 3×4px padding.
- Disabled: gray face `#c0c0c0`, disabled text, bevel retained. Read-only: gray face with black
  text.
- Invalid: modern addition (not a Win98 control state): 1px dark-red (`#800000`) outline inside
  the field, switching to a 1px outside outline on focus, with bold error text.
- Select: white 2px sunken field with a black dropdown triangle; closed-control styling only.
- Search: leading magnifier glyph; other text, password, number and date inputs share field
  styling.
- Focus-visible fields get a minimal 1px solid black outline (`1px` offset) — an accessibility
  addition since Win98 fields had no visible focus ring.

### Checkbox and radio

- Checkbox: 13px white square, 2px sunken bevel, black check mark on the white face (Win98 did
  not fill checked boxes with color). Indeterminate black bar. Disabled: gray face, gray check.
- Radio: white 13px circle with sunken bevel and black center dot; disabled gray face/dot.
- Labels dim to `#808080` when their input is disabled.

### Switch (library extension)

No standard Win98 toggle switch existed. Oseras renders a square 2px sunken track with a raised
beveled rectangular thumb and a navy on-indicator strip. Documented as an interpretation.

### Range

Sunken 4px gray groove and 11×21px raised beveled rectangular thumb. Tick marks are omitted
(the native range input has no cross-browser tick API).

### File input

`::file-selector-button` is a standard 23px Win98 push button with pressed shift.

### Surfaces and primitives

Raised/recessed: 2px 3D bevels on gray; well: white 2px sunken field; elevated: bevel plus hard
2px offset shadow; dividers are two-pixel etched grooves. Title-bar gradients are recorded in
tokens for future window-chrome components but are not painted onto form controls.

## Fidelity versus enhancements

Faithful default: no hover, no transitions, square geometry, 11px text and dense 3px field gaps.
Optional enhancement behavior matches the shared modules:

- `hover`: brightness lift on buttons/file button, `#eef4fc` field tint, underline on choice
  labels.
- `focus`: 3px solid ring (amplified) in the focus color.
- `transitions`: enables non-zero transitions, reduced-motion still wins.
- `modern-spacing`: 2.4rem targets, wider gaps.
- `modern-colors`: `#2c67ad` accent / `#a92a22` danger tokens.
- `modern-geometry`: 4px control/surface corners, 3px checkbox, pill switch, 4px slider thumb.

## Accessibility deviations and assumptions

1. **Fields have a visible focus ring** (1px solid black, 1px offset), which historical Win98
   edit controls lacked.
2. **Invalid state** is modern: dark-red outline + bold dark-red error copy.
3. **Fonts are not bundled.** MS Sans Serif falls back to Tahoma/Verdana/system sans, slightly
   changing text widths compared with 96 DPI bitmap rendering.
4. **Select popup, date picker and file dialog** are browser/OS rendered; the closed select
   uses an arrow indicator rather than a real 3D drop-down button.
5. **No title bar, taskbar, menus or icons** are included yet.
6. Checkbox/radio/switch use native rendering under `forced-colors`.

## Basis

- Documented Windows 98 "Windows Standard" system color set, 3D border drawing convention and
  23px control metrics.
- 98.css and other public Win98-style CSS recreations used as cross-checks for bevel ordering
  and control dimensions.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.
