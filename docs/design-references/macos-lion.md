# Design reference: Mac OS X Lion

**Theme id:** `macos-lion`
**Reference:** Apple Mac OS X 10.7 Lion (July 2011), the "back to the Mac" release that carried
iOS-influenced restraint into Aqua. The UI remained recognisably Aqua — Lucida Grande 13px
text, blue accents, glossy-ish push buttons and blue focus rings — but the bulbous capsule
gloss of early Aqua/Leopard gave way to **rounded-rectangle buttons**, flatter gradients,
cooler gray chrome and tighter, more uniform control styling.
**Implementation:** `packages/oseras/src/themes/macos-lion/{tokens,components}.css`
**Deliberately not:** Mac OS X 10.6 Leopard (glossy capsule buttons, heavier shine line),
OS X 10.10 Yosemite and later flat design (Helvetica Neue/San Francisco, flat buttons), or
Windows/Linux themes.

## Historical position and visual differences

Lion was a transitional visual style. Its push buttons were no longer full pills; they became
rounded rectangles with roughly 5px corners and a softer, less mirror-like vertical gradient.
Default buttons stayed blue with white bold labels, but with a simpler gradient and less glass
sheen. Chrome shifted slightly cooler and darker, and shadows remained soft but tighter.
Lion also introduced behaviours (full-screen windows, autosave/versions, overlay scrollbars,
Launchpad/Mission Control) that live outside this component scope; the theme captures the
control and window vocabulary relevant to Oseras' form/button/dialog set.

Key differences from `macos-leopard`:

| Aspect                 | Leopard                                       | Lion                                           |
| ---------------------- | --------------------------------------------- | ---------------------------------------------- |
| Push button silhouette | Full capsule (999px radius)                   | Rounded rectangle (5px radius)                 |
| Blue default button    | Two-layer glass with hard white shine break   | Simpler blue gradient + inner top highlight    |
| Silver button          | Glossy white → silver with hard shade break   | Flatter white → silver gradient                |
| Chrome/surface tone    | Warmer light gray `#e6e6e6`                   | Cooler gray `#e9e9e9`                          |
| Title bar/dialog       | Glossy bright silver gradient, 7px top radius | Flatter medium-silver gradient, 5px top radius |
| Close button           | 14px glossy red sphere                        | 12px flatter red circle                        |
| Focus ring             | 3px soft translucent halo                     | 2px crisper blue outline, 2px offset           |
| Slider track/thumb     | 6px blue-gray track, 16px glossy thumb        | 5px neutral track, 15px flatter thumb          |

## Palette

| Token / element    | Value                             | Notes                                 |
| ------------------ | --------------------------------- | ------------------------------------- |
| Window surface     | `#e9e9e9`                         | Cooler neutral chrome                 |
| Raised surface     | `#f8f8f8`                         | Panels/cards                          |
| Recessed surface   | `#d7d7d7`                         | Wells                                 |
| Field              | `#ffffff`                         | Inputs                                |
| Text               | `#111111`                         | High-contrast near-black              |
| Muted text         | `#444444`                         | Help text                             |
| Accent             | `#2b6fd0`                         | White-on-accent above 5:1             |
| Accent strong      | `#1c57ae`                         | Pressed blue                          |
| Selection          | `#2b6fd0` / white                 | Solid blue selection                  |
| Danger (extension) | `#b8281f`                         | Red gradient button, library addition |
| Edges              | `#9e9e9e` / `#676767` / `#4b4b4b` | Cool neutral grays                    |
| Canvas             | `#5f6c7b`                         | Slate blue-gray desktop reference     |

## Typography and metrics

- `Lucida Grande, Inter, Helvetica Neue, Helvetica, Arial, sans-serif` at 13px (11px small/help);
  Menlo with IBM Plex Mono fallback for monospace.
  No Apple fonts are bundled.
- Push button: 22px high, 2×14px padding, **5px corner radius**, 13px medium label.
- Text field: 22px high, 2×7px padding, 3px radius, 1px `#a0a0a0` border.
- Checkbox 14px (3px radius); radio 14px circle.
- Select: 22px high, 5px radius, double blue chevrons at right.
- Focus ring: 2px `#2d7de0`, 2px offset.

## Control treatments

### Buttons

- **Regular/secondary:** white → `#f4f4f4` → `#dedede` vertical gradient, 5px radius, 1px
  `#707070` border, inner white top highlight and a single 1px shadow. Pressed sinks into a
  darker silver gradient with inset shadow.
- **Primary:** blue gradient (`#74b7f4 → #398ce6 → #1c68cd`), 5px radius, dark blue border,
  inset top highlight, bold white label with subtle dark text-shadow. Pressed uses a deeper
  blue gradient and inset shadow. No separate glass sheen layer — flatter than Leopard.
- **Danger:** library extension: red gradient rounded rectangle with white bold label.
- **Ghost:** borderless blue text button; pressing adds a faint blue wash.
- **Disabled:** flat pale silver gradient, muted label, no shadow; disabled primary uses a
  desaturated blue gradient.
- Sizes: 18px small, 29px large, 24px icon-only.
- Keyboard focus: shared 2px solid `#2d7de0` ring with 2px offset.

### Fields, textarea and select

- White field, 3px radius, 1px `#a0a0a0` border, inset shadow. Focus-visible adds a 2px
  `rgb(45 125 224 / 62%)` outline and `#3b8be8` border.
- Disabled: `#e4e4e4` fill, `#c0c0c0` border, no shadow. Read-only: `#efefef` fill, softer
  border and inset shadow.
- Invalid: `#fae7e5` fill, `#b8281f` border and inset red shadow (modern addition). Invalid
  selects keep their rounded-face gradient and dual-chevron arrow with a red-tinted fill so
  they remain visually distinct from invalid text fields.
- Search: leading magnifier glyph; number/date reuse field styling.
- Select: rounded rectangle with silver gradient face, 5px radius, blue dual-chevron inline SVG
  on the right. Disabled select uses muted arrow and disabled gradient. Open popup list is
  native/browser-rendered.

### Checkbox and radio

- Unchecked: 14px silver-white gradient, 3px radius / circle, `#868686` border, inset shadow.
- Checked checkbox: flatter blue gradient fill (`#5da7f0 → #2f7fe0 → #1c63c6`) with white
  inline-SVG check mark.
- Checked radio: same blue gradient with a white center dot.
- Disabled states use `#e4e4e4`, `#b9b9b9` border, faded blue when checked.
- Focus uses the shared 2px blue ring.

### Switch (library extension)

No native Mac toggle switch was standard in Lion; Oseras draws a 38×21px pill with a silver
inset track and white circular knob. Checked fills with the Lion blue gradient. Explicitly a
library extension, flatter than Leopard's counterpart.

### Range

5px silver-gray track groove with inset shadow and a 15px white/silver circular thumb. The
filled left portion is drawn by the optional fidelity script (`--os-range-progress`); CSS-only
falls back to the plain groove.

### File

`::file-selector-button` is a 22px Lion rounded-rectangle silver button with pressed state;
filename text uses 13px Lucida Grande metrics.

### Surfaces and primitives

- `.os-raised`: flatter silver gradient, 5px radius, 1px border, inner top highlight + 1px
  shadow.
- `.os-recessed`: darker gray gradient, 3px radius, inset shadow.
- `.os-well`: white with inset shadow and 3px radius.
- `.os-elevated`: light gray gradient, 5px radius, soft 10px/28px shadow.
- `.os-divider`: 1px gray line + 1px white highlight.

### Modal dialog chrome

Lion's dialog is a squarer 5px-top-rounded window with a **flatter medium-silver gradient
title bar**, centered 600-weight 13px title with subtle white text-shadow, and a smaller 12px
red close circle on the left. Body is a light gray gradient, footer a slightly darker cool
gray gradient; drop shadow is soft but tighter than Leopard's. Backdrop is neutral dark
scrim (`rgb(0 0 0 / 36%)`).

## Fidelity versus enhancements

Faithful default uses 13px Lucida Grande metrics, 5px rounded-rectangle controls, 2px focus
rings, no optional hover and no transitions. `modernized` adds hover, amplified focus and
transitions; `contemporary` adds spacing, colors and geometry. Optional modules:

- `hover`: brightness lift on buttons/file button, `#f7fbff` field tint, underline on choice
  labels.
- `focus`: amplifies focus to a 4px solid ring offset 2px.
- `transitions`: 110ms transitions, collapsed under reduced-motion.
- `modern-spacing`: 2.4rem controls and wider gaps.
- `modern-colors`: contemporary `#1259b0` accent / `#a8201a` danger tokens.
- `modern-geometry`: panel radius 8px, field radius 5px, control radius 8px, checkbox 4px —
  still rounded rectangles, never capsules.

## Accessibility notes and assumptions

1. **White-on-blue primary labels** are bold 13px with text-shadow over a gradient. Axe flags
   gradients for manual review; the solid accent token `#2b6fd0` is used for badges, links and
   focus emphasis and provides white-on-blue contrast above 5:1. Recheck if gradient stops
   change.
2. **Focus ring** is 2px solid blue with 2px offset in the baseline token set and is always
   visible regardless of the optional `focus` enhancement.
3. **Invalid state** is modern (pale red fill + red border/shadow), not a Lion-era control
   state.
4. **Switch** is documented as an extension; **range fill** is supplied by the optional fidelity script.
5. **Lion vs. Leopard structure** is documented above; treat the squared push-button
   geometry and flatter gradients as the defining Lion identity in this scope. Exact control
   heights and gradient stops are informed approximations from period screenshots; no Apple
   assets/fonts/icons are bundled or redistributed.
6. **Inter / Helvetica Neue fallbacks** follow Lucida Grande in the font stack; Lion still
   used Lucida Grande as the primary UI face in this reference.

## Basis

- Apple Human Interface Guidelines for Mac OS X 10.7 Lion (push buttons, focus rings, 13px
  Lucida Grande metrics).
- Period OS X Lion screenshots and UI retrospectives describing the shift from capsule gloss to
  rounded-rectangle buttons and cooler, flatter chrome.
- Oseras' own `macos-leopard` and `macos-aqua` implementations used as structural
  baselines, then re-themed independently for Lion geometry and palette.

## Extended components

Lion flattens the Aqua language: squared rounded-rectangle tabs with white active states, blue gradient progress fill, overlay-style thin gray scrollbars with no arrow buttons, light gray group boxes/menus, blue list/table selection and a compact gray window bar with top-left round traffic lights in **close, minimize, full screen** order (close mandatory; others optional; all brighten on hover). Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`) and Lion HIG notes.
