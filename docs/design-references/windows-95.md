# Design reference: Windows 95

**Theme id:** `windows-95`
**Reference:** Microsoft Windows 95 (RTM, August 1995; Windows 4.00.950), "Chicago" user
interface, standard 3D gray color scheme, 96 DPI.
**Implementation:** `packages/oseras/src/themes/windows-95/{tokens,components}.css`
**Not to be confused with:** Windows 98/2000 (similar 3D gray but slightly different gradients
and active title bar treatment), Windows Classic with later themes, or Windows 3.x (different
font metrics and control heights).

## Reference summary

Windows 95 introduced the taskbar, Start button and a flatter, bevel-driven look that replaced
Windows 3.1's more ornate proportional borders. UI was assembled from a small system palette
and 1px bevel drawing primitives, with 2px bevels on larger controls.

| System color       | Hex       | Usage                                            |
| ------------------ | --------- | ------------------------------------------------ |
| Button face        | `#c0c0c0` | Buttons, dialogs, menu bar, scrollbars           |
| Button highlight   | `#dfdfdf` | Inner top/left bevel highlight                   |
| Button light       | `#ffffff` | Outer top/left bevel highlight, field light edge |
| Button shadow      | `#808080` | Outer bottom/right bevel shadow                  |
| Button dark shadow | `#0a0a0a` | Inner bottom/right bevel shadow                  |
| Window / field     | `#ffffff` | Text fields, list backgrounds                    |
| Window text        | `#000000` | Text and marks                                   |
| Navy highlight     | `#000080` | Selection background                             |
| Highlight text     | `#ffffff` | Selected text                                    |
| Desktop teal       | `#008080` | Default desktop background                       |
| Disabled text      | `#808080` | Disabled labels/button text with white emboss    |

## Typography and metrics

- System UI font: **MS Sans Serif** at 11px (bitmap font at 96 DPI), fallback `Microsoft Sans
Serif, Tahoma, Arimo, Geneva, Verdana, sans-serif`. Monospace uses `Fixedsys, IBM Plex Mono,
Courier New, Courier, monospace`. (No font files are bundled.)
- Label weight regular (400); group/legend labels bold.
- Standard push button: 23px high, minimum ~75px wide, 4px/12px padding, 11px text.
- Text field: 23px high, 3px/4px padding, 1px inner margin around the sunken border.
- Checkbox: 13×13px square; radio: 12–13px circle.
- Dialog/control spacing is dense: 3–4px gaps between label and field, 4px between controls.

## Control treatments

### Buttons

- Face `#c0c0c0`; no solid border. The 2px bevel is drawn with four inset edges:
  outer top/left `#ffffff`, outer bottom/right `#0a0a0a`, inner top/left `#dfdfdf`, inner
  bottom/right `#808080` (implemented as `box-shadow` inset layers).
- Pressed/active: bevel reverses to sunken (outer top/left dark, bottom/right light) and the
  label shifts 1px right and 1px down. The CSS shifts padding rather than translating the
  element so layout does not reflow.
- **Default button** (primary): normal raised button plus a 1px black outer ring around the
  entire button. This matches the Win95 convention that Enter activates the default button.
  Implemented via `box-shadow: 0 0 0 1px #000, …` and 1px margin so the ring is not clipped.
- Disabled: text `#808080` with a 1px white text-shadow emboss; the bevel remains raised but the
  label appears etched. No hover response (faithful default).
- Keyboard focus: 1px dotted black rectangle inset 4px from the button edge (`outline: 1px
dotted #000; outline-offset: -4px`). This is the historical Win95 focus cue.
- Theme-specific hierarchy: Win95 has no blue primary button. `--primary` is the default button;
  `--secondary`, `--danger` and default all share the gray face (danger does not get red).
  `--ghost` (flat transparent) is a library convenience for toolbars/menus, not a Win95 push
  button; it presses into the normal raised/sunken face.

### Text fields, textarea, select

- White (`#ffffff`) field with a 2px sunken bevel: outer top/left `#808080`, outer bottom/right
  `#ffffff`, inner top/left `#0a0a0a`, inner bottom/right `#dfdfdf`.
- No rounded corners, no outline/focus ring historically (see **Accessibility deviations**).
- Disabled: face gray `#c0c0c0`, disabled text `#808080` with a 1px white emboss shadow, same
  sunken bevel.
- Read-only: gray `#c0c0c0` background with black text, same sunken bevel (matches Win95 edit
  controls with `ES_READONLY` which were grayed in many dialogs).
- Invalid: no historical Win95 form validation state. The recreation keeps the sunken field and
  adds a 1px `#800000` outline; error text is bold `#800000`. This is an explicitly modern
  addition to make invalid state visible and accessible.
- Select: white sunken field with a small black downward triangle at the right. Win95's real
  combo box had a 16px square 3D push button on the right; a native `<select>` cannot contain a
  real element there, so the dropdown button is simplified to an arrow indicator. The opened
  list is rendered by the browser/OS and follows the native popup, not the theme.

### Checkbox and radio

- Checkbox: 13×13px, white face, sunken Win95 bevel. Checked shows a black check mark drawn on
  the white face (the box is not filled with navy). Indeterminate shows a black horizontal dash.
  Disabled: face gray, gray check or no mark.
- Radio: 12–13px white circle with a sunken bevel; checked draws a solid black dot in the
  center. Disabled: face gray with gray dot.

### Switch (library extension)

Switch toggles did not exist in Windows 95. Oseras renders them with Win95 primitives: a sunken
square recessed track, a raised beveled rectangular thumb that slides to the right when on, and
a navy vertical indicator in the left of the track for the on state. This is an interpretation,
not a historical control.

### Range

Sliders in Win95 used a sunken 4px groove and an 11×20px raised rectangular thumb with bevels
(plus optional tick marks). The recreation styles the WebKit/Firefox track as a 4px sunken gray
groove and the thumb as an 11×20px raised rectangle. Tick marks are not drawn (varies by app and
native range inputs cannot easily align ticks cross-browser).

### File input

No direct Win95 web control exists; the `::file-selector-button` is drawn as a standard 23px
Win95 push button with pressed shift, and the filename text uses 11px system type.

### Surfaces and primitives

- `os-raised`: raised 2px bevel, gray face.
- `os-recessed`: sunken 2px bevel, gray face.
- `os-well`: white sunken field.
- `os-elevated`: raised panel with a soft black offset shadow (Win95 tooltips/menus used a
  1px black border and shadow rather than blur; approximated with bevel + 2px offset shadow).
- Divider: etched groove (shadow line + white line).

## Historical behavior vs. modernization

Faithful default: no hover feedback, no transitions, square geometry, 11px bitmap-sized type,
dense spacing. `modernized` adds hover, amplified focus, transitions and modern geometry;
`contemporary` adds all applicable modules. All optional enhancements work without changing
the Win95 identity:

- `hover`: brightness lift on buttons/file button; light blue tint on editable fields
  (`#f0f5fc`); underline on choice labels.
- `focus`: 4px solid ring in the focus color replaces the dotted inset rectangle (amplified).
- `transitions`: transitions become non-zero; reduced-motion still collapses them.
- `modern-spacing`: 2.4rem minimum target height, more padding, larger gaps.
- `modern-colors`: accent becomes `#1259b0`, danger `#a8201a`, selection matches.
- `modern-geometry`: buttons/fields/surfaces/checkbox/thumb get 3–4px rounded corners; switch
  becomes pill-shaped.

## Accessibility deviations (documented compromises)

1. **Focus visibility.** Historical Win95 text fields and selects showed only the caret; many
   dialogs relied on the dotted rectangle only on buttons. Oseras always adds a visible 1px
   focus outline: dotted black on buttons (historical), solid black 1px outline (1px offset) on
   inputs/textareas/selects. The optional `focus` enhancement widens it.
2. **Invalid state.** Not part of Win95. Added as a dark red outline plus bold dark red message
   as described above.
3. **Disabled select/file controls** keep `not-allowed` cursor and disabled text; native
   disabled behavior is retained.
4. **Text scaling.** Fonts are sized in px to match the 11px bitmap era; browser zoom and
   text-only zoom still apply. If a user's minimum font size is larger, the layout tolerates
   growth because heights are min-heights or explicit 23px with content padding; fields grow
   with text.
5. **Select popup and date picker.** OS-rendered; see README limitations.

## References consulted / basis

- Microsoft Windows 95 system palette and classic 3D gray scheme (well-documented: `#c0c0c0`,
  `#ffffff`, `#dfdfdf`, `#808080`, `#0a0a0a`, `#000080`, `#008080`).
- Windows 95 HIG / "Windows Interface Guidelines for Software Design" (button metrics, 96 DPI
  system font, default-button ring, focus rectangle conventions).
- Public classic-Windows CSS recreations and period screenshots as a cross-check for the bevel
  box-shadow ordering convention (`inset -1px -1px #0a0a0a, inset 1px 1px #fff,
inset -2px -2px #808080, inset 2px 2px #dfdfdf`).
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.

### Modal dialog

The dialog uses a 3px gray beveled window frame with a navy title bar, left-aligned bold caption,
2px title-bar padding and a 20×18px raised close button offset by 2px. The body and footer share
the gray face without a separator line. This is the faithful period control layout; keep the
focus rectangle and accessible field outlines on top of it.

## Known simplifications

- The dropdown button on `<select>` is an arrow indicator rather than a full 3D button.
- Tick marks on sliders and focus rectangles on native radio/checkbox labels are not drawn.
- Menu/title bar chrome is not part of the initial component scope.
- Fonts fall back to Tahoma/Verdana/system sans when MS Sans Serif is unavailable (e.g., Linux),
  which changes text width and button proportions slightly.

## Extended components

Tabs and panel borders follow the 3D gray bevel family; progress bars use segmented navy blocks; scrollbars use 16px beveled arrow buttons over a 2px checker track; separators are two-pixel etched lines; group boxes are etched borders around a bold legend; lists/tables use navy selection; menus and menu bars are face-gray with navy highlights; window chrome has a 3px beveled frame, navy title bar and 20×18 caption buttons at top-right in **minimize, maximize, close** order (only close is mandatory; optional buttons may be omitted). Cross-checked against [GUIdebook Windows 95 screenshots](https://guidebookgallery.org/screenshots/win95).
