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
capsules, warm beige dialog chrome, orange hover glows and blue focus glows. It is the bridge
between classic 3D Windows and the glossy Aqua-era look — but it keeps Tahoma 11px text and
compact 21–23px controls, unlike Aqua's 13px Lucida Grande.

| Element                   | Value used                                                                   | Notes                                               |
| ------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------- |
| Dialog/window chrome      | `#ece9d8`                                                                    | Luna beige "surface"                                |
| Panel surface             | `#ece9d8`                                                                    | Used for cards/panels; content fields stay white    |
| Standard button face      | `linear-gradient(180deg, #fff 0%, #ecebe5 86%, #d8d0c4 100%)`                | Public XP.css cross-check + period screenshots      |
| Button border             | `#003c74`                                                                    | Deep blue 1px outline                               |
| Hover glow                | inner `#fff0cf`, `#fdd889`, `#fbc761`, `#e5a01a`                             | Orange/gold inset glows                             |
| Focus/default glow        | inner `#cee7ff`, `#98b8ea`, `#bcd4f6`, `#89ade4`                             | Blue inset glow                                     |
| Pressed face              | `linear-gradient(180deg, #cdcac3 0%, #e3e3db 8%, #e5e5de 94%, #f2f2f1 100%)` |                                                     |
| Field border              | `#789dbc`                                                                    | Blue-gray 1px; `#3c7fb1` on focus                   |
| Field focus halo          | `rgb(60 127 177 / 45%)`                                                      | Accessible ring around the period-style border tint |
| Accent (badges/selection) | `#1c5bbf` / `#316ac5`                                                        | Deepened from raw Luna blue for text contrast       |
| Danger                    | `#b52a20` gradient pill                                                      | Library extension in XP's gradient vocabulary       |
| Disabled text             | `#9a968c`                                                                    | Low-contrast by design                              |
| Font stack                | Tahoma, Trebuchet MS, Geneva, Verdana, sans-serif                            | No fonts bundled                                    |

## Typography and metrics

- Tahoma 8pt → 11px at 96 DPI; regular labels and buttons, bold group legends and default
  primary/danger captions (600 weight) for legibility on gradients.
- Push button: 23px high, 3×12px padding, 3px corner radius, 1px `#003c74` border.
- Text field: 21px high, 2×4px padding, 2px radius, 1px `#789dbc` border with inset shadow.
- Checkbox 13px with 2px radius; radio 13px circle.
- Select 21px high with 2px radius and a right-hand gradient arrow button segment.
- Control gap 4px; field gap 4px.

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
- **Disabled:** pale `#f7f6f1 → #e9e6dc` gradient, muted border/text, no glows.
- **Danger (`--danger`):** library extension styled as a glossy red XP gradient button with
  white bold text and darker border; note that period XP dialogs generally used standard
  buttons with warning icons rather than red push buttons.
- **Ghost (`--ghost`):** XP-style blue text button (`#003c9e`) with transparent border; pressing
  shows a light translucent fill and thin border.
- Sizes: small 20px, large 29px / 12px text, icon-only 25px wide.

### Text fields, textarea, select

- White fill, 1px `#789dbc` border, 2px radius, shallow inset shadow. Height 21px for
  single-line inputs; textarea 3×5px padding, 4.75rem min height.
- Focus-visible: border becomes `#3c7fb1` with an inset blue ring and a 2px translucent blue
  outline — an accessible interpretation of Luna's blue focus highlight.
- Disabled: beige face `#ece9d8`, `#c9c5b8` border, disabled text, no shadow.
- Read-only: pale `#f4f1e8` fill, `#b9b5aa` border, black text, soft inset remaining.
- Invalid: soft red-tinted field (`#fdecea`), `#b52a20` border and inset red shadow; focus
  outline shifts to red.
- Search: leading magnifier glyph with 23px start padding and blue-gray icon accent.
- Select: white field with layered backgrounds drawing a 20px silver gradient arrow button at
  the right plus a `#003c74` triangle. Native `<select>` cannot render a real nested button, so
  the arrow segment is a CSS approximation; the opened list is browser-drawn. Disabled selects
  swap to a muted gradient.
- Number width 6.5rem; date min-width 10rem with browser calendar indicator.

### Checkbox and radio

- Unchecked: 13px white→`#f1efe7` gradient with 1px `#789dbc` border, 2px radius, inset top
  shadow.
- Checkbox checked: white field with a blue-tinted border/shadow and a bold blue check mark
  (`#1c5bbf`). Indeterminate shows a blue bar. Radio: circle, checked shows a deep glossy blue
  center dot (`#1c5bbf`) over the silver gradient.
- **Assumption:** period XP check marks/dots could render in system ink; Oseras uses the Luna
  blue accent consistently to match the theme's blue glow language. Override
  `--os-color-accent` if a darker/black mark is desired.
- Disabled: flat beige face, gray border, gray check/dot; labels use disabled text color.
- Native focus-visible uses the 2px blue outline from tokens.

### Switch (library extension)

No standard XP switch existed. The theme draws a 40×21px pill with a silver inset track and a
glossy white circular knob with blue border; when checked the track becomes a glossy blue
gradient and the knob slides right. Explicitly an extension styled in Luna vocabulary.

### Range

- Track: 4px silver gradient groove with `#8c9baa` border and inset shadow, 2px radius.
- Thumb: 13×19px glossy blue rounded rectangle (vertical blue gradient, inner white highlight,
  soft drop shadow) — an interpretation of Luna's themed slider thumb.
- The filled left-of-thumb track segment is not drawn (native range inputs lack a standard
  cross-browser fill pseudo-element); documented simplification.
- Disabled slider fades to 55% opacity.

### File

`::file-selector-button` is styled as an XP standard 23px gradient button with `#003c74` border
and 3px radius. Hovering the file input shows the same orange glow on its button; pressing uses
the darker active gradient. Disabled uses the pale disabled face.

### Surfaces and primitives

- `os-raised`: `#f7f5ec` fill, 1px `#789dbc` border, 4px radius, light top highlight + 1px
  drop shadow.
- `os-recessed`: `#dcd8c8` fill, `#b8b3a4` border, inset shadow.
- `os-well`: white field, `#789dbc` border, 2px radius, inset shadow.
- `os-elevated`: warm white `#fffdf7`, `#789dbc` border, soft 4px/12px drop shadow.
- Divider: 1px `#b9b5aa` line with white highlight offset.
- Pinstripe utility not part of XP.

## Fidelity versus enhancements

Because XP had useful native hover feedback, that feedback lives in the theme and appears in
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
   White text appears only on the darker red danger gradient (≥4.5:1 at its lightest stop is
   approximated; check with an automated contrast audit if the red stops change). Badge/accent
   blue `#1c5bbf` gives white-on-blue contrast above 6:1. Forced-colors mode replaces backgrounds
   with system colors through the baseline.
2. **Gradient backgrounds.** Automated axe checks cannot compute text contrast over CSS
   gradients and report them as needs-review; the gradient stops are chosen to keep labels dark
   on light stops and white only on the dark red gradient. Recheck visually when editing stops.
3. **Field focus ring** (2px translucent blue outline + border tint) and button focus outline
   (2px translucent blue outline alongside the historical blue inner glow) are accessibility
   additions; the period only showed the glow.
4. **Invalid state** is modern (red border/fill + error text), not a period XP state.
5. **Checkbox/radio mark color** uses Luna blue for consistency; see assumption above.
6. **Select drop-down arrow** is CSS-drawn layered backgrounds, not a real button; native popup
   lists, date-picker panels and file dialogs are controlled by the browser/OS.
7. **Range fill** omitted; slider thumb is an approximation of the Luna themed thumb.
8. **Danger button** is a library extension in XP gradient style; not a standard period control.
9. **Fonts not bundled**; Tahoma falls back to system sans fonts, slightly changing metrics.
10. **No Luna title bars, toolbars, tabs, scrollbars, icons or taskbar** in the initial scope;
    those remain future components.

## Luna color variants

Windows XP Luna was not a single palette. Oseras exposes the main schemes with
`data-os-variant` on the same element as `data-os-theme="windows-xp"`:

| `data-os-variant` | Name                               | Intent                                                                                                                                     |
| ----------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| absent / `blue`   | Luna Blue                          | Warm beige `#ece9d8` chrome, blue title bars, gold/orange hover glow, blue focus/default glow                                              |
| `silver`          | Luna Silver                        | Cool neutral gray chrome, slate title bars, silver-blue hover/focus glows, silver slider/switch accents                                    |
| `olive`           | Luna Olive Green                   | Cream/olive chrome, green title bars, green-gold hover/focus glows, olive slider/switch accents                                            |
| `media-center`    | Media Center Edition — Energy Blue | Pale blue chrome, teal-blue title bars, cyan-blue hover/focus glows and slider/switch accents; derived from the Royale/Energy Blue lineage |

Each variant overrides shared `--os-*` tokens plus XP-private variables (`--xp-*`) for button
faces, hover/focus glow rings, slider/switch gradients, checkbox check-mark SVG colors, title
bar gradient and field borders. Geometry and component behavior remain identical across
variants. Dialog title bars and close buttons follow the active variant (the close button stays
Luna red in all four).

**Assumptions / limitations:** Media Center Edition's Energy Blue is closely associated with the
Royale theme family; its exact title-bar and control art varied across MCE releases and
third-party ports. The variant uses the documented pale-blue/teal character of that scheme
rather than pixel-matching a specific build. Silver and Olive Green palettes are calibrated from
period screenshots and common UI recollections; exact 3% gradient stops may differ slightly.
The hover/focus glow hues for Silver, Olive and Energy Blue are cohesive interpretations — the
period variants did have their own themed button art, but trusted offline references were
limited. All variant differences live in tokens so they can be tuned without touching component
rules.

## Modal dialog chrome

The XP dialog uses the Luna window silhouette: 7px top / 4px bottom corners, 1px `--xp-ink`
border, beige (`--xp-beige`) body, soft 10px/28px drop shadow and an inset title bar with a
variant-colored gradient, bold white title, and a glossy red close button (`--xp-close-face`).
The footer shares the beige face with a soft top divider. Native `<dialog>` supplies the top
layer, focus trap, Escape handling and backdrop; Oseras styles `::backdrop` with a dark scrim
rather than a period screenshot. The dialog title bar is the first place the Luna title-bar
gradients documented in the token palette are actually painted.

## Basis

- botoxparty/XP.css `themes/XP` styles (MIT) used as a cross-check for the standard button
  gradient stops, `#003c74` border, active gradient, orange hover inner-glow colors, blue focus
  inner-glow colors, `#789dbc` input border, and `#ece9d8` surface.
- Period Windows XP Luna screenshots and common UI descriptions used to confirm dialog chrome,
  Tahoma 11px metrics, rounded 3px buttons and gradient lavender/silver controls.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.
