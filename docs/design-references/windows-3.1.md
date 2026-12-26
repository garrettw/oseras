# Design reference: Windows 3.1

**Theme id:** `windows-3.1`
**Reference:** Microsoft Windows 3.1 (April 1992; also applies to Windows for Workgroups
3.11), default "Windows Default" color scheme at 96 DPI.
**Implementation:** `packages/oseras/src/themes/windows-3.1/{tokens,components}.css`
**Not to be confused with:** Windows 95 (2px 3D gray bevels, MS Sans Serif, Start button/taskbar),
Windows 3.0 (older icon/color conventions) or Windows NT 3.x (shares 3.1's Program Manager
controls but different window-management chrome).

## Reference summary

Windows 3.1's controls were drawn by the system from a compact palette and a black-outlined
bevel model. They are visibly squarer and heavier than Windows 95's:

| System color           | Value used | Usage                                           |
| ---------------------- | ---------- | ----------------------------------------------- |
| Button face            | `#c0c0c0`  | Buttons, dialogs, window frames                 |
| Button highlight       | `#ffffff`  | Outer top/left bevel line                       |
| Button light           | `#dfdfdf`  | Inner top/left bevel line on buttons and raised |
| Button shadow          | `#808080`  | Bottom/right bevel line, sunken inner edge      |
| Window frame / outline | `#000000`  | 1px outline around controls and windows         |
| Window / field         | `#ffffff`  | Edit fields, lists, dialog client areas         |
| Window text            | `#000000`  | Text and marks                                  |
| Highlight              | `#000080`  | Active title bars and selection                 |
| Highlight text         | `#ffffff`  | Selected text and active caption                |
| Disabled text          | `#808080`  | Disabled labels; etched with white on buttons   |
| Desktop teal           | `#008080`  | Default canvas backdrop                         |

## Typography and metrics

- The UI used the bitmap **System** font. At 96 DPI it reads as a dense **13px** face rather
  than the 11px MS Sans Serif used by Windows 95. Oseras uses a `System, MS Sans Serif, Tahoma, Arimo,
Geneva, Verdana, sans-serif` stack at 13px; labels, input text and buttons are regular
  weight, while group legends, dialog captions and error copy are bold. Monospace/fixed
  content uses the period `Fixedsys` bitmap stack (`Fixedsys, IBM Plex Mono, Courier New, Courier, monospace`).
  No Microsoft font files are bundled.
- Push button: 28px minimum height, **78px minimum width**, 3×13px padding, 1px black border,
  and a two-step inset highlight.
- Text field/select: 25px minimum height, 3×5px padding, white interior, black border, 1px
  sunken `#808080` inset.
- Textarea: 5rem minimum height, 4×5px padding.
- Checkbox: 13×13px square. Radio: 13px circle.
- Geometry is completely square: all radii are 0.

## Control treatments

### Buttons

- Gray face, 1px black outline, and a **two-step** raised highlight: 1px white then 1px
  `#dfdfdf` inset along the top/left, with a 1px `#808080` inset along the bottom/right
  (`--os-shadow-raised`).
- Pressed/active (also `.os-is-active` and `aria-pressed="true"`): the bevel collapses to a
  single 1px `#808080` inset and padding shifts the caption down-right by 1px
  (`3px 13px` → `4px 12px 2px 14px`).
- Default button (`--primary`): a 1px face-colored gap followed by a 1px black outer ring
  around the normal black outline and raised bevel, with 2px margin so the ring is not clipped.
  Captions stay black on gray — Windows 3.1 did not have blue default buttons.
- Disabled: `#808080` text with a 1px white emboss, raised bevel retained, plus a 2px
  checkerboard dither (`background-size: 2px 2px` diagonal gradients in face color) over the
  caption — the period's dithered disabled-label treatment.
- `--secondary` and `--danger` use the same gray push-button treatment (danger had no red
  convention in Win3.1). `--ghost` is a library convenience: transparent at rest, pressing
  draws a black border and sunken bevel.
- Sizes: small 22px / 12px type, large 34px, icon-only 28px square.
- Keyboard focus: 1px dotted black inner rectangle (offset -5px). Fields use an inner dotted
  focus rectangle as the visible accessibility indicator.

### Text fields, textarea and select

- White interior, 1px black border, and a single 1px `#808080` top/left inset shadow — simpler
  than the two-tone sunken field of Windows 95.
- Disabled fields use the gray face and disabled text; read-only fields are gray with black
  text, mirroring read-only edit controls of the era.
- Invalid: not a Windows 3.1 concept. Uses a dark-red (`#800000`) border/outline and bold
  dark-red error text as a modern accessibility addition.
- Select: white sunken field with a black downward triangle on the right. A native `<select>`
  cannot contain a real raised drop-down button; the arrow is a simplification, and the opened
  list is browser-drawn. **Focused selects invert to navy/white** with a 1px white inner frame
  (`inset 1px 1px #fff, inset -1px -1px #fff`) and white dotted focus outline, matching the
  period combo-box behavior; options stay black-on-white in the opened list.
- Search input: leading magnifier glyph aligned to the 13px field; password, email, number and
  date reuse the field style. Date retains the browser calendar indicator.

### Checkbox and radio

- Checkbox: white 13px square, black border, 1px `#808080` sunken inset; checked shows a black
  check mark on white (Win3.1 did not fill the box). Indeterminate shows a black bar. Disabled
  boxes use the gray face and a gray check.
- Radio: white circle with black border and 1px sunken inset; checked shows a solid black center
  dot. Disabled uses gray face/dot.
- Pressing a checkbox or radio tints its face to the gray button face.
- Selects, checkboxes and radios retain their white faces at rest; the checkerboard dither is
  reserved for disabled buttons rather than custom-painted disabled check marks.

### Switch (library extension)

No toggle switch existed in Windows 3.1. Oseras draws a 42×24px square black-outlined sunken
track with a raised rectangular thumb; when on, the thumb slides right and a 6px navy indicator
appears in the left of the track. Treated explicitly as an interpretation.

### Range

A sunken 4px gray groove with an 11×21px raised rectangular thumb outlined in black. Native
range inputs cannot show tick marks reliably across browsers, so ticks are omitted. Slider
controls were less standardized in 3.1 applications than in later common-control libraries.

### File input

`::file-selector-button` is drawn as a 28px Win3.1 push button with the same two-step bevel and
pressed shift; the filename text uses 13px system type.

### Surfaces and primitives

- Raised: black border + 1px white/shadow inset bevel on the gray face.
- Recessed: black border + 1px `#808080` inset, gray face.
- Well: white field with black border + 1px `#808080` inset.
- Elevated: raised bevel plus a hard 4px offset shadow.
- Divider: two-pixel etched line (`#808080` then white).

### Modal dialog

- Window frame: a `#cdcdcd` gray frame with asymmetric 2px/4px/4px/2px padding, a 1px black
  outer border, raised white/shadow inset bevel and a hard 4px offset shadow; backdrop is a
  neutral dark scrim. A second black border encloses the white client window inside the gray
  frame.
- Title bar: 26px high navy `#000080` bar with 1px black border top/bottom and centered
  500-weight white caption. In **faithful** mode, the title-bar control is the period
  **control/system-menu box at the left**: a 20×20px beveled gray square containing a 13×5px
  white horizontal bar with a black outline and gray lower edge. It is not a close X.
  Period behavior: **single click opens the window menu**, **double click closes the dialog**.
  Pressing collapses the box's bevel.
- System menu (`.os-dialog__menu`): revealed below the system box, a white menu with a 1px black
  border and soft `1px 1px 5px` drop shadow. Items use Win3.1 mnemonic underlines; unavailable
  window actions (Restore, Move, Size, Minimize, Maximize) are gray with a white emboss and
  disabled; **Close** is active. Hover/keyboard focus inverts the item to navy/white. Escape
  closes the menu first (returning focus to the system box) and a second Escape closes the
  dialog.
- **Modern swap**: enabling the `modern-controls` enhancement (or the `contemporary` preset)
  moves the same `.os-dialog__close` button to the **top-right** and renders a white outlined
  X glyph instead of the horizontal bar; the system menu is hidden and the button behaves as a
  single-click close control. The `modernized` preset keeps the faithful left system box, since
  it adds hover, amplified focus and modern geometry only; `contemporary` adds
  `modern-controls` on top of all other applicable modules.
- Client area: **white** body and footer outlined in black inside the gray frame — matching
  Win3.1 dialog client windows. Body padding is 18px; actions are centered with a 14px gap and
  8px/15px/15px padding, with no separator line, and use standard 78px push buttons.
- Behavior wiring is provided by the optional `@oseras/css/optional/fidelity.js` script: native `<dialog>` provides the top layer,
  backdrop, focus containment and focus return. In faithful mode the demo adds `aria-haspopup`
  and `aria-expanded`/`aria-controls`, focuses the menu, and switches to ordinary close behavior
  when `modern-controls` is active.

## Fidelity versus enhancements

Faithful default has square corners, black outlines, 13px text, no hover feedback and no
transitions. `modernized` adds hover, amplified focus and modern geometry; `contemporary`
adds all applicable modules including `modern-controls`. Optional enhancements keep the
Win3.1 identity:

- `hover`: subtle brightness lift on buttons/file button; pale blue tint on editable fields;
  underlined choice labels.
- `focus`: 4px solid ring in `--os-focus-ring-color` (amplified from the 1px baseline).
- `transitions`: non-zero transitions subject to reduced-motion collapse.
- `modern-spacing`: 2.4rem targets and wider gaps.
- `modern-colors`: modern blue `#1259b0` accent and `#a8201a` danger tokens.
- `modern-geometry`: 3px corners on controls, surfaces and slider thumbs; 2px checkbox; pill
  switch with round knob.

## Accessibility deviations and assumptions

1. **Focus visibility.** Win3.1 edit controls historically showed only a caret; Oseras draws an
   inner 1px dotted focus rectangle on fields/selects/textarea and keeps the dotted inner
   rectangle on buttons (offset -5px). Never optional.
2. **Invalid state** is modern, as described above.
3. **System font fallback.** The System bitmap font is not redistributed; fallback sans fonts
   change text metrics slightly. The 13px size reflects the period's dense System type but
   cannot reproduce the bitmap face exactly.
4. **Select popup, date picker, file dialog** are controlled by the browser/OS; only the closed
   control is themed.
5. **No UI sounds, program icons or application chrome** are recreated; the initial component
   scope is form controls, buttons, surfaces and modal dialog chrome.
6. **Checkbox/radio/switch rendering in forced-colors** falls back to native system widgets
   through the shared baseline so states remain perceivable.
7. **Dialog client color.** Dialog bodies use white client areas as in period application
   windows; message-box gray client areas and title-bar icons are not separately implemented.
8. **Faithful system-menu behavior.** The top-left box, its horizontal-bar glyph and the
   `.os-dialog__menu` styling are CSS; single-click menu, double-click close, Escape ordering and
   ARIA state synchronization are provided by the optional fidelity JavaScript. Keep the button's accessible name
   as "Window menu" in faithful mode (the demo updates it dynamically from its default
   "Close dialog" label); in `modern-controls`/contemporary mode it becomes a normal close
   button again.

## Basis

- Documented Windows 3.1 system palette and Program Manager dialog/control conventions.
- Period Windows 3.1 screenshots, interface guidelines, and public browser-based Win3.1 UI
  studies used as cross-checks for the 13px System-font scale, 78px button minimum, two-step
  highlight bevels, 25px fields, white dialog client areas, centered dialog action buttons and
  caption/close-button geometry.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.

## Extended components

Tabs use square black-outlined panes with a white active tab; progress bars are segmented navy blocks in a white sunken trough; scrollbars use 16px beveled arrow buttons; separators are two-pixel etched grooves; group boxes carry a 1px shadow/light border with a bold legend; lists and tables use the navy selection; menus and menu bars are white/face with a 1px black frame; window chrome uses a square two-pixel frame and navy title bar with the mandatory square **Control menu** box (centered dash) at top-left and optional top-right down-arrow (minimize) and/or up-arrow (maximize) beveled buttons; no close button sits at top-right. Cross-checked against [GUIdebook Windows 3.1 screenshots](https://guidebookgallery.org/screenshots/win31).
