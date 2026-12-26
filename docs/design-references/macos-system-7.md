# Design reference: Mac System 7

**Theme id:** `macos-system-7`
**Reference:** Apple System 7 (1991–1997), the colour-capable successor to System 6, using
its thinner 1-bit chrome with a blue highlight colour for selection and keyboard focus.
**Implementation:** `packages/oseras/src/themes/macos-system-7/{tokens,components}.css`
**Explicitly not:** System 6's thicker two-pixel controls, Mac OS 8/9 Platinum shading, or
Mac OS X Aqua.

## Reference summary

System 7 retained the classic black-and-white Macintosh control vocabulary while trimming the
heavy System 6 outlines: 1px black borders, compact rounded push buttons, square white fields,
striped active title bars and centred titles remain. Colour support arrived with System 7, so
this theme uses a restrained blue highlight for text selection, focus rings and the default
button ring while keeping chrome monochrome.

| Element                | Value used                                         | Notes                                             |
| ---------------------- | -------------------------------------------------- | ------------------------------------------------- |
| Window/content surface | `#ffffff`                                          | White window surface                              |
| Ink / outline          | `#000000`                                          | 1px borders, text, stripes and marks              |
| Canvas                 | `#808080`                                          | Flat approximation of a classic patterned desktop |
| Button face            | `#ffffff`, inverted to `#000000` when pressed      | Thin 1px outline, 4px control radius              |
| Field surface          | `#ffffff`                                          | Square 1px black border, no inset shading         |
| Disabled fill / text   | `#e0e0e0` / `#666`                                 | Muted classic treatment                           |
| Highlight              | `#2f62b8` / `#ffffff`                              | Colour-capable System 7 emphasis                  |
| Danger                 | `#9e2a20` / `#f6e4e1` soft                         | Library extension in period-flat red              |
| Focus ring             | 2px `#2f62b8` outline, 2px offset                  | Blue keyboard highlight over the 1-bit baseline   |
| Font stack             | Chicago, Geneva, Helvetica Neue, Arial, sans-serif | Fonts are never bundled                           |

## Typography and metrics

- 12px Chicago system UI text for menus, buttons, labels, fields, window titles and dialog
  controls; regular 400 labels and buttons. Geneva is only a compatibility fallback, not the
  System 7 UI face.
- Buttons: minimum width 59px, 20px height, 1px black border, 4px radius. Default buttons add
  a 1px white gap and an outer 1px black ring (margin 2px).
- Fields: 20px height, 2×4px padding, square 1px black border, no shadow.
- Checkboxes and radios: 13px white controls with 1px black outlines; checkbox has a 2px
  corner radius, radio is circular.
- Dialog title bar: 20px high, fine horizontal 1px black stripes on white, centred bold title
  on a white patch, 13px square close box at the top-left.

## Control treatments

- **Buttons:** white with a thin 1px black outline and 4px corner radius. Pressing or latching
  inverts to black with white text. Disabled buttons use grey border/text and no shadow.
  Primary/secondary buttons share the classic double-outline default treatment. Danger is a
  flat red extension with dark ink and a subtle inset pressed ring.
- **Fields and textareas:** white, square, 1px black border, no shadow. Focus-visible uses the
  blue theme outline. Read-only fields use a light grey fill; disabled fields use `#e0e0e0`
  with grey text. Invalid fields use a soft red fill, red border and 1px inset red ring.
- **Selects:** rounded 4px white/grey pop-up face with a right-hand separator, small black
  pointer triangle and the classic pop-up control shape. Disabled selects keep a grey arrow.
  Invalid selects retain the arrow and separator while receiving the soft red invalid fill.
- **Checkbox and radio:** square checkbox with black check mark (2px corner radius), circular
  radio with centred black dot. Disabled variants use grey marks.
- **Switch:** library extension drawn as a small rounded square-ish track with a square knob
  and an inverted checked state in System 7's reduced 1-bit vocabulary.
- **Range:** 2px black track and a narrow white rounded-rectangle thumb with 1px black border.
- **File:** selector button uses the 1px-outlined 4px-radius white button.
- **Surfaces and primitives:** flat white or grey panels with square corners and 1px black
  borders; elevated panels use a hard 2px offset black shadow.
- **Dialog:** 1px black frame with a 2px hard offset shadow, striped header, centred bold title
  and a 13px close box at the top-left with its glyph visually hidden but accessible.

## Fidelity versus enhancements

Faithful mode keeps the static classic Mac appearance. Hover (stronger darkening plus a pale
blue field tint) and transitions (120ms) are optional; modern spacing enlarges targets, modern
colors maps accent/danger tokens, and modern geometry rounds formerly square fields.
`modernized` includes hover, amplified focus and modern geometry; `contemporary` adds
transitions, spacing and colors. Keyboard focus remains visible at baseline.

## Accessibility deviations and assumptions

1. **Focus ring:** System 7 relied mostly on mouse interaction and did not draw a consistent
   keyboard outline on every control. Oseras uses a 2px blue outline offset 2px as an
   accessible addition.
2. **Blue highlight assumption:** System 7's default highlight colour varied with display and
   user settings; `#2f62b8` is a representative accessible blue for selection and focus.
3. **Danger and invalid:** both are modern library states; danger is a flat red extension,
   while invalid uses the danger tokens and keeps selects recognisable via their arrow.
4. **Desktop pattern:** represented by a flat mid-grey canvas token rather than a tiled image.
5. **Fonts, icons and scrollbars:** never bundled; marks, arrows and the search magnifier are
   inline CSS/SVG drawings.
6. **Selects:** native `<select>` controls with CSS-drawn arrow/separator; open lists are
   browser-rendered.

## Extended components

System 7 keeps 1px black chrome and adds the blue `#2f62b8` highlight to tabs, progress fill, list/table rows, menu selections and window controls; scrollbars remain white with black arrow boxes; window chrome keeps the striped title bar with a left square close box and optional top-right gray roll-up box (no hover effect, as in System 6/7; `.os-window__control--wide` gives the elongated variant) with a 2px hard shadow. Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`).
