# Design reference: Windows 3.1

**Theme id:** `windows-3.1`
**Reference:** Microsoft Windows 3.1 (April 1992; also applies to Windows for Workgroups
3.11), default "Windows Default" color scheme at 96 DPI.
**Implementation:** `packages/oseras/src/themes/windows-3.1/{tokens,components}.css`
**Not to be confused with:** Windows 95 (2px 3D gray bevels, MS Sans Serif, Start button/taskbar),
Windows 3.0 (older icon/color conventions) or Windows NT 3.x (shares 3.1's Program Manager
controls but different window-management chrome).

## Reference summary

Windows 3.1's controls were drawn by the system from a compact palette and a 1px bevel model.
They are visibly squarer and simpler than Windows 95's:

| System color           | Value used | Usage                                         |
| ---------------------- | ---------- | --------------------------------------------- |
| Button face            | `#c0c0c0`  | Buttons, dialogs, scrollbars                  |
| Button highlight       | `#ffffff`  | Top/left bevel line                           |
| Button shadow          | `#808080`  | Bottom/right bevel line                       |
| Window frame / outline | `#000000`  | 1px outline around controls                   |
| Window field           | `#ffffff`  | Edit fields, lists                            |
| Window text            | `#000000`  | Text and marks                                |
| Highlight              | `#000080`  | Selection                                     |
| Highlight text         | `#ffffff`  | Selected text                                 |
| Disabled text          | `#808080`  | Disabled labels, etched with white on buttons |
| Desktop teal           | `#008080`  | Default canvas backdrop                       |

## Typography and metrics

- The UI used the bitmap **System** font at 11px-equivalent density, with a heavy, compact
  appearance. Oseras uses a `System, MS Sans Serif, Tahoma, Geneva, Verdana, sans-serif` stack
  at 11px and a 600 weight for labels and button captions to suggest the bitmap weight. No
  Microsoft font files are bundled.
- Push button: 23px high, 12px horizontal padding, 1px black border plus a 1px inset white/gray
  bevel.
- Text field: 23px high, 3×4px padding, white interior, black border, inset bevel.
- Checkbox: 13×13px square. Radio: 12–13px circle.
- Geometry is completely square: all radii are 0.

## Control treatments

### Buttons

- Gray face, 1px black outline, and a **single-pixel** raised bevel: 1px white top/left inset,
  1px `#808080` bottom/right inset (`--os-shadow-raised`).
- Pressed/active (also `.os-is-active` and `aria-pressed="true"`): the bevel reverses and the
  label shifts 1px right and down through padding changes.
- Default button (`--primary`): an additional 1px black outer ring around the normal black
  outline and raised bevel, with 1px margin so the ring is not clipped. Captions stay black on
  gray — Windows 3.1 did not have blue default buttons.
- Disabled: gray text with a 1px white emboss, raised bevel retained.
- `--secondary` and `--danger` use the same gray push-button treatment (danger had no red
  convention in Win3.1). `--ghost` is a library convenience: transparent at rest, pressing
  draws the normal sunken bevel.
- Keyboard focus: 1px dotted black inner rectangle (offset -4px), matching the period's focus
  cue. Because a dotted outline alone can be hard to see in some displays, fields use a solid
  1px black outline instead (accessibility deviation noted below).

### Text fields, textarea and select

- White interior, 1px black border, and a 1px sunken bevel (dark top/left, white bottom/right).
- Disabled fields use the gray face and disabled text; read-only fields are gray with black
  text, mirroring read-only edit controls of the era.
- Invalid: not a Windows 3.1 concept. Uses a dark-red (`#800000`) border/outline and bold
  dark-red error text as a modern accessibility addition.
- Select: white 3D field with a small black downward triangle on the right. A native `<select>`
  cannot contain a real raised drop-down button; the arrow is a simplification, and the opened
  list is browser-drawn.
- Search input: leading magnifier glyph aligned to the field; password, email, number and date
  reuse the field style. Date retains the browser calendar indicator.

### Checkbox and radio

- Checkbox: white 13px square, black border, sunken 1px bevel; checked shows a black check
  mark (Win3.1 did not fill the box). Indeterminate shows a black bar. Disabled boxes use the
  gray face and a gray check.
- Radio: white circle with black border and sunken bevel; checked shows a solid black center
  dot. Disabled uses gray face/dot.

### Switch (library extension)

No toggle switch existed in Windows 3.1. Oseras draws it as a square black-outlined sunken
track with a raised rectangular thumb; when on, the thumb slides right and a 5px navy
indicator appears in the left of the track. Treated explicitly as an interpretation.

### Range

A sunken 4px gray groove with a 11×18px raised rectangular thumb outlined in black. Native range
inputs cannot show tick marks reliably across browsers, so ticks are omitted. Slider controls
were less standardized in 3.1 applications than in later common-control libraries.

### File input

`::file-selector-button` is drawn as a 23px Win3.1 push button with pressed shift; the filename
text uses 11px system type.

### Surfaces and primitives

- Raised/recessed/well panels: 1px black border + 1px bevel; elevated panels add a hard 2px
  offset shadow.
- Divider: two-pixel etched line (`#808080` then white).

## Fidelity versus enhancements

Faithful default has square corners, black outlines, 11px text, no hover feedback and no
transitions. Optional enhancements keep the Win3.1 identity:

- `hover`: subtle brightness lift on buttons/file button; pale blue tint on editable fields;
  underlined choice labels.
- `focus`: 3px solid ring in `--os-focus-ring-color` (amplified from the 1px baseline).
- `transitions`: non-zero transitions subject to reduced-motion collapse.
- `modern-spacing`: 2.4rem targets and wider gaps.
- `modern-colors`: modern blue `#2c67ad` accent and `#a92a22` danger tokens.
- `modern-geometry`: 3px corners on controls, surfaces and slider thumbs; 2px checkbox; pill
  switch with round knob.

## Accessibility deviations and assumptions

1. **Focus visibility.** Win3.1 text fields historically showed only a caret; Oseras adds a
   visible 1px solid outline (1px offset) while keeping the dotted inner focus rectangle on
   buttons. Never optional.
2. **Invalid state** is modern, as described above.
3. **System font fallback.** The System bitmap font is not redistributed; fallback fonts change
   text metrics slightly. Weight 600 approximates the original density.
4. **Select popup, date picker, file dialog** are controlled by the browser/OS; only the closed
   control is themed.
5. **No UI sounds, icons, title bars or program icons** are recreated; the initial component
   scope is form controls, buttons and surfaces.
6. **Checkbox/radio/switch rendering in forced-colors** falls back to native system widgets
   through the shared baseline so states remain perceivable.

## Basis

- Documented Windows 3.1 system palette and Program Manager dialog/control conventions.
- Comparisons with public Win3.1 CSS studies and classic screenshots used as cross-checks for
  the 1px bevel model, black control outlines, default-button ring and System font density.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.
