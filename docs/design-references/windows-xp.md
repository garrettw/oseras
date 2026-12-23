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
buttons, warm beige dialog chrome, orange hover glows, blue focus/default glows and green
check/radio/slider indicators. It is the bridge between classic 3D Windows and the glossy
Aqua-era look — but it keeps Tahoma 11px text and compact 21–23px controls, unlike Aqua's 13px
Lucida Grande.

| Element                   | Value used                                                                   | Notes                                               |
| ------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------- |
| Dialog/window chrome      | `#ece9d8`                                                                    | Luna beige "surface"                                |
| Panel surface             | `#ece9d8`                                                                    | Used for cards/panels; content fields stay white    |
| Standard button face      | `linear-gradient(180deg, #fff 0%, #ecebe5 86%, #d8d0c4 100%)`                | Silver gradient face                                |
| Button border             | `#003c74`                                                                    | Deep blue 1px outline                               |
| Hover glow                | inner `#fff0cf`, `#fdd889`, `#fbc761`, `#e5a01a`                             | Orange/gold inset glows                             |
| Focus/default glow        | inner `#cee7ff`, `#98b8ea`, `#bcd4f6`, `#89ade4`                             | Blue inset glow                                     |
| Pressed face              | `linear-gradient(180deg, #cdcac3 0%, #e3e3db 8%, #e5e5de 94%, #f2f2f1 100%)` |                                                     |
| Field border              | `#7f9db9`                                                                    | Blue-gray 1px; `#3c7fb1` on focus                   |
| Field focus halo          | `rgb(60 127 177 / 45%)`                                                      | Accessible ring around the period-style border tint |
| Check/radio face          | `linear-gradient(135deg, #dcdcd7 0%, #fff 100%)`                             | Diagonal silver face                                |
| Check/radio border        | `#1d5281`                                                                    | Blue 1px                                            |
| Green indicator           | `#22a122` check / green radio orb / green slider thumb                       | Luna common-control marker color                    |
| Accent (badges/selection) | `#1c5bbf` / `#316ac5`                                                        | Deepened from raw Luna blue for text contrast       |
| Danger                    | `#b52a20` gradient button                                                    | Library extension in XP's gradient vocabulary       |
| Disabled text             | `#9a968c`                                                                    | Low-contrast by design                              |
| Font stack                | Tahoma, Trebuchet MS, Geneva, Verdana, sans-serif                            | No fonts bundled                                    |

## Typography and metrics

- Tahoma 8pt → 11px at 96 DPI; regular labels and buttons, bold group legends and default
  primary/danger captions (600 weight) for legibility on gradients.
- Push button: 23px high, 3×12px padding, 3px corner radius, 1px `#003c74` border.
- Text field and select: 23px high, 3×4px padding, 2px radius, 1px `#7f9db9` border with inset
  shadow.
- Checkbox 13px with 2px radius; radio 13px circle.
- Select 23px high with 2px radius and a right-hand gradient arrow button segment.
- Slider thumb 11×21px; control gap 4px; field gap 4px.

## Control treatments

### Buttons

- **Standard/secondary:** 1px `#003c74` border, 3px radius, white→`#ecebe5`→`#d8d0c4`
  vertical gradient. No outer drop shadow.
- **Period-native hover:** Windows XP already had button hover feedback. This theme implements
  it directly in `os.theme` (using `:hover` and the `.os-is-hover` preview hook): the orange/gold
  inset glow (`--xp-hover-glow`) appears while the gradient is retained. Because it is native
  XP appearance, it works even in the `faithful` preset; the optional `hover` enhancement adds
  only a small brightness lift on top of it.
- **Pressed/active:** darker gradient from `#cdcac3` toward `#f2f2f1`; also when `.os-is-active`
  or `aria-pressed="true"`.
- **Default button (`--primary`):** the Luna default push button keeps the silver gradient and
  border but carries the persistent blue inset glow (`--xp-focus-glow`), not a solid blue fill.
  Pressed keeps the blue glow over the active gradient.
- **Focus-visible:** blue inset glow plus a 2px translucent blue outline offset 1px for reliable
  keyboard visibility.
- **Disabled:** pale `#f7f6f1 → #e9e6dc` gradient, muted border/text, pale etched text shadow,
  no glows.
- **Danger (`--danger`):** library extension styled as a glossy red XP gradient button with
  white bold text and darker border; period XP dialogs generally used standard buttons with
  warning icons rather than red push buttons.
- **Ghost (`--ghost`):** XP-style blue text button (`#003c9e`) with transparent border; pressing
  shows a light translucent fill and thin border.
- Sizes: small 20px, large 29px / 12px text, icon-only 25px wide.

### Text fields, textarea, select

- White fill, 1px `#7f9db9` border, 2px radius, shallow inset shadow. Height 23px for
  single-line inputs and selects; textarea 3×5px padding, 4.75rem min height.
- Focus-visible: border becomes `#3c7fb1` with an inset blue ring and a 2px translucent blue
  outline — an accessible interpretation of Luna's blue focus highlight.
- Select focus adds a white inset bevel (`inset 2px 2px #fff, inset -2px -2px #fff`), the
  period Luna combo-focus cue, alongside the blue focus halo.
- Disabled: beige face `#ece9d8`, `#c9c5b8` border, disabled text, no shadow.
- Read-only: pale `#f4f1e8` fill, `#b9b5aa` border, black text, soft inset remaining.
- Invalid: soft red-tinted field (`#fdecea`), `#b52a20` border and inset red shadow; focus
  outline shifts to red.
- Search: leading magnifier glyph with 23px start padding and blue-gray icon accent.
- Select: white field with layered backgrounds drawing a 20px silver gradient arrow button at
  the right plus a blue-gray triangle. Native `<select>` cannot render a real nested button, so
  the arrow segment is a CSS approximation; the opened list is browser-drawn. Disabled selects
  swap to a muted gradient.
- Number width 6.5rem; date min-width 10rem with browser calendar indicator.

### Checkbox and radio

- 13px controls with a diagonal silver-white face gradient (`#dcdcd7 → #fff`, 135deg), a 1px
  `#1d5281` blue border (`--xp-check-border`), and square corners (2px checkbox radius,
  circular radio).
- **Checked checkbox:** the face stays silver-white and shows a **green check mark**
  (`#22a122`, an 11px pixel-style inline SVG); indeterminate shows a green bar. **Checked
  radio:** a glossy **green orb** centered on the silver face (radial gradient). Neither uses a
  blue accent fill.
- **Hover:** checkboxes and radios get a warm inner gold glow
  (`inset -2px -2px #f8b636, inset 2px 2px #fedf9c`; Silver/Olive/Energy Blue variants substitute
  their own glow-edge tokens). The `.os-is-hover` preview class on the input or its
  `.os-choice` label triggers the same treatment.
- **Active:** pressing switches the face to a diagonal gray gradient (`#b0b0a7 → #e3e1d2`).
- Disabled: flat beige face, gray border, gray check/dot; labels use disabled text color.
- Native focus-visible uses the blue outline from tokens (accessibility addition; the
  historical control focused the associated label instead).
- Green checks, radio dots and slider thumbs are kept across all four Luna color schemes, as
  Luna common-control art used green indicators independent of the window/titlebar color. This
  is documented as an informed convention rather than a per-variant claim.

### Switch (library extension)

No standard XP switch existed. The theme draws a 40×21px pill with a silver inset track and a
glossy white circular knob with blue border; when checked the track becomes a glossy blue
gradient and the knob slides right. Explicitly an extension styled in Luna vocabulary.

### Range

- Track: 4px silver gradient groove with a `#8c9baa` border and inset shadow, 2px radius.
- Thumb: an 11×21px **green glossy thumb** (`#b4e6b1 → #6bcf69 → #31b32f → #1f9a1d`) with a 1px
  blue-gray `#7d9aa5` frame, 2px radius and inner top highlight. The green indicator is shared
  by all four Luna variants.
- The filled left-of-thumb track segment is not drawn (native range inputs lack a standard
  cross-browser fill pseudo-element); documented simplification.
- Disabled slider fades to 55% opacity.

### File

`::file-selector-button` is styled as an XP standard 23px gradient button with `#003c74` border
and 3px radius. Hovering the file input shows the same orange glow on its button; pressing uses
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
`faithful`. Other enhancements remain independent:

- `hover`: adds a subtle `brightness(1.03)` filter on buttons/file button, a pale field tint
  (`#f7fbff`) and underlined choice labels; XP's native orange button glow stays visible.
- `focus`: widens to a 3px solid ring in the focus color, amplifying the always-on baseline and
  blue glows.
- `transitions`: adds 100ms transitions; reduced-motion collapses them.
- `modern-spacing`: 2.4rem controls, larger gaps.
- `modern-colors`: contemporary `#2c67ad` accent / `#a92a22` danger tokens (gradient button
  faces and blue/orange glows remain XP identity because they are drawn with private XP
  gradients, not accent tokens).
- `modern-geometry`: 5px control/field corners, 6px elevated panels, 3px checkbox; switches
  remain pills and slider thumbs become 5px rounded.

## Accessibility deviations, assumptions and simplifications

1. **Contrast.** Black text on the light silver gradient and blue-tinted primary glow meets AA.
   White text appears only on the darker red danger gradient; recheck with an automated contrast
   audit if the red stops change. Accent blue `#1c5bbf` gives white-on-blue contrast above 6:1.
   Forced-colors mode replaces backgrounds with system colors through the baseline.
2. **Gradient backgrounds.** Automated axe checks cannot compute text contrast over CSS
   gradients and report them as needs-review; the gradient stops are chosen to keep labels dark
   on light stops and white only on the dark red gradient. Recheck visually when editing stops.
3. **Field focus ring** (2px translucent blue outline + border tint) and button focus outline
   (2px translucent blue outline alongside the historical blue inner glow) are accessibility
   additions; the period only showed the glow.
4. **Invalid state** is modern (red border/fill + error text), not a period XP state.
5. **Checkbox/radio/slider marker color** uses green Luna indicators across all variants; green
   checks, radio dots and slider thumbs were characteristic of XP common controls and are not
   tinted by the window color scheme.
6. **Select drop-down arrow** is CSS-drawn layered backgrounds, not a real button; native popup
   lists, date-picker panels and file dialogs are controlled by the browser/OS.
7. **Range fill** omitted; slider thumb is an interpretation of the Luna themed thumb.
8. **Danger button** is a library extension in XP gradient style; not a standard period control.
9. **Fonts not bundled**; Tahoma falls back to system sans fonts, slightly changing metrics.
10. **No Luna title bars, toolbars, tabs, scrollbars, app icons or taskbar** in the initial
    scope; those remain future components. Modal dialog chrome is implemented.

## Luna color variants

Windows XP Luna was not a single palette. Oseras exposes the main schemes with
`data-os-variant` on the same element as `data-os-theme="windows-xp"`:

| `data-os-variant` | Name                               | Intent                                                                                                                              |
| ----------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| absent / `blue`   | Luna Blue                          | Warm beige `#ece9d8` chrome, blue title bars, gold/orange hover glow, blue focus/default glow                                       |
| `silver`          | Luna Silver                        | Cool neutral gray chrome, slate title bars, silver-blue hover/focus glows, silver-blue switch accents                               |
| `olive`           | Luna Olive Green                   | Cream/olive chrome, green title bars, green-gold hover/focus glows, olive switch accents                                            |
| `media-center`    | Media Center Edition — Energy Blue | Pale blue chrome, teal-blue title bars, cyan-blue hover/focus glows and switch accents; derived from the Royale/Energy Blue lineage |

Each variant overrides shared `--os-*` tokens plus XP-private variables (`--xp-*`) for button
faces, hover/focus glow rings, hover-edge glow colors, checkbox border, switch gradients, title
bar gradient and field borders. Geometry and component behavior remain identical across
variants. Dialog title bars and close buttons follow the active variant (the close button stays
Luna red in all four). Green check marks, radio dots and slider thumbs stay green across
variants because they belong to the common-control art, not the window color scheme.

**Assumptions / limitations:** Media Center Edition's Energy Blue is closely associated with the
Royale theme family; its exact title-bar and control art varied across MCE releases and
third-party ports. The variant uses the documented pale-blue/teal character of that scheme
rather than pixel-matching a specific build. Silver and Olive Green palettes are calibrated from
period screenshots and common UI references; exact 3% gradient stops may differ slightly. The
hover/focus glow hues for Silver, Olive and Energy Blue are cohesive interpretations — the
period variants did have their own themed button art, but trusted offline references were
limited. All variant differences live in tokens so they can be tuned without touching component
rules.

## Modal dialog chrome

The XP dialog uses the Luna window silhouette: 8px top / 4px bottom corners, 1px `--xp-ink`
border, beige (`--xp-beige`) body, inset top highlight and soft 10px/28px drop shadow. The title
bar is 28px high with a variant-colored gradient, inset highlight/bottom line, bold white title,
and a glossy red close button (`--xp-close-face`). The footer shares the beige face with a soft
top divider. Native `<dialog>` supplies the top layer, focus trap, Escape handling and backdrop;
Oseras styles `::backdrop` with a dark scrim rather than a period screenshot. The dialog title
bar is where the Luna title-bar gradients documented in the token palette are painted.

## Basis

- Period Windows XP Luna screenshots and interface documentation used to confirm dialog chrome,
  Tahoma 11px metrics, rounded 3px buttons, gradient silver/blue controls, green common-control
  indicators, 23px form controls, select focus bevel and title-bar geometry.
- Public Windows XP UI reconstruction studies used as cross-checks for exact gradient stop
  ratios, button border/hover/default glow colors, checkbox/radio face gradients and hover/press
  treatments, and range-thumb proportions.
- Oseras does not bundle fonts, icon sprites, or any third-party assets; all glows, faces,
  indicators and dialog chrome are rendered with CSS gradients, borders and inline SVG.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.
