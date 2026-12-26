# Design reference: OS X Yosemite

**Theme id:** `macos-yosemite`
**Reference:** Apple OS X 10.10 Yosemite (2014), the flat, translucent redesign that retired
skeuomorphic Aqua at 96 DPI: Helvetica Neue 13px UI text, white rounded push buttons, solid
blue default buttons, borderless light windows with centered titles and flat traffic-light
capsules, blue-segment pop-up controls, blue accent checks and radios, and soft blue focus
halos.
**Implementation:** `packages/oseras/src/themes/macos-yosemite/{tokens,components}.css`
**Explicitly not:** Aqua's pinstripes and glossy capsules (`macos-aqua`, `macos-leopard`),
Lion's compact square-ish buttons (`macos-lion`), macOS 11 Big Sur's rounded SF chrome
(`macos-big-sur`), or dark mode (this theme models the light appearance).

## Reference summary

Yosemite was the largest visual change to OS X since Aqua: gradients and physical metaphors
gave way to flat white controls, thin gray borders, generous hit targets, crisp blue accent
fills and translucent sidebars/toolbars. In the Oseras control set this means:

- White rounded-rectangle push buttons with a gray border and subtle top highlight; the
  default button in a dialog is solid blue with white text.
- Light gray borderless windows with a subtle title-bar gradient, centered dark title and
  flat red/yellow/green traffic-light circles on the left.
- White text fields with a light gray border and soft blue focus halo.
- White pop-up buttons with a blue right-hand chevron segment.
- Blue-filled checked checkboxes (white check) and blue radio buttons (white center dot).
- Thin gray range tracks with a white circular thumb and soft shadows.
- Helvetica Neue 13px UI typography with the open Inter fallback loaded by the playground;
  IBM Plex Mono follows Menlo/Monaco for monospace. Focus halos use the system blue.

| Element                  | Value used                                     | Notes                                            |
| ------------------------ | ---------------------------------------------- | ------------------------------------------------ |
| Window/content surface   | `#f0f0f0`                                      | Flat light Yosemite window gray                  |
| Raised button face       | `#ffffff → #f5f5f5`                            | White flat/lightly shaded push button            |
| Button border            | `#bdbdbd`                                      | 1px hairline gray                                |
| Default button           | `#44a1f7 → #1b7fe8`                            | Solid blue gradient, white text                  |
| Hover/pressed button     | `#e4e4e4 → #efefef`                            | Pressed gray fill                                |
| Field surface            | `#ffffff`                                      | 1px `#c6c6c6` border, 3px radius                 |
| Select face              | white with `#3a96f3` right chevron segment     | Blue segment with white chevrons                 |
| Selection / accent       | `#146ecf` / `#ffffff`                          | Deepened system blue for AA text contrast        |
| Checkbox / radio checked | `#44a1f7 → #1b7fe8`                            | White check / white center dot                   |
| Danger                   | `#c7362d` / `#fbe9e7` soft                     | Library extension, not a Yosemite system control |
| Title bar                | `#ededed → #d9d9d9` with `#b5b5b5` bottom edge | Centered bold-ish title, flat traffic lights     |
| Disabled fill / text     | `#ebebeb` / `#666`                             | Muted, contrast-safe disabled treatment          |
| Font stack               | Helvetica Neue, Inter, Helvetica, Arial        | Fonts never bundled; playground loads Inter      |

## Typography and metrics

- 13px Helvetica Neue-style UI text; 11px small/help.
- Push button: 22px high, 2×14px padding, 5px corner radius, 13px label.
- Text field: 22px high, 2×7px padding, 3px radius, 1px border, subtle inset top shade.
- Select: 22px high, 4px radius, 28px end padding for the blue chevron segment.
- Checkbox and radio: 14px controls with 3px checkbox radius and circular radio.
- Focus halo: 3px translucent blue outline offset 1px plus a `#4a9ff5` border tint.
- Dialog: 7px rounded corners, 28px title bar with centered title and flat traffic-light close.

## Control treatments

### Buttons

- **Regular/secondary:** white-to-`#f5f5f5` vertical face, 1px `#bdbdbd` border, 5px radius,
  inner white top highlight and subtle bottom shadow. Pressed/active uses the darker
  `#e4e4e4 → #efefef` face with an inset shade. Disabled is a pale gray face with `#666` text.
- **Primary/default:** solid blue `#44a1f7 → #1b7fe8` rounded button with white medium text,
  dark blue border and inner top highlight. Pressed darkens to `#1574d8 → #1166c2`; disabled
  becomes a pale blue button with white text.
- **Danger:** library extension in the same flat rounded shape, rendered as a red gradient
  button with white text. **Ghost:** transparent button with Yosemite link-blue text and a
  faint blue press fill.
- **Sizes:** small 18px / 11px, large 28px / 15px, icon-only 24px square.

### Fields, textarea and select

- White field with 1px `#c6c6c6` border, 3px radius and a shallow top inset shade. Height
  22px for inputs and selects; textarea 4×7px padding and 4.75rem minimum height.
- Hover darkens the border slightly; focus-visible uses a 3px soft blue halo and `#4a9ff5`
  border. Disabled uses `#ebebeb` fill/border with `#666` text. Read-only uses `#f5f5f5` fill.
- Invalid: pale red `#fbe9e7` fill, `#c7362d` border and red inset shade; focus halo shifts to
  red.
- Search: leading magnifier glyph in `#767676`, 25px start padding, 13px icon.
- **Select:** white pop-up button with a blue right-hand segment (`#3a96f3`) and white dual
  chevrons; hover darkens the blue segment, focus shows the blue halo. Disabled selects keep
  muted gray chevrons and a gray segment; invalid selects use a red-tinted left face with a
  `#d94b41` chevron segment so they remain recognisably select controls. Open lists are
  browser-rendered.
- Number width 7rem; date minimum width 10.5rem with native calendar indicator.

### Checkbox and radio

- 14px white/light-gray controls with 1px `#b9b9b9` border and inner top highlight.
- **Checked checkbox:** blue gradient fill with a white check mark; indeterminate shows a
  white bar. **Checked radio:** blue gradient circle with a white center dot.
- Disabled: gray face/border, pale blue checked fills with white marks, gray labels via
  `:has(:disabled)`.
- Focus uses the shared 3px blue halo. Native forced-colors mode falls back to system widgets.

### Switch (library extension)

Yosemite had no standard macOS switch control in the AppKit sense. The theme styles the
library switch as a 38×22px pill with a light gray track, a white circular knob and a blue
checked track in Yosemite's flat vocabulary. Documented as an extension, not a historical claim.

### Range

- Track: 4px `#d0d0d0` pill with a subtle inset shade.
- Thumb: 18px white/light-gray circular thumb with a 1px `#b9b9b9` border and soft shadow.
  Disabled fades to 55%. The left-of-thumb blue fill is drawn by the optional fidelity script
  via `--os-range-progress`; without JS the track stays plain (native CSS range inputs expose no
  standard cross-browser fill pseudo-element). Documented simplification.

### File

`::file-selector-button` is styled as the 22px white rounded Yosemite push button. Pressing
uses the gray pressed face; disabled uses the pale disabled face.

### Surfaces and primitives

- `os-raised`: white-to-`#f5f5f5` button face, `#bdbdbd` border, 5px radius, subtle shadow.
- `os-recessed`: `#e9e9e9 → #f1f1f1` fill, `#d2d2d2` border, 3px radius, inset shade.
- `os-well`: white field, `#c6c6c6` border, 3px radius, inset shade.
- `os-elevated`: near-white `#fafafa` panel, `#c2c2c2` border, 5px radius, soft multi-layer
  shadow (Yosemite's larger diffused window shadow).
- Divider: 1px `#d2d2d2` hairline with no bevel highlight; vertical variant mirrors it.

### Modal dialog chrome

The Yosemite dialog is a rounded 7px light window with a subtle gray gradient title bar,
centered 13px semibold title, 1px `#b5b5b5` bottom edge and a flat 12px red traffic-light
close button at the top-left (glyph hidden visually, accessible label preserved). The body
and footer sit on flat `#f0f0f0` with a light footer divider; the backdrop is a neutral dark
scrim (`rgb(0 0 0 / 28%)`). Native `<dialog>` supplies top layer, focus trap and Escape.

## Fidelity versus enhancements

Faithful mode uses Yosemite's flat appearance; hover feedback and transitions are optional
enhancement modules. `modernized` adds hover, amplified focus and transitions;
`contemporary` adds `modern-spacing` (larger controls/gaps), `modern-colors` (accent/danger
tokens) and `modern-geometry` (corner radius tokens). Baseline focus rings are always visible
independent of the focus enhancement.

## Accessibility deviations, assumptions and simplifications

1. **Accent contrast.** The visible system blue of Yosemite (`#007aff`) is too light for small
   white text at AA; the solid accent/selection token is deepened to `#146ecf` (white contrast
   > 5:1). Gradient buttons are reviewed manually and use white text on medium/dark blue stops.
2. **Focus halo.** The 3px blue outline/halo is retained as a baseline accessibility indicator
   even in faithful mode; the period UI primarily showed keyboard focus via the halo and
   control borders.
3. **Invalid state and danger** are modern library additions; Yosemite had no native red
   validation field or destructive push button.
4. **Switch and range fill** are documented extensions/simplifications.
5. **Dialog chrome** uses CSS gradients for the titlebar and traffic-light close; no OS
   screenshots, fonts, icons or other Apple assets are bundled. The close glyph is hidden in
   favor of the flat red circle while `aria-label="Close dialog"` remains.
6. **Selects and date pickers** have browser-drawn open lists/panels; only the closed select
   is styled. The blue chevron segment is drawn with layered CSS gradients and an inline SVG.
7. **No dark mode** is implemented in this light theme; the tokens target Yosemite's light
   appearance.

## Basis

- Apple OS X Human Interface Guidelines (Yosemite-era archived edition): push button
  white/default-blue distinction, flat traffic-light title bars, 13px Helvetica Neue UI type,
  white rounded fields, blue-segment pop-up buttons, blue checkbox/radio examples, slider and
  search field treatments.
- Period Yosemite screenshots and Finder window captures used to confirm light gray window
  surfaces, titlebar proportions and traffic-light placement.
- Oseras' earlier Mac themes used as structural baseline for complete component coverage.
  No Apple assets, fonts, icons or screenshots are bundled or redistributed.

## Extended components

Yosemite components are flat and airy: borderless tab strip with a white active tab, slim blue rounded progress fill, overlay thin scrollbar thumbs, hairline separators/group boxes, white list/table surfaces with blue selection, translucent white menus and a borderless rounded window with centered title and top-left round traffic lights in **close, minimize, full screen** order (close mandatory; others optional; all brighten on hover). Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`) and Yosemite HIG conventions.
