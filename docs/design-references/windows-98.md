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

| System color               | Value used            | Usage                                                           |
| -------------------------- | --------------------- | --------------------------------------------------------------- |
| Button face                | `#c0c0c0`             | Buttons, dialogs                                                |
| Button highlight           | `#ffffff`             | Outer top/left bevel                                            |
| Button light               | `#dfdfdf`             | Inner top/left bevel                                            |
| Button shadow              | `#808080`             | Inner bottom/right bevel                                        |
| Window frame / dark shadow | `#000000`             | Outer bottom/right bevel (`ButtonDkShadow`) and window frame    |
| Window / field             | `#ffffff`             | Edits, lists                                                    |
| Selection                  | `#000080` / `#ffffff` | Navy selection with white text                                  |
| Active title gradient refs | `#000080 → #1084d0`   | Used by dialog title bars and recorded for future window chrome |
| Disabled text              | `#808080`             | Etched white shadow on disabled buttons                         |

## Typography and metrics

- MS Sans Serif 11px fallback stack (`MS Sans Serif, Microsoft Sans Serif, Tahoma, Arimo,
Geneva, Verdana, sans-serif`); monospace uses `Fixedsys` then IBM Plex Mono. Labels and
  group legends regular weight (group legends are bold), matching Win98 dialogs.
- Push button: 23px high, 75px minimum width, 0×12px padding with centered 11px label,
  square corners, 2px bevel.
- Text field: 21px high (22px for number inputs with spinner), white, 2px sunken bevel,
  3×4px padding.
- Checkbox 13×13px, radio 12–13px. Control gap 5px.
- All geometry square (0 radius).

## Control treatments

### Buttons

- Gray `#c0c0c0` face, 2px raised bevel with `#ffffff`, `#dfdfdf`, `#808080` and `#000000`
  outer shadow. Buttons carry a **75px minimum width** so default captions keep period
  proportions; `--small`, `--icon` and `--ghost` opt out.
- Pressed/active: reversed sunken bevel plus a 1px black `text-shadow` shift, keeping the
  button's box dimensions stable; also triggered by `.os-is-active`.
- Latched/toggled button (`aria-pressed="true"`): sunken bevel plus the period **2px
  white/face checkerboard** (`conic-gradient` tiled at 2px) over the button face, with no
  pressed text-shadow. This distinguishes a toggled button from a momentary press.
- **Default button (`--primary`):** a three-pixel default-button bevel — an outer 1px/2px black
  frame around the normal highlight/shadow/face bevel layers, with a matching sunken variant
  when pressed. No extra margin or outside ring is needed, so buttons stay aligned in rows.
- Disabled: gray text with a 1px white emboss shadow; raised bevel retained. No hover state in
  the faithful default.
- `--secondary` and `--danger` use the gray face (Win98 had no colored danger button). `--ghost`
  is a library toolbar/menu convenience that presses into the regular sunken face.
- Keyboard focus: 1px dotted black inner rectangle, 4px inset.

### Fields

- White field with 2px sunken bevel; 21px height, 3×4px padding (number inputs 22px).
- Disabled: gray face `#c0c0c0`, disabled text with the period 1px white emboss shadow, bevel
  retained. Read-only: gray face with black text (keeping black text on the gray face preserves
  AA contrast and a clear read-only cue).
- Invalid: modern addition (not a Win98 control state): 1px dark-red (`#800000`) outline inside
  the field, switching to a 1px outside outline on focus, with bold error text.
- Select: 21px white 2px-sunken field with layered CSS backgrounds approximating a 16px 3D
  drop-down button: a 15px beveled face strip with a black triangle, separated by a light/dark
  rule. **Focus inverts the field to navy with white text** (the selected option stays
  black-on-white), with a white dotted inner outline added for accessible focus visibility. The
  open list remains browser-drawn.
- Search: leading magnifier glyph; other text, password, number and date inputs share field
  styling.
- Focus-visible fields get a minimal 1px solid black outline (`1px` offset) — an accessibility
  addition since Win98 fields had no visible focus ring.

### Checkbox and radio

- Checkbox: 13px white square with 4-layer field bevel, and a compact 9px black check mark on
  the white face (period check marks were roughly 7px pixel glyphs inset about 3px; 9px keeps
  that proportion while remaining crisp in modern browsers). Indeterminate black bar. Disabled:
  gray face, gray check.
- Radio: white 13px circle with sunken bevel and 4px black center dot; disabled gray face/dot.
- Pressing a checkbox or radio flips its face to `#c0c0c0`.
- Labels dim to `#808080` when their input is disabled.

### Switch (library extension)

No standard Win98 toggle switch existed. Oseras renders a square 2px sunken track with a raised
beveled rectangular thumb and a navy on-indicator strip. Documented as an interpretation.

### Range

A 2px black track line wrapped in white/`#a9a9a9` bevel shadows that form a thin sunken groove,
with an 11×21px raised gray rectangular thumb. Tick marks are omitted (native range inputs have
no cross-browser tick API).

### File input

`::file-selector-button` is a standard 23px Win98 push button (75px min-width not applied so
it fits the native control) with pressed text-shadow shift.

### Surfaces and primitives

Raised/recessed: 2px 3D bevels on gray; well: white 2px sunken field; elevated: bevel plus hard
2px offset shadow; dividers are two-pixel etched grooves. The modal dialog uses the window border
ordering (`#000000` outer dark, `#dfdfdf` outer light, `#808080` inner shadow, `#fff` inner
highlight), 3px padding, a 22px navy→`#1084d0` title bar with 2px padding, a left-aligned bold
caption, and a **20×18px** beveled close button with a 2px left gap. The dialog footer shares
the gray face with no separator line.

## Fidelity versus enhancements

Faithful default: no hover, no transitions, square geometry, 11px text and dense 3px field gaps.
Optional enhancement behavior matches the shared modules:

- `hover`: brightness lift on buttons/file button, `#eef4fc` field tint, underline on choice
  labels.
- `focus`: 4px solid ring (amplified) in the focus color.
- `transitions`: enables non-zero transitions, reduced-motion still wins.
- `modern-spacing`: 2.4rem targets, wider gaps.
- `modern-colors`: `#1259b0` accent / `#a8201a` danger tokens.
- `modern-geometry`: 4px control/surface corners, 3px checkbox, pill switch, 4px slider thumb.

## Accessibility deviations and assumptions

1. **Fields have a visible focus ring** (1px solid black, 1px offset), which historical Win98
   edit controls lacked.
2. **Invalid state** is modern: dark-red outline + bold dark-red error copy.
3. **Fonts are not bundled.** MS Sans Serif falls back to Tahoma/Verdana/system sans, slightly
   changing text widths compared with 96 DPI bitmap rendering.
4. **Select popup, date picker and file dialog** are browser/OS rendered; the closed select uses
   layered CSS gradients to suggest a real 3D drop-down button rather than a nested element
   (native `<select>` cannot contain one).
5. **No taskbar, application menus or icons** are included yet; dialog title-bar chrome is
   implemented for modal dialogs.
6. **Read-only fields** keep a gray face with black text rather than gray text on white, so
   content remains legible at AA contrast.
7. Checkbox/radio/switch use native rendering under `forced-colors`.

## Basis

- Documented Windows 98 "Windows Standard" system color set (including black WindowFrame /
  ButtonDkShadow, `#ffffff` ButtonHilight, `#dfdfdf` ButtonLight, `#808080` ButtonShadow and
  GrayText), 3D border drawing convention and control metrics.
- The white/`#c0c0c0` 2×2 checkerboard used on latched toggle buttons and the 20×18px caption
  button / 22px title-bar proportions used as cross-checks for legible, comfortably sized
  dialog controls.
- Period Windows 98 screenshots, system palette documentation and public Win98-style UI studies
  used as cross-checks for bevel ordering, default-button ring layers, control dimensions,
  select focus inversion, compact check-mark proportion, thin range track and title-bar/window
  border conventions.
- Oseras keeps native inputs, bundled-free fonts, explicit focus rings and deliberate optional
  hover instead of hiding native controls or changing bevels based on pointer capability.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.

## Extended components

Windows 98 keeps the classic segmented progress blocks, 16px beveled scrollbars and white/navy lists and tables, with black outer bevels (`#000`) and the period navy-to-blue title gradient for window chrome with top-right minimize, maximize and close caption buttons (close mandatory, other buttons optional). Menus use gray faces with navy selection; separators are etched grooves. Cross-checked against the GUIdebook Windows gallery (`https://guidebookgallery.org/screenshots`).
