# Design reference: Mac OS 8

**Theme id:** `macos-8`
**Reference:** Apple Mac OS 8.0–8.1 (1997–1998), the first "Platinum" appearance after the
classic black-and-white System 7 era: darker gray surfaces, compact 3D controls, black-centered
radios and blue highlight color.
**Implementation:** `packages/oseras/src/themes/macos-8/{tokens,components}.css`
**Explicitly not:** System 7's white 1-bit chrome, Mac OS 8.5–9.2.2's lighter final Platinum
refinement, Mac OS X Aqua, or Windows-style bevels.

## Reference summary

Mac OS 8 replaced flat white windows with Platinum gray, introduced a more dimensional set of
controls and centered on gray surfaces with white content areas. Mac OS 8.0/8.1 is treated here
as the earlier, slightly darker and squarer Platinum expression before the Appearance Manager
refinements in Mac OS 8.5 and later 9.x. Buttons are compact rounded rectangles with a subtle
vertical gradient and 1px dark outline; default buttons add a dark double ring. Pop-up menu
controls show a dual-chevron glyph on a gray face.

| Element                | Value used                                               | Notes                                              |
| ---------------------- | -------------------------------------------------------- | -------------------------------------------------- |
| Window/content surface | `#d4d4d4`                                                | Darker early-Platinum gray                         |
| Raised button face     | `linear-gradient(180deg, #f1f1f1, #d9d9d9 52%, #bebebe)` | Compact 3D gray gradient                           |
| Button ink / border    | `#111`                                                   | 1px dark outline                                   |
| Field surface          | `#ffffff`                                                | White with 1px dark border and inset top shadow    |
| Selection / accent     | `#2f62b8` / `#ffffff`                                    | Blue highlight approximation                       |
| Danger                 | `#9e2a20` / `#f6e4e1` soft                               | Library extension; no historical red danger button |
| Disabled fill / text   | `#c9c9c9` / `#595959`                                    | Muted gray                                         |
| Pinstripe              | alternating `#e2e2e2` / `#b2b2b2` 2px lines              | Darker title-bar stripes                           |
| Font stack             | Charcoal, Geneva, Helvetica Neue, Arial, sans-serif      | Fonts are never bundled                            |

## Typography and metrics

- 12px Charcoal-first system text, regular 400 labels; bold centered dialog titles.
- Buttons: 22px height, 3×14px padding, 4px corner radius, 1px outline, subtle raised shadow.
- Fields: 22px height, 3×6px padding, 2px radius, 1px dark border, inset top shadow.
- Checkbox: 13px white square with 2px radius; radio: 13px white circle with centered black dot.
- Focus halo: 2px blue outline with 1px offset.

## Control treatments

- **Buttons:** compact gray vertical gradient with 1px dark outline, 4px radius, 1px white
  inset top highlight and a tight drop shadow. Pressing/latching moves to the darker active
  gradient with an inset shadow. Disabled buttons use `#c9c9c9` and gray border/text.
- **Default button (`--primary`):** double dark outline — an outer `#111` ring separated from
  the button border by a 1px surface-colored gap — with the standard gray face and raised
  shadow. Disabled default buttons drop the ring and margin.
- **Secondary:** identical to the regular gray button. **Danger:** library extension drawn as a
  red gradient button in the same rounded/outlined shape with white text. **Ghost:** transparent
  text-style button that darkens slightly on press.
- **Text fields, textareas and selects:** white fields with 1px `#111` border and inset top
  shadow; focus-visible adds a 2px blue outline and border tint. Disabled fields use
  `#c9c9c9`; read-only fields use `#e6e6e6`; invalid fields use soft red fill, red border and
  red inset shadow.
- **Selects:** gray pop-up button face with dual black chevrons on the right and a 1px dark
  outline, so they read as select controls rather than text fields. Disabled selects keep gray
  chevrons and a muted gradient. Invalid selects retain the dual chevrons and raised button
  form with a red-tinted gradient face.
- **Search:** square-ish 2px-radius search field with a leading magnifier glyph (the round
  search pill is reserved for later Mac OS themes).
- **Checkbox and radio:** white 13px controls with subtle inset highlight. Checkbox shows a
  black check mark; radio shows a centered black dot. Disabled variants use gray marks.
- **Switch:** library extension, not an OS 8 control; styled as a gray capsule track with a
  round knob and blue checked track.
- **Range:** 6px rounded gray track with inset shadow and a round raised gray thumb.
- **File:** `::file-selector-button` uses the 22px rounded gray push button.
- **Surfaces and primitives:** raised/recessed/well/elevated panels use early-Platinum gray
  faces, 1px dark borders and compact 2–4px radii; elevated panels use a hard 2px offset shadow.
- **Dialog:** 1px dark frame with a hard 3px offset shadow, pinstriped title bar, centered bold
  title and top-left close box.

## Fidelity versus enhancements

Native hover/transitions are off in faithful mode except the period-plausible button shading;
the shared hover/transitions modules add interaction polish when enabled. Modern spacing
enlarges control targets, modern colors remaps accent/danger tokens, and modern geometry
rounds corners further. `modernized` includes hover, amplified focus and modern geometry;
`contemporary` adds transitions, spacing and colors. Baseline focus rings remain visible.

## Accessibility deviations and assumptions

1. **Focus ring:** the 2px blue outline is an accessibility addition; classic Mac OS 8 focus
   was not consistently drawn as a ring.
2. **Early Platinum interpretation:** Mac OS 8.0/8.1 visual variants are approximated from
   period screenshots and interface descriptions. Exact gradient stops and corner radii are
   informed approximations rather than asset extractions.
3. **Radio center:** the centered black dot follows the early Platinum monochrome control
   convention; later 8.5–9 themes accent the ring/center.
4. **Invalid and danger:** modern library states. Invalid fields are red-tinted and invalid
   selects preserve their dual-chevron face.
5. **Selects:** open lists are browser-rendered; the closed control uses an inline SVG glyph.
6. **Fonts and assets:** Charcoal is not bundled; fallbacks are system sans-serif faces. All
   icons are inline SVG/CSS.

## Extended components

Early Platinum components use compact gray gradient tabs, blue gradient progress fill, beveled gray scrollbars with black arrow glyphs, etched separators/group boxes, blue `#2f62b8` list/table/menu selection, gradient table headers and a pinstriped gray window title bar with a left square close box and optional top-right gray roll-up box that stays gray but brightens on hover (`.os-window__control--wide` for elongated roll-up variants). Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`).
