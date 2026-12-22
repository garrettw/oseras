# Design reference: Mac OS 9 Platinum

**Theme id:** `macos-platinum`
**Reference:** Apple Mac OS 8.5 through Mac OS 9.2.2, the "Platinum" appearance (introduced with
Mac OS 8.5 in 1998, refined through Mac OS 9.2.2 in 2001), 96 DPI UI, Appearance control panel
blue highlight option as the assumed accent.
**Implementation:** `packages/oseras/src/themes/macos-platinum/{tokens,components}.css`
**Explicitly not:** Mac OS X Aqua (separate theme package), Mac OS 8.0 "Copland-style" or
pre-Platinum Mac OS 8.1 Appearance, or classic System 7 silliness.

## Reference summary

Platinum replaced the older Mac OS 8 "Copland-inspired" widgets with a lighter, rounder, and
more disciplined appearance: gray `#dddddd` window surfaces, pinstriped title bars and menus,
rounded push buttons with a dark 1px outline, ring-style radio buttons, square checkboxes with a
simple check mark, and a 3-pixel highlight halo around focused controls.

Platinum is noticeably more rounded than Windows 95 while still being flatter and compact
compared with later Aqua: there is no glossy blue capsule and no translucent pinstriped
toolbar glass.

| Element                | Value used                                                  | Notes                                                   |
| ---------------------- | ----------------------------------------------------------- | ------------------------------------------------------- |
| Window/content surface | `#dddddd`                                                   | Platinum dialog gray                                    |
| Raised button face     | gentle vertical gray gradient `#f6f6f6 → #e4e4e4 → #d0d0d0` | Subtle shading, not gloss                               |
| Button ink / border    | `#1c1c1c`                                                   | 1px solid outline                                       |
| Field surface          | `#ffffff`                                                   | White with inset shadow                                 |
| Selection / accent     | `#2f62b8`                                                   | Approximates the Appearance panel blue highlight        |
| Accent strong          | `#1f4a94`                                                   | Pressed controls                                        |
| Danger                 | `#9e2a20`                                                   | Library addition; no native "danger" button in Platinum |
| Disabled text          | `#7f7f7f`                                                   | Washed-out gray                                         |
| Pinstripes             | alternating `#f4f4f4` / `#d8d8d8` 2px lines                 | Representation of the Platinum pinstripe pattern        |
| System font stack      | Charcoal, Geneva, Helvetica Neue, Arial                     | No Apple fonts bundled                                  |

## Typography and metrics

- 12px Charcoal / Geneva-era system UI text; regular weight labels; bold group/legend.
- Push button: 22px high, 3×14px padding, 7px corner radius, 12px medium-weight label.
- Text field: 22px high, 3×6px padding, 3px radius, 1px `#1c1c1c` border, inset top shadow.
- Checkbox: 13×13px square, 3px radius, 1px dark border.
- Radio: 13px circle, 1px dark border.
- Focus halo: 3px ring in the highlight color, 1px offset.

## Control treatments

### Buttons

- Rounded rectangle (7px radius) with 1px `#1c1c1c` border, subtle vertical gray gradient,
  1px white inset top highlight and a tight 1px drop shadow.
- Pressed/active: darker gradient moving lighter at the bottom (pressed-in inversion), inset
  shadow, same border. Also triggered by `.os-is-active` and `aria-pressed="true"`.
- **Default button** (`--primary`): the Platinum default push button was distinguished by a
  double outline — a dark outer ring separated from the button's own border by a 1px gap.
  Implemented as `box-shadow: 0 0 0 1px surface, 0 0 0 2px ink, raised…` with 2px margin so the
  ring has room. Text stays black on gray (Platinum's default button was not blue; blue filled
  capsules are Aqua).
- `--secondary`: identical to the regular gray push button.
- `--danger`: a library addition: darker red gradient button in the same rounded/outlined shape.
- `--ghost`: transparent text-style button; pressed state darkens the background slightly.
- Disabled: light gray face, gray border/text, no shadow/highlight; default-button ring is
  removed so disabled controls do not read as the default action.
- Focus-visible: 3px accent halo around the button (Platinum's highlight halo), outline offset
  1px. On the default button this appears outside the double outline.

### Text fields, textarea, select

- White field, 1px `#1c1c1c` border, 3px radius, inset top shadow; height 22px.
- Focus-visible: 3px translucent blue halo (`outline`) plus a blue border tint.
- Disabled: gray face, `#8b8b8b` border, no shadow.
- Read-only: light gray face `#e9e9e9`, 1px dark border retained, softer inset shadow.
- Invalid: danger border, light red field fill, inset red shadow. **Not a Platinum state**;
  added for modern validation while keeping the field silhouette.
- Search: pill-shaped (radius 999px) white field with leading magnifier glyph. The round search
  field is a deliberate modern touch; Platinum search fields in the Finder were rectangular,
  while some round search fields appeared in later Mac OS 8/9 internet utilities. This is
  documented as a stylistic approximation.
- Select: rounded white/gray control with a small black dropdown triangle on the right. Native
  select cannot carry a full Platinum popup-button frame; the open list is OS/browser-rendered.
- Number/date use the same field styling; date keeps the native calendar indicator.

### Checkbox and radio

- Checkbox: white 13px square, 3px radius, 1px dark border, inset top shadow. Checked keeps the
  white field and draws a black check mark (Platinum did not use a blue filled box with white
  check; that is Aqua). Disabled: gray face/border with gray check.
- Radio: 13px white circle with dark border. Checked draws a blue accent disc inside (white gap
  ring). This approximates Platinum's ring radio (`Appearance`-colored center); **assumption:**
  the center fill follows the highlight color. Disabled: gray ring/center.
- Keyboard focus on native checkbox/radio uses the 3px accent outline from the baseline rule.
- Label text turns gray when the associated input is disabled (via `:has(:disabled)`).

### Switch (library extension)

No toggle switch existed in Platinum. Oseras styles it as a rounded capsule track with the
theme's raised button face as a circular knob; checked fills the track accent blue and moves
the knob right. Treated as an interpretation, not a historical claim.

### Range

Platinum sliders had a narrow track, a blue filled portion when supported by the application,
and a round knob. The recreation uses a 6px white pill track with inset shadow and a 15px round
raised knob with dark border. **Simplification:** the filled (left-of-thumb) portion is not
drawn because native CSS range inputs do not expose a standard fill pseudo-element; a future
JavaScript-free technique could layer gradients only where the browser supports `progress`-like
attributes.

### File

`::file-selector-button` styled as a 22px Platinum push button (rounded, gradient, dark
border); the filename text uses 12px system type.

### Surfaces and primitives

- `os-raised`: gradient face, 1px dark border, 7px radius, highlight/shadow.
- `os-recessed`: darker gray surface, mid border, 4px radius, inset shadow.
- `os-well`: white field, 1px dark border, 3px radius, inset shadow.
- `os-elevated`: `#dddddd` panel with hard 3px offset shadow and 1px dark border, matching
  Platinum's crisp shadowed menus/dialogs.
- `os-pinstripe` utility draws the 2px alternating pinstripe pattern via
  `repeating-linear-gradient`.

## Historical behavior vs modernization

Faithful default has no hover effect, no transitions (duration token 0ms), dense 12px layout,
and classic pinstripe-friendly gray surfaces. Optional enhancements:

- `hover`: brightness lift on buttons and file picker; light blue tint on editable fields;
  underlined choice labels.
- `focus`: 4px/3px amplified ring sits outside the standard 3px halo.
- `transitions`: 90ms base duration becomes active.
- `modern-spacing`: 2.4rem controls, larger gaps.
- `modern-colors`: replaces the softer accent with `#2c67ad` and danger with `#a92a22`.
- `modern-geometry`: control radius becomes 9px, field radius 5px.

## Accessibility deviations and assumptions

1. **Accent color assumption.** Platinum's selection color was user-configurable in the
   Appearance control panel. Oseras assumes the blue highlight option (`#2f62b8`). The
   historical default may have been black in some installations; if so, the structure of the
   theme is unaffected and the accent token can be overridden.
2. **Default button ring.** The double outline is drawn as a 1px gap + 1px outer ring around the
   existing 1px border. Exact historical thickness may differ by control size.
3. **Focus halo.** Platinum drew a 3px highlight-colored halo around focused controls. Oseras
   keeps this as the baseline focus indicator for all controls (outline with 1px offset) and
   lets the `focus` enhancement amplify it. Native range/checkbox look-and-feel is browser
   rendered, with outline drawn by the browser.
4. **Invalid state** is a modern addition (danger border/fill). No historical equivalent
   existed.
5. **Disabled default button** drops its ring, as in the period where unavailable default
   buttons were not the default action.
6. **Danger button** is a library extension; Platinum did not define a red destructive push
   button.
7. **Fonts** are not bundled; on systems without Charcoal/Geneva, Helvetica/Arial/system sans
   substitutes change metrics slightly.
8. **Select popup and date picker** follow browser/OS rendering. The closed select uses a simple
   arrow rather than a full popup-button frame.
9. **Slider fill** is omitted (see Range).

## Basis and references

- Apple Human Interface Guidelines (Mac OS 8/9 editions) for Platinum control metrics, focus
  halo, and default-button treatment.
- Well-documented Platinum palette and geometry from public UI archives and open-source
  Platinum-style CSS recreations (e.g., system.css / 98.css-adjacent projects and classic Mac
  CSS studies) used as a cross-check for radii, 22px control height, double default ring, and
  ring-radio treatment. No Apple assets, fonts, icons or screenshots are bundled.
- Because live web lookup was unavailable while writing the initial implementation, details
  explicitly marked **assumption** or **approximation** above should be verified against
  trustworthy primary references before tightening claims of historical accuracy.
