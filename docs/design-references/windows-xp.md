# Design reference: Windows XP (Luna)

**Theme id:** `windows-xp`
**Reference:** Microsoft Windows XP (2001–2006), **Luna** visual style at 96 DPI, in its main
color schemes — Blue (default), Silver and Olive Green — plus the alternate blue **Energy Blue**
scheme introduced with Windows XP Media Center Edition.
**Implementation:** `packages/oseras/src/themes/windows-xp/{tokens,components}.css`
**Deliberately not:** Windows XP "Windows Classic" theme (covered conceptually by the late
classic themes), Windows Vista/7 Aero glass, or Windows 8/10 flat controls.

## Reference summary

Windows XP's Luna visual style introduced themed common controls: rounded corners, gradient
buttons and window frames, warm beige/cool skin dialog chrome, orange hover glows, blue
focus/default glows and green common-control indicators. It is the bridge between classic 3D
Windows and the glossy Aqua-era look — but it keeps Tahoma 11px text and compact 23px controls,
unlike Aqua's 13px Lucida Grande.

| Element                   | Value used (Blue default)                                         | Notes                                                           |
| ------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------- |
| Window frame              | gradient `#1b70df → #003fae`, border `#062b7d`                    | 3px rounded blue frame around the dialog                        |
| Dialog/window chrome      | `#ece9d8`                                                         | Luna beige surface inside the frame                             |
| Standard button face      | `linear-gradient(180deg, #ffffff 0%, #f0f0ea 100%)`               | Silver/parchment gradient face; subtle outer highlight/shadow   |
| Button border             | `#003c74`                                                         | 1px deep blue outline, 4px radius                               |
| Hover glow                | inner `#fff0cf`, `#fdd889`, `#fbc761`, `#e5a01a`                  | Orange/gold inset glow (plus the button's outer shadow)         |
| Focus/default glow        | inner `#cee7ff`, `#98b8ea`, `#bcd4f6`, `#89ade4`                  | Blue inset glow                                                 |
| Pressed face              | `linear-gradient(180deg, #e2e1d9 0%, #edece5 100%)` (approx.)     | Plus inset top shadow and bottom inner highlight                |
| Field border              | `#7f9db9`                                                         | Blue-gray 1px; `#3c7fb1` on focus                               |
| Field focus halo          | `rgb(60 127 177 / 45%)`                                           | Accessible ring around the period-style border tint             |
| Check/radio face          | `radial-gradient(circle at 0 0, #dcdcd7 0%, #ffffff 75%)`         | Top-left silver shading; 1px `#1c5180` border                   |
| Green indicator           | `#22a122` check / `#55d551 → #139210` radio orb                   | Luna common-control marker color                                |
| Slider thumb              | 9×20px `#f3f3ef` thumb with green end stripes and blue-gray frame | Green `#48cb46` bands, orange on hover, dark green when pressed |
| Accent (badges/selection) | `#1c5bbf` / `#316ac5`                                             | Deepened from raw Luna blue for text contrast                   |
| Danger                    | `#b52a20` gradient button                                         | Library extension in XP's gradient vocabulary                   |
| Disabled text             | `#9a968c`                                                         | Low-contrast by design                                          |
| Font stack                | Tahoma, Trebuchet MS, Arimo, Geneva, Verdana, sans-serif          | No fonts bundled; IBM Plex Mono fallback for monospace          |

## Typography and metrics

- Tahoma 8pt → 11px at 96 DPI; regular labels and buttons, bold group legends and default
  primary/danger captions (600 weight) for legibility on gradients.
- Push button: 23px high, **90px minimum width**, 2px/16px/3px padding, **4px corner radius**,
  1px `#003c74` border with outer highlight/shadow layers.
- Text field and select: 23px high, 3×4px padding, 2px radius, 1px `#7f9db9` border with inset
  shadow.
- Checkbox 13px with 2px radius; radio 13px circle.
- Select 23px high with 2px radius and a 16×17px blue-tinted gradient arrow button segment
  (15px visual width) plus a white divider.
- Slider thumb 9×20px; control gap 4px; field gap 4px.

## Control treatments

### Buttons

- **Standard/secondary:** 1px `#003c74` border, 4px radius, white→`#f0f0ea` vertical gradient,
  and three subtle outer/inset shadow lines (upper-left warm highlight, lower-right shadow, inner
  bottom shade). No large drop shadow.
- **Period-native hover:** Windows XP already had button hover feedback. This theme implements
  it directly in `os.theme` (using `:hover` and the `.os-is-hover` preview hook): the orange/gold
  inset glow (`--xp-hover-glow`) is added on top of the button's own outer shadow layers while
  the gradient is retained. It works even in the `faithful` preset; the optional `hover`
  enhancement adds only a small brightness lift on top.
- **Pressed/active:** sunken active gradient with inset top shadow and bottom inner highlight,
  also when `.os-is-active` or `aria-pressed="true"`.
- **Default button (`--primary`):** keeps the silver gradient and border but carries the
  persistent blue inset glow (`--xp-focus-glow`) plus the outer button shadows — not a solid
  blue fill. Pressed keeps the blue glow.
- **Focus-visible:** blue inset glow plus a 2px translucent blue outline offset 1px for reliable
  keyboard visibility.
- **Disabled:** pale `#f7f6f1 → #e9e6dc` gradient, muted border/text, pale etched text shadow,
  no glows or outer shadows.
- **Danger (`--danger`):** library extension styled as a glossy red XP gradient button with
  white bold text and darker border; period XP dialogs generally used standard buttons with
  warning icons rather than red push buttons.
- **Ghost (`--ghost`):** XP-style blue text button (`#003c9e`) with transparent border; pressing
  shows a light translucent fill and thin border.
- Sizes: small 20px (no minimum width), large 29px / 12px text, icon-only 26px wide.

### Text fields, textarea, select

- White fill, 1px `#7f9db9` border, 2px radius, shallow inset shadow. Height 23px for
  single-line inputs and selects; textarea 3×5px padding, 4.75rem min height.
- Focus-visible: border becomes `#3c7fb1` with an inset blue ring and a 2px translucent blue
  outline — an accessible interpretation of Luna's blue focus highlight.
- Select focus replaces the inset ring with a **2px white inner frame**
  (`inset 0 0 0 2px #fff`), the period Luna combo-focus cue, alongside the blue focus halo.
- Disabled: skin window face (`#ece9d8` for Blue/Olive, `#e0dfe3` for Silver), muted border and
  text, no shadow.
- Read-only: skin window face (Silver `#e0dfe3`, Blue `#f4f1e8`, Olive `#ece9d8`,
  Energy Blue `#eef4fa`), softer border, black text, soft inset shadow remaining.
- Invalid: soft red-tinted field (`#fdecea`), `#b52a20` border and inset red shadow; focus
  outline shifts to red.
- Search: leading magnifier glyph with 23px start padding and blue-gray icon accent.
- Select: white field with layered backgrounds drawing a ~15px blue-tinted radial-gradient
  arrow button at the right, a 1px `#adc3f6` edge and white separation rule, plus a `#4d6185`
  downward triangle. Native `<select>` cannot render a real nested button, so the segment is a
  CSS approximation; the opened list is browser-drawn. Disabled selects swap to a muted gradient
  and gray arrow.
- Number width 6.5rem; date min-width 10rem with browser calendar indicator.

### Checkbox and radio

- 13px controls with a top-left radial silver face (`#dcdcd7 → #fff`), a 1px `#1c5180` blue
  border (shared across all four schemes), and square/round corners (2px checkbox radius,
  circular radio).
- **Checked checkbox:** the face stays silver-white and shows a **green check mark**
  (`#22a122`, an 11px pixel-style inline SVG); indeterminate shows a green bar. **Checked
  radio:** a glossy **green orb** centered on the silver face (radial gradient). Neither uses a
  blue accent fill.
- **Hover:** checkboxes and radios get a warm inner glow — `inset 1px 1px 1px` at the second
  hover-glow edge color and `inset 0 0 0 2px` ring at the first hover-glow edge color. The Blue
  defaults are `#f8b636` (ring) and `#fedf9c` (inner); Silver, Olive and Energy Blue substitute
  their own cool/olive/cyan edge tokens. The `.os-is-hover` preview class on the input or its
  `.os-choice` label triggers the same treatment.
- **Active:** pressing switches the face to a diagonal/radial gray gradient
  (`#b0b0a7 → #f1efdf`), without a glow.
- Disabled: flat beige/skin face, muted border, gray check/dot; labels use disabled text color.
- Native focus-visible uses the blue outline from tokens (accessibility addition; the
  historical control focused the associated label instead).
- Green checks and radio dots stay green across all four Luna color schemes, as the Luna
  common-control indicator art was independent of the window/titlebar color. Slider thumbs also
  keep green end stripes (see Range).

### Switch (library extension)

No standard XP switch existed. The theme draws a 40×21px pill with a silver inset track and a
glossy white circular knob with blue border; when checked the track becomes a glossy blue
gradient and the knob slides right. Explicitly an extension styled in Luna vocabulary.

### Range

- Track: a thin 4px (box-sizing border-box) groove with a `#9d9c99` top/left border, white
  bottom/right border, `#f0ede0` face and a 1px inner top shadow, 2px radius.
- Thumb: **9×20px** pale `#f3f3ef` thumb with a blue-gray `#778892` frame and lighter `#b5c4cd`
  top/left edges, 2px radius, and **two 2px green bands** (`#48cb46`) inset at its top and
  bottom. Hover turns the bands orange `#f9b435`; pressing turns them dark green `#229512`.
  Silver swaps the thumb body to a white→lavender-gray gradient; other variants use the pale
  base body.
- The filled left-of-thumb track segment is drawn only when the optional fidelity script is
  included (it sets `--os-range-progress`; CSS supplies per-theme track layers and a fallback
  groove without JS). This is the documented CSS-only simplification.
- Disabled slider fades to 55% opacity.

### File

`::file-selector-button` is styled as an XP standard 23px gradient button with `#003c74` border
and 4px radius. Hovering the file input shows the same orange glow on its button; pressing uses
the darker active gradient. Disabled uses the pale disabled face.

### Surfaces and primitives

- `os-raised`: `#f7f5ec` fill, 1px `#7f9db9` border, 4px radius, light top highlight + 1px
  drop shadow.
- `os-recessed`: `#dcd8c8` fill, `#b8b3a4` border, inset shadow.
- `os-well`: white field, `#7f9db9` border, 2px radius, inset shadow.
- `os-elevated`: warm white `#fffdf7`, `#7f9db9` border, soft 4px/12px drop shadow.
- Divider: 1px `#b9b5aa` line with white highlight offset.
- Pinstripe utility not part of XP.

## Fidelity versus enhancements

Because XP had useful native hover feedback, that feedback lives in `os.theme` and appears in
`faithful`. `modernized` adds the hover enhancement, amplified focus and transitions;
`contemporary` adds all applicable modules. Other enhancements remain independent:

- `hover`: adds a subtle `brightness(1.03)` filter on buttons/file button, a pale field tint
  (`#f7fbff`) and underlined choice labels; XP's native orange button glow stays visible.
- `focus`: widens to a 4px solid ring in the focus color, amplifying the always-on baseline and
  blue glows.
- `transitions`: adds 100ms transitions; reduced-motion collapses them.
- `modern-spacing`: 2.4rem controls, larger gaps.
- `modern-colors`: contemporary `#1259b0` accent / `#a8201a` danger tokens (gradient button
  faces and blue/orange glows remain XP identity because they are drawn with private XP
  gradients, not accent tokens).
- `modern-geometry`: 5px control/field corners, 6px elevated panels, 3px checkbox; switches
  remain pills and slider thumbs become 5px rounded.
- `modern-controls`: not applicable to XP (it swaps the Win3.1 system-menu box).

## Accessibility deviations, assumptions and simplifications

1. **Contrast.** Black text on the light silver, lavender and cream gradients and blue-tinted
   primary glow meets AA. White text appears only where the titlebar/overlay is dark enough
   (Blue/Energy Blue title bars, blue/red buttons); Silver and Olive title bars use dark text
   because their lighter skin title gradients cannot support white at AA. Recheck with an
   automated contrast audit if gradient stops change.
2. **Gradient backgrounds.** Automated axe checks cannot compute text contrast over CSS
   gradients and report them as needs-review; the gradient stops are chosen to keep labels dark
   on light stops. Recheck visually when editing stops.
3. **Field focus ring** (2px translucent blue outline + border tint) and button focus outline
   (2px translucent blue outline alongside the historical blue inner glow) are accessibility
   additions; the period only showed the glow.
4. **Invalid state** is modern (red border/fill + error text), not a period XP state.
5. **Checkbox/radio/slider indicator color** uses green Luna indicators across all variants.
   The slider thumb keeps green bands, but its body follows the Silver scheme gradient where
   that skin specified it.
6. **Select drop-down arrow** is CSS-drawn layered backgrounds, not a real button; native popup
   lists, date-picker panels and file dialogs are controlled by the browser/OS.
7. **Range fill** is supplied by the optional fidelity script; CSS-only rendering omits it. The
   slider thumb is an interpretation of the Luna themed thumb.
8. **Danger button** is a library extension in XP gradient style; not a standard period control.
9. **Fonts not bundled**; Tahoma falls back to system sans fonts, slightly changing metrics.
10. **No Luna taskbar, menus, tabs, scrollbars, app icons or Start button** in the initial
    scope; those remain future components. Modal dialog chrome is implemented.

## Luna color variants

Windows XP Luna was not a single palette. Oseras exposes the main schemes with
`data-os-variant` on the same element as `data-os-theme="windows-xp"`:

| `data-os-variant` | Name                               | Intent                                                                                                                                                            |
| ----------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| absent / `blue`   | Luna Blue                          | Beige `#ece9d8` chrome, blue framed dialogs, gold/orange hover glow, blue focus/default glow                                                                      |
| `silver`          | Luna Silver                        | Cool `#e0dfe3` window surface, `#585768` desktop, silver/lavender button gradient, light silver titlebar with dark text, gray selection `#b2b4bf` with black text |
| `olive`           | Luna Olive Green                   | Beige `#ece9d8` client area, cream/olive button gradient, light olive titlebar with dark accessible text, olive selection `#93a070` with black text               |
| `media-center`    | Media Center Edition — Energy Blue | Pale blue `#e3edf8` chrome, teal-blue frame/title bar, cyan-blue hover/focus glows and teal switch accents; derived from the Royale/Energy Blue lineage           |

Each variant overrides shared `--os-*` tokens plus XP-private variables (`--xp-*`) for button
faces and shadow layers, hover/focus glow rings, hover-edge glow colors, switch gradients,
window frame and title-bar gradients/foreground/shadow, slider-thumb body and field borders.
Geometry and component behavior remain identical across variants. Dialog title bars, text
colors and frames follow the active variant (close buttons stay Luna red in all four). Green
check marks, radio dots and slider-thumb stripes stay green across variants because they belong
to the common-control art, not the window color scheme.

**Assumptions / limitations:** Media Center Edition's Energy Blue is closely associated with
the Royale theme family; its exact title-bar and control art varied across MCE releases and
third-party ports. The variant uses the documented pale-blue/teal character of that scheme
rather than pixel-matching a specific build. Silver and Olive Green palettes follow period
screenshots and public skin studies; exact gradient stops may differ slightly. The Silver and
Olive selection colors are taken as lighter gray/olive with **black text** for contrast (a
deliberate accessibility adaptation where a white-on-olive pairing would fail AA). All variant
differences live in tokens so they can be tuned without touching component rules.

## Modal dialog chrome

The XP dialog uses the Luna window silhouette: 3px skin-colored gradient frame around the
content, 8px top / 4px bottom corners, 1px frame border, 3px padding, inset top highlight and
soft 10px/28px drop shadow. The 28px title bar overlaps the frame by negative margin so it sits
flush at the top, with the variant title-bar gradient, inset highlight/bottom line, bold title
(dark on Silver/Olive, white on Blue/Energy Blue) and a glossy red close button
(`--xp-close-face`). The body and footer use the skin's window face (`--xp-beige`) with a soft
top divider on the footer. Native `<dialog>` supplies the top layer, focus trap, Escape handling
and backdrop; Oseras styles `::backdrop` with a dark scrim rather than a period screenshot.

## Basis

- Period Windows XP Luna screenshots and interface documentation used to confirm dialog frame
  and title-bar geometry, Tahoma 11px metrics, 4px button corners, gradient silver/blue/olive
  controls, green common-control indicators, 23px form controls, select focus bevel and
  slider-thumb proportions.
- Public Windows XP UI skin and reconstruction studies used as cross-checks for exact gradient
  stops, button outer-shadow layers and active states, checkbox/radio radial faces and hover
  rings, range-track/thumb styling with green bands, dropdown arrow tinting, Silver/Olive
  palettes and title-bar colors.
- Oseras does not bundle fonts, icon sprites, or any third-party assets; all glows, faces,
  indicators and dialog chrome are rendered with CSS gradients, borders and inline SVG.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.

## Extended components

Luna tabs use beige gradients with an orange accent line on the active tab; progress bars use glossy green segmented blocks in a sunken white/blue-bordered trough; scrollbars use beige gradient tracks with blue-tinted thumbs and blue arrow glyphs; group boxes are thin rounded beige-gray frames with blue bold legends; lists/tables use white fields, beige gradient headers and `#316ac5` selection; menus are white with a left gutter and blue selection; window chrome uses the Luna skin gradient frame, 28px title bar and top-right controls in **minimize, maximize, close** order: blue capsule min/max buttons and the mandatory red glass close button (optional min/max buttons may be omitted). Cross-checked against the GUIdebook Windows gallery (`https://guidebookgallery.org/screenshots`).
