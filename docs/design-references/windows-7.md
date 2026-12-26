# Design reference: Windows 7

**Theme id:** `windows-7`
**Reference:** Microsoft Windows 7 (2009–2011), Aero visual style at 96 DPI: translucent blue
glass window frames, Segoe UI 9pt/12px text, glossy gradient push buttons with native blue
hover and pressed states, airy white fields with `#abadb3` borders and `#3c7fb1` focus accents.
**Implementation:** `packages/oseras/src/themes/windows-7/{tokens,components}.css`
**Explicitly not:** Windows Vista's heavier glass/gloss, Windows 8/8.1 flat Metro chrome,
Windows 10/11 Fluent Design, or the classic Windows 2000/XP Luna styles.

## Reference summary

Windows 7 refined Windows Vista's Aero language into a lighter, cleaner desktop style. Its
most recognizable traits are translucent blue glass window borders, a light gray dialog client
surface, Segoe UI 12px text, compact 23px controls, glossy light-gray push buttons that turn
blue on hover and brighter blue when pressed, white text fields with faint inset shading, and
a red glass close button. The theme reproduces the control vocabulary with CSS gradients and
inline SVG glyphs — no bitmaps, blur filters requiring GPU support, or bundled OS assets.

| Element               | Value used                                                                    | Notes                                           |
| --------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------- |
| Dialog/client surface | `#f0f0f0`                                                                     | Aero dialog gray                                |
| Aero glass frame      | blue translucent gradient + radial top highlight                              | CSS approximation of blue glass                 |
| Glass frame border    | `#2e5672`                                                                     | Dark outer edge                                 |
| Title text            | `#0b2436` with pale glow                                                      | Dark Aero caption text                          |
| Standard button face  | `linear-gradient(180deg, #f2f2f2 0%, #ebebeb 45%, #d6d6d6 46%, #cfcfcf 100%)` | Glossy gray push button                         |
| Hover button face     | `#eaf6fd → #d9f0fc → #bee6fd → #a7d9f5` blue gradients                        | Native Aero hover in faithful mode              |
| Pressed button face   | `#e5f4fc → #c4e5f6 → #98d1ef → #68b3db`                                       | Blue pressed gradient with dark inset edges     |
| Field surface         | `#ffffff`                                                                     | Airy white field with subtle inset top shade    |
| Field border          | `#abadb3` with lighter bottom/right edges                                     | `#3c7fb1` focus border                          |
| Selection / accent    | `#39f` / `#ffffff`                                                            | Windows 7 blue highlight                        |
| Danger                | `#c42b1c` / `#fdecea` soft                                                    | Library extension in Aero red vocabulary        |
| Disabled text         | `#6f6f6f`                                                                     | Muted gray, contrast-safe for labels            |
| Font stack            | Segoe UI, Tahoma, Geneva, Verdana, sans-serif                                 | Fonts never bundled; Selawik optional via token |

## Typography and metrics

- Segoe UI 12px (9pt at 96 DPI) with Tahoma/Geneva/Verdana system fallbacks; regular 400
  labels and buttons, bold only for danger emphasis. The playground links the open Selawik
  substitute for optional overrides, but keeps the native fallback stack for visual quality.
  and group legends.
- Push button: 23px high, 75px minimum width, 1–12–2px padding, 3px corner radius, 1px
  `#8e8f8f` outline, inner white highlight and subtle 1px drop shadow.
- Text field and select: 23px high, 3×5px padding, 2px corner radius, 1px border with lighter
  right/bottom edges, shallow inset shade.
- Checkbox and radio: 13px controls with light glossy face, 2px checkbox radius and circular
  radio.
- Focus ring: 2px blue outline offset 1px; buttons also show the Aero cyan inner focus glow.
- Control gap: 6px.

## Control treatments

### Buttons

- **Standard/secondary:** glossy vertical gray face with a hard gloss split at 45%, 1px
  `#8e8f8f` border, 3px radius and a thin white inner highlight. Secondary matches the standard
  button.
- **Native Aero hover:** implemented in `os.theme` using `:hover` and `.os-is-hover` preview,
  replacing the face with the blue hover gradient and border `#3c7fb1`; the optional `hover`
  enhancement adds only a small brightness lift.
- **Pressed/active:** bright blue pressed gradient, `#6d91ab` border and inset dark top/inner
  edges; applies to `:active`, `.os-is-active` and `aria-pressed="true"`.
- **Default button (`--primary`):** retains the gray face at rest but carries a blue
  `#3c7fb1` outline, a soft cyan inner glow and a faint outer blue halo. Hover turns it into
  the blue Aero gradient; pressed uses the pressed gradient. This replaces the Windows XP
  orange/blue inset glows with Aero's calmer cyan accent.
- **Disabled:** flat `#f4f4f4`, `#adb2b5` border, `#6f6f6f` text, no shadow/glow.
- **Danger (`--danger`):** library extension drawn as a red Aero glossy gradient button with
  white bold text, dark red border and a subtle top highlight only (no pale inset bottom/right
  edge). Hover brightens, pressed darkens.
- **Ghost (`--ghost`):** blue link-style text (`#06c`) button with transparent border; hover
  adds a faint blue wash, pressed deepens it.
- **Sizes:** small 20px / 11px text (no minimum width), large 29px / 13px text, icon-only 26px
  wide.

### Text fields, textarea, select

- White fill, 1px `#abadb3` border with lighter right/bottom edges, 2px radius and a shallow
  inset shadow. Height 23px for single-line inputs and selects; textarea 4×5px padding and
  4.75rem minimum height.
- Hover on enabled fields tint the border toward `#5794bf`.
- Focus-visible: `#3c7fb1` border, 2px translucent blue outline offset 1px and a subtle inner
  blue edge; the outline remains for accessibility on every preset.
- Disabled: `#f4f4f4` fill, `#c6c9cc` border, `#6f6f6f` text, no shadow.
- Read-only: `#f7f7f7` fill, normal border, shallow inset shade.
- Invalid: soft red `#fdecea` fill, `#c42b1c` border and red inset shade; focus outline shifts
  to red.
- Search: right-hand magnifier glyph in `#4a6378` (matching the period Control Panel search
  field), 26px end padding, 12px icon and an italic placeholder.
- **Select:** Aero combo-box face built from the same 45% gloss-split gradient as push buttons,
  with a dark downward triangle on the right, 1px `#8e8f8f` border, 2px radius and inner white
  highlight. Hover uses the Aero blue hover gradient with a `#3c7fb1` border. Focus adds the blue outline and white inner
  highlight. Disabled selects keep a muted gradient and gray arrow; invalid selects retain the
  arrow and rendered pop-up face with a red-tinted gradient rather than collapsing into text
  fields. Native `<select>` cannot render a separate real arrow button; the closed control is
  CSS-drawn and the opened list remains browser-rendered.
- Number width 7rem; date minimum width 10.5rem with native calendar indicator.

### Checkbox and radio

- 13px glossy light face with 1px `#7b8794` border, inner white highlight and subtle inset.
- **Checked checkbox:** face stays light; a dark blue `#244b7a` check mark is drawn as an
  inline SVG. Indeterminate shows a matching horizontal bar.
- **Checked radio:** light face with a glossy cyan-blue center dot and dark blue outline drawn
  as inline SVG; this approximates Aero's glass-like radio marker.
- Hover: light blue face gradient with `#3c7fb1` border; checked controls keep their mark
  layered over the hover face. Active presses to a deeper blue inset face.
- Disabled: flat `#f4f4f4` face, `#b8b8b8` border, gray check/indeterminate/dot and gray label
  text via `:has(:disabled)`.
- Native focus-visible uses the blue theme outline; labels remain clickable and keyboard
  operable.

### Switch (library extension)

No standard Windows 7 switch existed. The theme renders a 42×21px glossy pill track with a
round glassy knob; checked fills the track with an Aero blue gradient and moves the knob right.
Documented as an extension stylized in Aero vocabulary.

### Range

- Track: 3px gray line with `#999` inset edges and white lower highlight, 2px radius.
- Thumb: 10×18px vertical glassy blue-gray rectangle with a centered 1px grip line, `#6d8ba3`
  border, inner white top highlight and small drop shadow. Hover turns the face and grip blue;
  pressed uses a deeper blue inset face. Disabled fades to 55% opacity.
- Left-of-thumb fill is drawn when the optional fidelity script sets `--os-range-progress`;
  without JS the track renders as the plain groove. Documented simplification.

### File

`::file-selector-button` uses the 23px Aero glossy gray button with 3px radius and 75px minimum
width. Hover shows the blue gradient and `#3c7fb1` border; pressed uses the blue pressed face;
disabled uses the flat disabled button face.

### Surfaces and primitives

- `os-raised`: white→`#f2f2f2` gradient, `#8e9bae` border, 4px radius, white inner highlight
  and 1px drop shadow.
- `os-recessed`: `#e4e4e4` fill, `#a0a8b3` border, 3px radius, inset shade.
- `os-well`: white field, `#abadb3` border, 2px radius, inset shade.
- `os-elevated`: light `#f5f5f5` panel, dark gray-blue border, 4px radius, soft 4px/12px multi-
  layer shadow.
- Divider: 1px `#c9ced4` line with white highlight offset; vertical variant mirrors it.
- Pinstripe utility not part of Aero.

## Fidelity versus enhancements

Aero's native hover feedback lives in `os.theme` and appears in `faithful`; pressed states and
the default-button glow are also native. `modernized` adds the hover enhancement, amplified
focus and transitions; `contemporary` adds all applicable modules. Other enhancements are
independent:

- `hover`: adds a subtle `brightness(1.03)` filter on buttons/file button (Aero blue hover
  remains).
- `focus`: widens the baseline ring to a stronger solid outline.
- `transitions`: adds timed state changes; reduced-motion collapses them.
- `modern-spacing`: larger targets and gaps.
- `modern-colors`: contemporary accent/danger tokens while keeping Aero private gradients.
- `modern-geometry`: softer corners via radius tokens.
- `modern-controls`: not applicable (it swaps the Win3.1 system-menu box).

## Accessibility deviations, assumptions and simplifications

1. **Glass is simulated with gradients.** Real Aero blur/glass blending behind the window is
   not reproduced; the translucent blue frame is a layered CSS gradient with diagonal light
   sheen, corner glows, a dark border and top highlight. The 6px glass frame wraps opaque
   `#f0f0f0` content panes for readable text.
2. **Contrast.** Black text on the light gray button/field gradients and white text on the dark
   red danger/close gradients meet AA. The accent/highlight blue is deepened from the brightest
   Aero default to `#2673bb` so white text on accent badges meets AA. Hover faces are light enough for black text. Focus
   outlines use the blue theme ring, supplemented by inner cyan glow on buttons; automated
   contrast checks cannot compute text contrast over some gradients and are reviewed manually.
3. **Default-button glow** is a static cyan inner halo rather than the period's subtle pulsing
   animation, avoiding motion and keeping reduced-motion behavior simple.
4. **Invalid state** is modern (red border/fill/text); the historical Aero dialog did not have
   this field state. Invalid selects preserve their dual-layer arrow and face.
5. **Danger button** is a library extension; Windows 7 used standard gray push buttons in
   dialogs and red only on window close controls.
6. **Checkbox/radio marks** are inline SVG drawings approximating Aero's blue check and glossy
   blue radio center. No assets, fonts or icons are bundled.
7. **Selects and date pickers** have browser/OS-drawn popups; only the closed select is styled.
8. **Dialog chrome** approximates the Aero frame with a 6px glass border, 30px caption area, a
   46px red glass close button with warm hover glow and beveled footer edge, plus an opaque
   content well. No taskbar, minimize/maximize controls or real backdrop blur are included.

## Extended components

Aero components keep the glossy blue-gray glass language: active tabs are white with a blue top accent, progress bars are glossy green segmented blocks in a light trough, scrollbars are pale blue-gray glass, group boxes are subtle rounded frames, lists/tables use the `#2673bb` selection, menus are white with blue hover highlights, and window chrome uses the translucent Aero glass frame with no inner top padding (no white inset line), dark title text with white glow and glass min/max/close controls at top-right in **minimize, maximize, close** order; close is mandatory and min/max are optional. In faithful mode min/max brighten, raise and gain a blue Aero glow on hover while close keeps its warm red/orange hover glow. The window close button matches the faithful 46×20 dialog close face exactly. Optional min/max buttons attach directly to its left with no gaps as one unit: only the outer bottom corners are rounded (the left-most button gets the bottom-left corner, the close button keeps its bottom-right corner, and shared edges stay square), while a lone close button keeps both bottom corners rounded. Cross-checked against the GUIdebook Windows gallery (`https://guidebookgallery.org/screenshots`) and Windows 7 Aero conventions.
