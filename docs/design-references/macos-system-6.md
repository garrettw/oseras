# Design reference: Mac System 6

**Theme id:** `macos-system-6`
**Reference:** Apple System Software 6 (1988–1991), the final monochrome Macintosh
interface, at the compact 12px system scale used on 512×342 and larger 1-bit displays.
**Implementation:** `packages/oseras/src/themes/macos-system-6/{tokens,components}.css`
**Explicitly not:** System 7's thinner colour-era chrome, Mac OS 8/9 Platinum, or Mac OS X Aqua.

## Reference summary

System 6 is a strict 1-bit interface: white windows, black ink, rounded push buttons with
thick black outlines, square white text fields, striped active title bars, centred titles,
square close boxes and inverted pressed states. There is no bevel shading, no gradient and
no colour except for the optional desktop grey approximated here as a flat mid-grey canvas.

| Element                | Value used                                         | Notes                                                       |
| ---------------------- | -------------------------------------------------- | ----------------------------------------------------------- |
| Window/content surface | `#ffffff`                                          | Pure white 1-bit window surface                             |
| Ink / outline          | `#000000`                                          | Borders, text, title stripes and checked marks              |
| Canvas                 | `#808080`                                          | Compact approximation of a 50% black/white dithered desktop |
| Button face            | `#ffffff`, inverted to `#000000` when pressed      | White rounded button with a 2px black outline               |
| Button radius          | `6px`                                              | Pixel-stepped rounded corners of classic Mac push buttons   |
| Field surface          | `#ffffff`                                          | Square 1px black border, no inset shading                   |
| Disabled fill / text   | `#dcdcdc` / `#666`                                 | Muted monochrome treatment                                  |
| Accent / selection     | `#000000` / `#ffffff`                              | Selection and mouse-down feedback are simple inversions     |
| Focus ring             | 2px `#000000` outline, 2px offset                  | Accessibility addition; classic UI had no keyboard ring     |
| Font stack             | Chicago, Geneva, Helvetica Neue, Arial, sans-serif | Fonts are never bundled                                     |

## Typography and metrics

- 12px Chicago system UI text for menus, buttons, labels, fields, window titles and dialog
  controls; regular 400 weight labels and buttons. Geneva is only a compatibility fallback,
  not the System 6 UI face.
- Buttons: minimum width 59px, 20px height, 2px black border, 6px radius. Default buttons add
  a 1px white gap and a 3px outer black ring.
- Fields: 20px height, 2×4px padding, square 1px black border, no shadow or radius.
- Checkboxes and radios: 13px white squares/circles with 1px black outlines.
- Dialog title bar: 22px high with horizontal 1px black stripes on white and a centred title
  on a white patch; close box is a 13px square at the top-left.

## Control treatments

- **Buttons:** white face, 2px black outline, rounded 6px corners. Pressing or latching
  (`:active`, `.os-is-active`, `aria-pressed="true"`) inverts to black with white text.
  Disabled buttons keep the outline in grey with grey text. Default (`--primary`) and
  secondary buttons use the double-outline default treatment. Danger is a library extension
  expressed in monochrome as a black-filled, white-text button that inverts when pressed.
- **Ghost buttons:** borderless white buttons for modern layouts; pressing inverts to black.
- **Fields, textareas and selects:** white with a square 1px black border and no inset shadow.
  Focus-visible uses a 2px black outline. Invalid fields gain an additional 1px inset black
  ring and a light grey fill. Selects keep a small right-hand arrow and separator; disabled
  selects use grey arrow strokes. Search fields draw a black inline magnifier at the left.
- **Checkbox and radio:** square white checkbox with a black check mark; circular white radio
  with a centred black dot. Disabled checked controls use grey marks.
- **Switch:** library extension, not a System 6 control. Drawn as a square two-state track
  with a square knob and an inverted checked state in the period's 1-bit vocabulary.
- **Range:** thin 2px black track with a tall white rectangular thumb bordered in black.
- **File:** the file-selector button uses the System 6 rounded, 2px-outlined white button.
- **Surfaces and primitives:** flat white or light-grey panels with square corners and 1px
  black borders. Elevated panels use a hard 2px/3px offset black shadow rather than blur.
- **Dialog:** 2px black frame, 3px hard offset shadow, striped title bar, centred bold title
  and top-left close box. The close glyph is hidden visually in favour of the empty square
  box; its accessible name stays via `aria-label`.

## Fidelity versus enhancements

Faithful mode is intentionally static: no hover glow or transitions. The shared enhancements
remain opt-in — hover darkens buttons/choice controls and tints editable fields light gray,
transitions add 120ms timing, modern spacing enlarges targets, modern colors remap
accent/danger tokens while retaining monochrome-shaped controls, and modern geometry rounds
previously square fields. `modernized` includes hover, amplified focus and modern geometry;
`contemporary` adds transitions, spacing and colors. Focus visibility is always present at
baseline.

## Accessibility deviations and assumptions

1. **Keyboard focus** was not drawn as a visible ring on all classic controls; Oseras adds a
   2px black outline offset by 2px so keyboard focus is always visible. On dark/inverted
   surfaces a white adjacent highlight is provided by the component's own border.
2. **Danger** has no historical red; the red token is mapped to black/grey monochrome and the
   danger button uses bold inverted emphasis.
3. **Invalid** is a modern state mapped to an extra black inset ring and light grey fill so it
   remains distinguishable without colour.
4. **Desktop dither** is represented by a flat mid-grey canvas token instead of a pattern.
5. **Fonts, icons and scrollbars** are not bundled or replicated as OS assets. The magnifier,
   arrows, check mark and radio dot are inline CSS/SVG drawings.
6. **Selects** are native `<select>` controls with a CSS-drawn right-hand arrow/separator; the
   opened list is browser-drawn.

## Extended components

Extended components stay strictly 1-bit: square black-outlined tabs, a solid black progress fill in a white sunken trough, white scrollbars with black arrow boxes, 1px black separators, square group boxes, inverted black selection in lists/tables/menus/menu bars, and a 2px black window frame with a striped title bar, centered title, a single square close box at top-left and an optional top-right roll-up box (always gray on hover with no hover effect; add `.os-window__control--wide` for the elongated variant on versions/windows that used it). Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`).
