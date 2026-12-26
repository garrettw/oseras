# Design reference: Mac OS 9

**Theme id:** `macos-9`
**Reference:** Apple Mac OS 8.5 through Mac OS 9.2.2, the final classic Mac OS Appearance
Manager "Platinum" look at 96 DPI with Charcoal 12px text and the Appearance panel's blue
highlight, centered on Mac OS 9.2.2.
**Implementation:** `packages/oseras/src/themes/macos-9/{tokens,components}.css`
**Explicitly not:** Mac OS 8.0/8.1's earlier darker Platinum expression (`macos-8`), Mac OS X
Aqua capsules, or Windows-style 3D bevels.

## Reference summary

Mac OS 9's Platinum appearance is the most refined version of the gray 3D Mac OS 8 language:
lighter `#dddddd` window surfaces, rounded push buttons with a gentle vertical gradient, a
double-outlined default button, pinstriped title bars, white fields with inset shadows, ring
radios with a blue highlight center, and a 3px highlight halo around focused controls. This
theme covers the full Mac OS 8.5–9.2.2 Platinum era, centered on Mac OS 9.2.2, with the
period dual-chevron pop-up controls and layered window chrome; the earlier Mac OS 8.0–8.1
Platinum expression remains the separate `macos-8` theme.

| Element                | Value used                                               | Notes                                                 |
| ---------------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| Window/content surface | `#dddddd`                                                | Final Platinum dialog gray                            |
| Raised button face     | `linear-gradient(180deg, #f6f6f6, #e4e4e4 48%, #d0d0d0)` | Gentle vertical gray gradient                         |
| Button ink / border    | `#1c1c1c`                                                | 1px dark outline with inner highlight and drop shadow |
| Field surface          | `#ffffff`                                                | White with inset top shadow                           |
| Selection / accent     | `#2f62b8` / `#ffffff`                                    | Appearance blue highlight                             |
| Accent strong          | `#1f4a94`                                                | Pressed controls                                      |
| Danger                 | `#9e2a20` / `#f8e6e3` soft                               | Library extension, not a native OS 9 control          |
| Disabled fill / text   | `#dddddd` / `#6f6f6f`                                    | Washed-out gray                                       |
| Pinstripe              | alternating `#f4f4f4` / `#d8d8d8` 2px lines              | Represented as a CSS gradient                         |
| Font stack             | Charcoal, Geneva, Helvetica Neue, Helvetica, Arial       | Fonts are never bundled                               |

## Typography and metrics

- 12px Charcoal-first system text; regular 400 labels and buttons; bold group legends and
  dialog titles.
- Push button: 22px high, 3×14px padding, 7px corner radius, 1px `#1c1c1c` border, subtle
  gradient face, inner top highlight and tight 1px drop shadow.
- Text field: 22px high, 3×6px padding, 3px radius, 1px dark border, inset top shadow.
- Checkbox: 13px square with 3px radius; radio: 13px round.
- Focus halo: 3px blue ring offset 1px.

## Control treatments

- **Buttons:** rounded 7px gray gradient with 1px outline and raised shadow. Active/pressed
  moves to the darker pressed gradient with inset shadow. Disabled buttons use `#e2e2e2`,
  gray border/text and no shadow.
- **Default (`--primary`):** double outline — a dark outer ring separated from the inner
  button border by a 1px surface gap — with the raised gradient face. Disabled default buttons
  lose the ring and margin.
- **Secondary:** identical to the regular gray button. **Danger:** library extension as a
  glossy dark-red gradient button with white bold text; pressed darkens further. **Ghost:**
  transparent text button with subtle gray press fill.
- **Fields, textareas and selects:** white field with 1px dark border and inset shadow.
  Focus-visible adds the blue 3px halo and blue border tint. Disabled uses `#dddddd` gray;
  read-only uses `#e9e9e9`; invalid uses soft red fill, red border and red inset shadow.
- **Selects:** final Platinum pop-up style — a rounded gray gradient button face with dual
  black chevrons on the right and a 1px dark outline. Disabled selects keep gray chevrons and
  a muted gradient. Invalid selects preserve the dual-chevron button form with a red-tinted
  gradient face and red inset shadow.
- **Checkbox and radio:** white 13px controls with subtle inset highlight. Checkbox shows a
  black check mark; checked radio draws the accent blue center ring/dot inside a white gap
  ring. Disabled controls use gray marks and borders.
- **Switch:** library extension, not a native OS 9 control; rounded capsule track with a round
  knob, blue checked fill and accent halo.
- **Range:** 6px rounded light track with inset shadow and a 15px round raised gray thumb.
- **File:** selector button matches the 22px rounded gray push button.
- **Surfaces and primitives:** raised, recessed, well and elevated panels use final Platinum
  gray surfaces, 1px dark borders and 3–7px radii; elevated panels use a hard 3px offset shadow.
- **Dialog:** 1px `#1c1c1c` frame with rounded 4px top corners, inner white bevel, hard 3px
  offset shadow, pinstriped title bar, centered bold title and top-left close box.

## Fidelity versus enhancements

Faithful mode keeps the static Platinum appearance with native button shading. Hover and
transitions are optional modules, modern spacing enlarges targets, modern colors remaps
accent/danger tokens, and modern geometry rounds controls further. `modernized` includes
hover, amplified focus and modern geometry; `contemporary` adds transitions, spacing and
colors. Baseline focus remains visible regardless of preset.

## Accessibility deviations and assumptions

1. **Focus halo:** the 3px blue outline is a baseline accessibility addition modeled on
   Platinum's highlight halo; it remains even when optional `focus` enhancement is off.
2. **Platinum evolution:** Mac OS 8.5–9.2.2 Platinum details are approximated from period
   screenshots, Apple interface guidance and public reconstruction studies; exact gradient
   stops, radii and shadow depths are informed approximations.
3. **Radio center:** the blue center approximates the Appearance panel highlight color; the
   black-and-white setting would render it black.
4. **Invalid and danger:** modern library additions. Invalid selects retain the dual-chevron
   pop-up face and red-tinted fill.
5. **Selects:** open lists are browser-rendered; the closed control draws chevrons as inline
   SVG. No OS assets, fonts or icons are bundled.

## Extended components

Mac OS 9 components use rounded gray gradient tabs and bevel buttons, blue Aqua-style progress fill, 15px beveled scrollbars, etched group boxes/separators, blue `#2f62b8` selection, gradient table headers and pinstriped window chrome with a left square close box and optional top-right gray roll-up box that stays gray but brightens on hover (`.os-window__control--wide` for elongated roll-up variants). Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`).
