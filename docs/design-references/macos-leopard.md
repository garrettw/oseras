# Design reference: Mac OS X Leopard

**Theme id:** `macos-leopard`
**Reference:** Apple Mac OS X 10.5 Leopard (October 2007) through 10.6 Snow Leopard (August
2009), the mature Aqua appearance that removed pinstripes from window chrome: unified
pinstripe-free light gray window chrome, glossy Aqua capsule controls, blue focus halos and
Lucida Grande 13px UI text. Snow Leopard did not introduce a distinct visual theme, so the
same `macos-leopard` theme covers both 10.5 and 10.6.
**Implementation:** `packages/oseras/src/themes/macos-leopard/{tokens,components}.css`
**Deliberately not:** early Aqua 10.1–10.4 (`macos-aqua` theme, with its pinstriped title bars
and first-generation capsule gloss), OS X Lion (`macos-lion`, which squared off push buttons
and flattened the chrome), or OS X Yosemite and later flat design.

## Historical position

Leopard removed pinstripes from standard window chrome and introduced unified gray toolbars
and title bars; Snow Leopard retained that look and focused on performance. In the form
control scope covered by Oseras, Leopard is still recognisably Aqua:

- Glossy white/silver capsule push buttons and blue glossy default capsules.
- Glossy blue gradient checkboxes and radio buttons.
- White inset fields with rounded corners and a diffused blue focus halo.
- Rounded, gradient-filled popup buttons with blue dual chevrons.
- Light gray unified window surfaces and soft, large shadows instead of hard Platinum/Win
  shadows.
- Lucida Grande 13px UI type.

## Palette

| Token / element    | Value                      | Notes                                       |
| ------------------ | -------------------------- | ------------------------------------------- |
| Window surface     | `#e6e6e6`                  | Unified light gray                          |
| Raised surface     | `#f5f5f5` → white gradient | Panels, popup backgrounds                   |
| Recessed surface   | `#d5d5d5`                  | Wells, pressed regions                      |
| Field              | `#ffffff`                  | White inputs with inset shadow              |
| Text               | `#1a1a1a`                  | Near-black                                  |
| Muted text         | `#4b4b4b`                  | Help copy                                   |
| Accent (text-safe) | `#2467c8`                  | Badges, focus/default glows                 |
| Accent strong      | `#1b52a6`                  | Pressed                                     |
| Selection          | `#2f74d0` / white          | Deeper than the raw Aqua sheen for contrast |
| Danger (extension) | `#c02a20`                  | Glossy red capsule, library addition        |
| Edges              | `#9a9a9a` / `#6f6f6f`      | Neutral cool grays                          |
| Canvas             | `#7f95b2`                  | Blue-gray desktop reference                 |

No pinstripe utility is used in this theme: `--os-color-pinstripe` is intentionally left
undefined so the shared pinstripe helper stays opt-in and does not imply striped Leopard
chrome.

## Typography and metrics

- UI face: `Lucida Grande, Lucida Sans Unicode, Inter, Helvetica Neue, Helvetica, Arial, sans-serif`
  at 13px (11px small/help). Monospace: Monaco on 10.5, with Menlo bundled from 10.6; the
  stack `Menlo, Monaco, IBM Plex Mono, Courier New, monospace` covers both. No Apple fonts are bundled.
- Push button: 22px high, 2×15px padding, **999px capsule radius**, 13px medium label.
- Text field: 22px high, 2×7px padding, 4px radius, 1px `#939393` border.
- Checkbox 14px (3px radius); radio 14px circle.
- Select: 22px high, capsule radius, 26px end padding for the double-chevron glyph.
- Focus halo: 3px `rgb(64 156 255 / 75%)`, 1px offset.

## Control treatments

### Buttons

- **Regular (`--secondary` / default):** white-to-silver glossy capsule gradient with a crisp
  shade break at 47/51%, 1px `#7e7e7e` border, inner white highlight and tight drop shadow.
  Pressed uses a darker silver gradient with an inset shadow.
- **Primary (default button):** glossy blue capsule built from a translucent white sheen layer
  over a blue gradient with a hard shine line at 44/45% look; white bold label with dark text
  shadow, deep blue border. Pressed darkens to a deeper blue gradient with inset shadow.
- **Danger:** library extension styled as a glossy red capsule in the same construction; white
  bold label.
- **Ghost:** borderless blue text button; pressing shows a faint translucent blue wash.
- **Disabled:** desaturated silver gradient, muted label, no shadow; primary disabled becomes a
  pale blue capsule with light text.
- Sizes: 18px small, 29px large, 24px icon-only.
- Keyboard focus uses the 3px blue halo from the baseline token (`--os-focus-ring-*`).

### Fields, textarea and select

- White 22px field with 4px radius, 1px `#939393` border, inset shadow. Focus-visible adds the
  3px blue halo and `#4a96ec` border tint.
- Disabled: light gray fill, `#bfbfbf` border, no shadow. Read-only: `#efefef` fill with
  softer border and inset shadow.
- Invalid: pale red `#fbe8e6` fill, red border and inset red shadow, paired with visible error
  copy (modern addition; Leopard had no native form validation state). Invalid selects
  retain their capsule/rounded face, arrow and a red-tinted gradient.
- Search adds a leading magnifier glyph (8px inset). Number/date reuse the field; date keeps
  the native calendar indicator.
- Select is a glossy capsule with a **blue dual-chevron** icon (inline SVG data URI) over the
  silver gradient face. Disabled select uses muted chevrons and the disabled face. The opened
  list and date panel remain browser-owned.

### Checkbox and radio

- Unchecked: 14px silver-white gradient with `#7e7e7e` border, inset shadow.
- Checkbox checked: glossy blue gradient fill with a white check mark drawn as inline SVG.
- Radio checked: glossy blue capsule/circle with a white center dot (radial gradient over the
  blue gradient).
- Disabled: flat gray fill/border; checked states use a faded blue gradient with white marks.
- Focus uses the shared 3px blue halo.
- Native forced-colors mode falls back to system widgets through the baseline.

### Switch (library extension)

No standard Aqua toggle switch existed on Leopard. The theme draws a 40×22px pill with a
silver inset track and a glossy white circular knob; when checked the track becomes the blue
Aqua gradient. Explicitly an interpretation in the period vocabulary.

### Range

A 6px rounded blue-gray/white track groove with inset shadow and a 16px glossy white/silver
circular thumb. The filled left-of-thumb segment is drawn when the optional fidelity script sets
`--os-range-progress`; without JS the CSS-only groove renders plain (native range inputs have no
standard cross-browser fill pseudo-element).

### File

`::file-selector-button` is a 22px glossy silver capsule; pressing uses the active silver
gradient. The filename text is 13px Lucida Grande style.

### Surfaces and primitives

- `.os-raised`: silver capsule gradient surface with 6px radius and soft shadow.
- `.os-recessed`: gray gradient with 4px radius and inset shadow.
- `.os-well`: white field with inset shadow.
- `.os-elevated`: light silver gradient panel with 6px radius and a broad soft shadow
  (Leopard's larger diffused window shadows, not Platinum's hard offset).
- `.os-divider`: 1px gray line + 1px white highlight.

### Modal dialog chrome

The Leopard dialog is a rounded 7px-top window with a glossy silver gradient title bar —
**no pinstripes** — a centered bold 13px title with white text-shadow, and the red glossy
traffic-light close button on the left. The body is a soft light-gray gradient, the footer a
slightly darker silver gradient. A 36px padded content area keeps the close button clear of
the title. Backdrop is a neutral dark scrim (`rgb(0 0 0 / 36%)`), not a period screenshot.

## Fidelity versus enhancements

Faithful default: 13px Lucida Grande metrics, glossy capsule controls, 3px focus halos, no
optional hover feedback and no transitions. `modernized` adds hover, amplified focus and
transitions; `contemporary` adds spacing, colors and geometry. Optional modules:

- `hover`: brightness lift on buttons/file button, `#f9fcff` field tint, underlined choice
  labels.
- `focus`: amplifies focus to a wider/offset ring (4px solid with 2px offset) in the focus
  color.
- `transitions`: 120ms transitions; collapsed under reduced-motion.
- `modern-spacing`: 2.4rem targets and larger gaps.
- `modern-colors`: contemporary `#1259b0` accent and `#a8201a` danger tokens.
- `modern-geometry`: panel radius 8px, field radius 6px, checkbox radius 4px; capsule buttons
  remain capsules.

## Accessibility notes and assumptions

1. **Contrast of glossy controls.** White text on the blue default capsule is bold 13px with a
   dark text-shadow over a gradient; axe treats gradient backgrounds as manual review. The
   solid accent token is `#2467c8` (white-on-accent above 5.8:1) for badges, links and focus
   emphasis; selection is `#2f74d0`. Recheck manually if gradient stops are changed.
2. **Focus halo** is kept as the baseline focus indicator via tokens and is always visible
   independent of the optional `focus` enhancement.
3. **Invalid state** is a modern addition (pale red field + red border/shadow), not a Snow
   Leopard convention.
4. **Switch** is documented as an extension; **range fill** is supplied by the optional fidelity script.
5. **Fonts and assets** are not bundled; exact Aqua raster/PDF assets are not reproduced —
   gradients and shadows are CSS only. The blue chevron/check/search icons are inline SVG
   data URIs.
6. **Dialog title bar** style follows the Leopard/Leopard unified Aqua trend; pinstripe
   title bars are intentionally not used (they belong to the earlier `macos-aqua` theme).

## Basis

- Apple Human Interface Guidelines for Mac OS X 10.5 Leopard / 10.6 Snow Leopard (Aqua control
  metrics, 13px Lucida Grande text, focus halos).
- Existing Oseras `macos-aqua` implementation used as a baseline for the 10.1–10.4 gloss
  construction, then reworked for Leopard's flatter, pinstripe-free chrome and refined
  capsule gradients.
- Public Aqua design retrospectives and Leopard screenshots used as cross-checks. Exact
  gradient stops are informed approximations. No Apple assets, fonts, icons or screenshots
  are bundled or redistributed.

## Extended components

Leopard uses pinstripe-free gray gradient tabs, glossy blue progress/scrollbar fills, rounded gray menus and group boxes with blue selection, and unified gray window chrome with centered title and top-left round traffic lights in **close, minimize, full screen** order (close mandatory; other buttons optional; all brighten on hover). No pinstripes are reintroduced. Cross-checked against the GUIdebook Mac OS gallery (`https://guidebookgallery.org/screenshots`) and Apple HIG conventions.
