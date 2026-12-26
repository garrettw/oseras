# Design reference: macOS Big Sur

**Theme id:** `macos-big-sur`
**Reference:** Apple macOS 11 Big Sur (2020), the largest Mac UI overhaul since Aqua: San
Francisco (SF Pro) 13px UI text, rounded 10px light windows, compact flat traffic-light controls,
white rounded buttons with a blue default button, blue-segment pop-up controls, blue accent
checks and radios, compact native-style switch and a lighter, softer chrome hierarchy.
**Implementation:** `packages/oseras/src/themes/macos-big-sur/{tokens,components}.css`
**Explicitly not:** Yosemite/Catalina's thinner square-ish controls (`macos-yosemite`),
Aqua's glossy capsules (`macos-aqua`), dark mode, or macOS Ventura's System Settings layout.

## Reference summary

Big Sur unified and rounded the Mac interface: windows gained larger corner radii and lighter
surfaces, toolbars and sidebars became more translucent-feeling, controls became slightly
taller and rounder, and Apple's San Francisco typography (introduced in OS X El Capitan 10.11
and refined as SF Pro) remained the system face. The theme models the light appearance at
96 DPI with CSS gradients, borders and inline SVG glyphs — no bitmaps, blur filters requiring
GPU support, or bundled Apple assets.

| Element                  | Value used                                                | Notes                                                        |
| ------------------------ | --------------------------------------------------------- | ------------------------------------------------------------ |
| Window/content surface   | `#f2f2f2`                                                 | Light Big Sur window gray                                    |
| Raised button face       | `#ffffff → #f2f2f2`                                       | White rounded push button                                    |
| Button border            | `#c4c4c4`                                                 | Soft 1px hairline                                            |
| Default button           | `#3fa3ff → #0a7af0`                                       | Solid blue rounded button, white text                        |
| Field surface            | `#ffffff`                                                 | 24px high, 5px radius, `#c8c8c8` border                      |
| Select face              | white with `#1e85f5` right chevron segment                | Blue segment with white chevrons                             |
| Selection / accent       | `#0f6fd6` / `#ffffff`                                     | Deepened system blue for AA text contrast                    |
| Checkbox / radio checked | `#3fa3ff → #0a7af0`                                       | White check / white center dot                               |
| Switch                   | 34×20px pill, `#e3e3e3` off / blue gradient on            | Native Big Sur-style compact switch                          |
| Danger                   | `#c9302c` / `#fbe9e7` soft                                | Library extension, not a native AppKit control               |
| Title bar                | `#f7f7f7 → #ececec` with soft bottom border               | 10px rounded window frame, centered title                    |
| Disabled fill / text     | `#ebebeb` / `#666`                                        | Muted, contrast-safe disabled treatment                      |
| Font stack               | -apple-system, SF Pro Text, SF Pro, Inter, Helvetica Neue | System face (San Francisco); playground loads Inter fallback |

## Typography and metrics

- San Francisco system stack at 13px with Inter fallback loaded by the playground; 11px
  small/help text; IBM Plex Mono follows SF Mono/Menlo/Monaco for monospace.
- Push button: 24px high, 3×14px padding, 6px corner radius, 13px label.
- Text field: 24px high, 3×8px padding, 5px radius, 1px border, subtle inset top shade.
- Select: 24px high, 5px radius, 30px end padding for the blue chevron segment.
- Checkbox and radio: 15px controls with 4px checkbox radius and circular radio.
- Focus halo: 3px translucent blue outline offset 1px plus `#4a9ff5` border tint.
- Dialog: 10px rounded corners, 34px title bar with centered title and compact flat red close.

## Control treatments

### Buttons

- **Regular/secondary:** white-to-`#f2f2f2` rounded 6px face with `#c4c4c4` border, inner
  white highlight and subtle bottom shadow. Pressed/active moves to `#e3e3e3 → #ededed` with
  inset shade; disabled is pale gray with `#666` text.
- **Primary/default:** solid blue `#3fa3ff → #0a7af0` rounded button with white medium text,
  `#0a6ad6` border and inner highlight. Pressed darkens to `#0b70dd → #075ec0`; disabled is
  pale blue with white text.
- **Danger:** library extension in the same rounded Aero-free flat style with red gradient and
  white text. **Ghost:** transparent button with Big Sur link-blue text and faint blue press
  fill.
- **Sizes:** small 20px / 11px, large 30px / 15px, icon-only 26px square.

### Fields, textarea and select

- White field with 1px `#c8c8c8` border, 5px radius and subtle inset top shade. Height 24px
  for inputs/selects; textarea 4×8px padding and 5rem minimum height.
- Hover darkens the border; focus-visible adds the 3px soft blue halo and `#4a9ff5` border.
  Disabled uses `#ebebeb`; read-only uses `#f7f7f7`; invalid uses pale red `#fbe9e7` fill and
  `#c9302c` border/inset shade with a red focus halo.
- Search: leading magnifier glyph in `#6e6e6e`, 26px start padding, 14px icon.
- **Select:** white rounded 5px pop-up button with a solid blue right-hand segment
  (`#1e85f5`) and white dual chevrons. Hover deepens the segment, focus adds the blue halo.
  Disabled selects keep muted gray chevrons and a gray segment; invalid selects use a
  red-tinted face with a `#d94b41` chevron segment, preserving the pop-up form. Open lists are
  browser-rendered.
- Number width 7rem; date minimum width 10.5rem with native calendar indicator.

### Checkbox and radio

- 15px white/light-gray controls with 1px `#c2c2c2` border and subtle inner highlight;
  checkbox radius 4px, radio circular.
- **Checked checkbox:** blue gradient fill with a white check mark; indeterminate shows a
  white bar. **Checked radio:** blue gradient circle with a white center dot.
- Disabled: flat gray face/border, pale blue checked fill with white mark, gray label text.

### Switch (native Big Sur compact pill)

Big Sur has a compact native switch: a 34×20px pill with `#e3e3e3` off track and a white
circular knob. When on, the track becomes the accent blue gradient and the knob slides right.
Disabled fades to 55% opacity. This models the light appearance.

### Range

- Track: 4px `#d2d2d2` pill with subtle inset shade.
- Thumb: 20px white/light-gray circular thumb with 1px `#bcbcbc` border and soft shadow.
  Disabled fades to 55%. The left-of-thumb blue fill is drawn by the optional fidelity script
  via `--os-range-progress`; without JS the track stays plain (native range inputs lack a
  standard cross-browser CSS fill). Documented simplification.

### File

`::file-selector-button` is styled as the 24px white rounded Big Sur push button. Pressing
uses the gray pressed face; disabled uses the pale disabled face.

### Surfaces and primitives

- `os-raised`: white-to-`#f2f2f2` face, `#c4c4c4` border, 8px radius, subtle shadow.
- `os-recessed`: light gray gradient, `#d5d5d5` border, 5px radius, inset shade.
- `os-well`: white field, `#c8c8c8` border, 5px radius, inset shade.
- `os-elevated`: near-white `#fbfbfb` panel, `#c8c8c8` border, 8px radius, large soft
  multi-layer shadow.
- Divider: 1px `#d5d5d5` hairline with no bevel; vertical variant mirrors it.

### Modal dialog chrome

The Big Sur dialog is a rounded 10px light window with a subtle `#f7f7f7 → #ececec` title bar,
centered 13px semibold title, soft 1px bottom border, inner top highlight and a compact 13px
flat red traffic-light close button at the top-left (glyph hidden visually, accessible label
preserved). Body and footer use `#f2f2f2` with a light footer divider and rounded bottom
corners; the backdrop is a neutral dark scrim (`rgb(0 0 0 / 28%)`). Native `<dialog>` provides
top layer, focus trap and Escape.

## Fidelity versus enhancements

Faithful mode uses Big Sur's light flat appearance; hover feedback and transitions are
optional modules. `modernized` adds hover, amplified focus and transitions; `contemporary`
adds `modern-spacing` (larger controls/gaps), `modern-colors` (accent/danger tokens) and
`modern-geometry` (radius tokens). Baseline focus rings always remain
visible.

## Accessibility deviations, assumptions and simplifications

1. **Accent contrast.** Big Sur's bright system blue is deepened to `#0f6fd6` for white text
   on accent badges at AA; default button gradients use white medium text on darker blue
   stops and are reviewed manually.
2. **Focus halo.** The 3px soft blue halo remains a baseline accessibility addition in
   faithful mode.
3. **Invalid state and danger** are modern library additions; Big Sur had no native red
   validation field or destructive push button style.
4. **Range fill** is supplied by the optional fidelity script; CSS-only fallback leaves the
   groove plain. The switch is modeled from Big Sur's compact native pill.
5. **Translucency is simulated with light gradients**, not real backdrop blur; no Apple
   screenshots, fonts, icons or other assets are bundled. The close glyph is hidden in favor
   of the flat red traffic-light circle while `aria-label="Close dialog"` remains.
6. **Selects, date pickers and dialogs** use CSS arrays and inline SVG glyphs; open lists and
   date panels remain browser-drawn. No dark mode is implemented in this light theme.

## Basis

- Apple macOS Big Sur Human Interface Guidelines (archived 2021 edition): push-button
  default/cancel treatment, light window anatomy and traffic lights, checkbox/radio examples,
  blue-segment pop-up buttons, text fields, sliders and the compact native switch.
- Period macOS Big Sur desktop and app-window screenshots used to confirm light gray window
  surfaces, rounded corners, centered titles and control proportions.
- Oseras' earlier flat Mac theme (`macos-yosemite`) used as structural baseline, reworked for
  Big Sur's San Francisco typography, 24px controls, 10px rounded windows, blue-segment
  selects and compact switch. No Apple assets are redistributed.

## Extended components

Big Sur carries the rounded light chrome further: rounded tab strip, slim blue progress fill, overlay scrollbar thumbs, rounded group boxes/lists/menus, blue selection and a 12px rounded borderless window with compact top-left traffic lights in **close, minimize, full screen** order (close mandatory; others optional; all brighten on hover). Add `.os-window--inactive` to show neutral gray traffic lights that reveal color when the control cluster is hovered or focused. Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`) and Big Sur HIG conventions.
