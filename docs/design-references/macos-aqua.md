# Design reference: Mac OS X Aqua

**Theme id:** `macos-aqua`
**Reference:** Apple Mac OS X 10.1 Puma through 10.4 Tiger "Aqua" appearance (2001–2007), before
the Mac OS X 10.5 Leopard flattening that replaced pinstripes, glossy capsules and Lucida Grande
with a unified brushed/translucent gray toolbar look.
**Implementation:** `packages/oseras/src/themes/macos-aqua/{tokens,components}.css`
**Explicitly not:** Mac OS X 10.5+ Leopard/Snow Leopard, OS X Yosemite and later flat design, or
iOS. Do not blend later macOS conventions into this theme.

## Reference summary

Early Aqua was famous for "lickable" controls: glossy blue capsule default buttons, white
pill-shaped regular buttons, pinstriped backgrounds, translucent drop shadows and blue focus
halos. It was also an important accessibility turning point: larger 13px Lucida Grande text,
stronger focus indication and generous 22px controls.

The Oseras implementation keeps the recognizable Aqua identity while rendering every surface
with CSS gradients and shadows — no images, no exported artwork, no bundled fonts.

| Element                | Value used                                                                  | Notes                                                                  |
| ---------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Window/content gray    | `#ececec`                                                                   | Aqua dialog background                                                 |
| Canvas                 | `#8fa8c8`                                                                   | Desktop-like blue-gray backdrop                                        |
| Control text           | `#1a1a1a`                                                                   | Lucida Grande-era near-black                                           |
| Accent (text-safe)     | `#1b6ad0`                                                                   | Slightly deeper than raw Aqua glow to keep white-on-accent AA contrast |
| Accent strong          | `#134f9e`                                                                   | Pressed blue                                                           |
| Blue capsule gradient  | `#74c2fa → #4299ed 48%, #1c72d8 50%, #2a8cec` + white sheen layers          | The Aqua "lickable" blue                                               |
| White capsule gradient | `#ffffff → #f8f8f8 48%, #dcdcdc 50%, #f2f2f2`                               | Regular push/popup buttons                                             |
| Field surface          | `#ffffff`                                                                   | White with inset shadow                                                |
| Focus halo             | `rgb(64 156 255 / 75%)`, 3px, 1px offset                                    | Aqua focus glow                                                        |
| Danger                 | `#c02a20`                                                                   | Library addition in Aqua's glossy red                                  |
| Pinstripes             | alternating `#f5f5f5` / `#e9e9e9` 1px lines                                 | Representation of Aqua pinstripe windows/toolbars                      |
| System font stack      | Lucida Grande, Lucida Sans Unicode, Inter, Helvetica Neue, Helvetica, Arial | No Apple fonts bundled; playground loads Inter fallback                |

## Typography and metrics

- 13px Lucida Grande-style system type; regular labels, 700 weight for primary capsule text.
- Regular push button: 22px high, 2×15px padding, fully rounded capsule (`border-radius: 999px`),
  1px gray border, 13px medium label.
- Primary (default) button: 22px high, capsule, glossy blue gradient, white bold text with a
  subtle dark text-shadow for contrast on the light upper sheen.
- Text field: 22px high, 2×7px padding, 5px radius, 1px `#8f8f8f` border, inset shadow.
- Checkbox: 14×14px, 3px radius. Radio: 14px circle.
- Popup/select: 22px pill with blue double-chevron glyph at the right.
- Focus halo: 3px translucent blue outline.

## Control treatments

### Buttons

- **Regular push button** (default class and `--secondary`): white/silver vertical gradient with a
  hard-ish mid highlight around 48–50% (the classic Aqua "shine" line), 1px `#7c7c7c` border,
  full pill radius, inner top highlight and tight drop shadow, dark label.
- Pressed/active (also `.os-is-active`, `aria-pressed="true"`): darker gray gradient, inset
  shadow, no shine.
- **Primary / default button** (`--primary`): glossy blue capsule with layered CSS gradients:
  a top white sheen layer (white 72% → 30% → transparent at 43–44%) over the blue vertical
  gradient with a 48%/50% highlight break. White bold label, dark blue border, inner highlight
  and small shadow. Pressed darkens to a deep blue gradient with inset shadow.
- `--danger`: glossy red capsule using the same sheen + red gradient structure.
- `--ghost`: Aqua-style borderless blue link button (`#1c5fae`); pressed lightens with translucent
  blue fill.
- Disabled: desaturated pale gradients, gray text, no shadow. Disabled primary becomes a pale
  blue capsule with light text (legible, clearly inactive).
- Sizes: small 18px, large 30px, icon 24px square (still capsule).
- Focus-visible: 3px translucent blue halo.

### Text fields, textarea, select

- White field with 1px `#8f8f8f` border, 5px radius, inset shadow.
- Focus-visible: adds the 3px translucent blue halo and tints the border `#4a96ec` — the
  familiar Aqua focus glow.
- Disabled: pale gray fill, light border, no shadow.
- Read-only: `#f0f0f0` fill, softer border/shadow; still selectable.
- Invalid: red border + pale red fill (`#fbe7e5`) with inset red shadow. Not a period Aqua
  state; added for modern validation feedback. Invalid selects keep the capsule silhouette,
  blue chevrons and a red-tinted gradient face instead of collapsing into a plain field.
- Search: white field with leading magnifier glyph in the style of Aqua search fields.
- Select: silver Aqua popup-button capsule (`border-radius: 11px`) with a lighter gradient,
  1px gray border, raised shadow, and blue up/down chevrons drawn as inline SVG on the right.
  This reproduces the closed popup button appearance; the opened list is browser-drawn.
- Number/date: same field styling; date keeps the native picker indicator.

### Checkbox and radio

- Unchecked: 14px rounded square (3px radius) or circle, silver-white gradient with 1px `#7d7d7d`
  border and inset top shadow.
- Checked checkbox: glossy blue gradient fill (`#6fc0fa → #2e86e6 → #1a6ed4`) with a white check
  mark and darker blue border. Indeterminate uses the same blue fill + dash; minimal specific
  styling is inherited from the base layer's indeterminate pattern (blue accent fill and white
  dash), which reads consistently with the checked state.
- Checked radio: glossy blue circle with a white dot separated by a blue ring.
- Disabled: flat gray fill/border, checked shows a faded blue gradient. Label text becomes gray.
- Focus-visible: 3px translucent blue halo via the baseline outline.

### Switch (library extension)

Not a historical Aqua control. Styled as an Aqua capsule: silver gradient track with inset
shadow and a glossy white circular knob; checked fills with the Aqua blue gradient and moves
the knob right. Treated as an extension in Aqua's visual vocabulary.

### Range

Aqua sliders used a narrow blue-filled groove and a round glossy knob. The recreation uses a
6px blue-gray pill track with inset shadow and a 16px glossy white/silver circular knob. The
left-of-thumb fill is drawn when the optional fidelity script sets `--os-range-progress`;
without JS the track renders as the plain groove because native range inputs have no standard
CSS fill pseudo-element.

### File

`::file-selector-button` is styled as a 22px glossy white Aqua push button; filename text uses
13px system type.

### Surfaces and primitives

- `os-raised`: white Aqua gradient with 6px radius and outer/inner highlight.
- `os-recessed`: light gray recessed surface, 5px radius, inset shadow.
- `os-well`: white field with 5px radius and inset shadow.
- `os-elevated`: light gray panel with soft large shadow and dark border (Aqua drop shadows
  were soft and translucent, unlike Platinum's hard offset shadow).
- `os-pinstripe`: 1px alternating `#f5f5f5` / `#e9e9e9` pinstripe utility.

## Historical behavior vs modernization

Faithful default uses Aqua's own states: Aqua did have hover/pressed emphasis on many controls
(buttons and popup buttons lit up on hover), but this library keeps hover as the shared optional
enhancement so all themes start from a consistent faithful baseline. Aqua's focus glow and
capsule/pill geometry are always present as identity, not hidden behind enhancements.

Optional enhancements:

- `hover`: brightness lift on buttons/file picker; near-white field tint; underlined choice
  labels.
- `focus`: wider 4px solid ring (on top of the already visible 3px translucent halo).
- `transitions`: 120ms duration active (Aqua itself animated popup/button presses lightly).
- `modern-spacing`: 2.4rem controls and larger gaps.
- `modern-colors`: modern blue accent `#1259b0`; note this is less saturated than Aqua's own
  capsule gradient, which stays unchanged because it is part of the identity. For a more
  authentic Aqua accent without the enhancement, leave `modern-colors` off.
- `modern-geometry`: softens field radius to 7px; button capsules stay capsules.

## Accessibility deviations and assumptions

1. **Accent contrast.** White text on the lighter Aqua glow has borderline contrast, so the
   solid `--os-color-accent` token is deep enough (`#1b6ad0`) to meet AA for normal text (used by
   badges, outline emphasis, selection); the capsule gradient itself is a visual surface with
   bold white label, dark border and text-shadow to preserve legibility. Axe cannot compute
   text contrast against gradients and marks it for manual review; manual inspection of the
   capsule at 13px bold white-on-blue is acceptable but should be rechecked when adjusting
   gradient stops.
2. **Pinstripes** are represented using a 1px repeating linear gradient; the real Aqua pinstripe
   was a subtle 1px light/dark vertical pattern. It is exposed as a utility token so it is not
   forced onto every window surface.
3. **Fonts** are not bundled; Lucida Grande falls back to Lucida Sans Unicode/Helvetica/Arial,
   changing metrics slightly on non-macOS systems.
4. **Select popup, date picker, color/other native widgets** follow browser/OS rendering. Closed
   select is styled as an Aqua popup capsule; open list is native.
5. **Range fill** is provided by the optional fidelity script (CSS-only fallback omits it).
6. **Danger button** is a library extension in Aqua's glossy style; early Aqua dialogs used
   standard blue/push buttons with caution icons rather than a red capsule, though red glossy
   controls appeared in later 10.x applications.
7. **Switch** is a library extension styled in Aqua's vocabulary.

## Basis and references

- Apple Human Interface Guidelines for Mac OS X 10.2–10.4 (Aqua metrics, capsule buttons, focus
  ring behavior, 13px Lucida Grande text).
- Public Aqua CSS recreations and design retrospectives used as cross-checks for capsule
  geometry, gradient stop placement (the ~50% shine line), blue default button, popup chevrons,
  and checkbox/radio fills.
- Because live web lookup was unavailable while writing the initial implementation, gradient
  stops and exact sheen proportions are informed approximations from memory and should be
  verified against trustworthy primary screenshots before claiming pixel fidelity.
- No Apple assets, Aqua capsule images, cursors, fonts or screenshots are bundled or
  redistributed. All effects are CSS gradients, borders and shadows; the only embedded graphics
  are small inline SVG icons for check marks, chevrons, search glyph and dropdown arrows.

## Extended components

Aqua extended components carry glossy capsule language: white/gray capsule tabs with a blue active tab, blue glossy capsule progress fill in a rounded trough, blue capsule scrollbar thumbs with arrow buttons, rounded translucent group boxes/menus, blue selection in lists/tables, and a rounded window with pinstriped/gloss title bar and three round traffic lights at top-left in **close, minimize, full screen** order (red, yellow, green; only close is mandatory; all brighten on hover). Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`).
