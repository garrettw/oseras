# Design reference: Windows 2000 / Windows Me

**Theme id:** `windows-2000` (label: "Windows 2000 / Me")
**Reference:** Microsoft Windows 2000 (February 2000) default "Windows Standard" classic
scheme, and Windows Millennium Edition (September 2000) default appearance, treated together as
the shared late-classic 3D family.
**Implementation:** `packages/oseras/src/themes/windows-2000/{tokens,components}.css`
**Deliberately not:** Windows 95/98 (cooler `#c0c0c0` face and MS Sans Serif system font) or
Windows XP Luna (gradients, rounded controls, blue/orange glows).

## Why one combined theme?

Windows 2000 and Windows Me sat between the 1998 Windows Standard look and XP's Luna: both kept
flat 3D beveled gray controls without visual styles, while Windows 2000 introduced Tahoma as the
common shell UI face (8pt/11px) and a warmer classic palette around `#d4d0c8`. For the
form-control scope, their visual vocabulary is close enough to document as one shared
late-classic family. This is explicitly a **hybrid reference** covering 2000 and Me conventions,
not a single SKU pixel-for-pixel. Where they differ (title-bar gradients, icons, shell themes),
the theme picks the Windows 2000 Windows Standard convention and records the combination.

## Palette

| Element              | Value               | Notes                                        |
| -------------------- | ------------------- | -------------------------------------------- |
| Button / dialog face | `#d4d0c8`           | Warm stone gray, replacing Win98's `#c0c0c0` |
| Top/left highlight   | `#ffffff`           | Outer bevel highlight                        |
| Inner highlight      | `#f4f2ed`           | Softer inner light edge                      |
| Inner shadow         | `#808080`           | Inner bevel shadow                           |
| Dark outer shadow    | `#404040`           | Replaces Win98's black outer bevel           |
| Window / field       | `#ffffff`           | White inputs                                 |
| Text                 | `#000000`           | Black                                        |
| Selection / focus    | `#0a246a`           | Deep navy                                    |
| Title gradient refs  | `#0a246a → #a6caf0` | Documented for future title-bar chrome       |
| Error                | `#8a0000`           | Dark red, modern validation addition         |
| Desktop/canvas       | `#3a6ea5`           | Classic blue backdrop reference              |

Text and error colors against `#d4d0c8` meet WCAG AA; disabled text `#808080` is exempt as
inactive.

## Typography and metrics

- Tahoma 8pt → 11px at 96 DPI, with `MS Sans Serif, Arimo, Geneva, Verdana, sans-serif` fallbacks;
  monospace uses `Lucida Console`, then IBM Plex Mono.
  Tahoma was designed for screen legibility and gives this theme a subtly different texture from
  Win98. No Microsoft fonts are bundled.
- Labels regular weight; group legends bold.
- Push button 23px high, 4×12px padding, 11px label, square corners.
- Input 23px high, 3×4px padding. Checkbox 13px, radio 13px.

## Control treatments

### Buttons

- `#d4d0c8` face, square corners, zero border with the late-classic 2px bevel:
  outer `#ffffff` / `#404040`, inner `#f4f2ed` / `#808080` drawn with inset box-shadows.
- Pressed/active: bevel reverses and label shifts 1px right/down via padding; also applies for
  `.os-is-active` and `aria-pressed="true"`.
- **Default button (`--primary`):** 1px pure black outer ring plus the raised bevel and 1px
  margin, matching the classic default-button convention. Text remains black on gray.
- Disabled: disabled gray text with white 1px emboss; raised bevel retained. Disabled text
  fields, textareas and selects carry the same 1px white emboss on the stone face.
- `--secondary` and `--danger` share the gray face; danger red is a modern library concept
  absent from period dialogs. `--ghost` is a toolbar convenience.
- Keyboard focus: 1px dotted black inner rectangle (offset -4px).

### Fields

- White field with the 2px late-classic sunken bevel (`#808080`/`#404040` dark edge, white
  bottom/right).
- Disabled: stone face + disabled text; read-only: stone face + black text.
- Invalid (modern): 1px dark-red `#8a0000` outline inside the field; on focus it moves outside,
  paired with bold dark-red error text.
- Focus-visible: 1px solid navy (`#0a246a`) outline offset 1px — accessibility addition; the
  historical field only showed a caret.
- Select: white 2px sunken field with a navy dropdown triangle. The drop-down button is
  simplified to an arrow indicator; the opened list is native/browser-rendered.
- Search has a leading magnifier glyph; email/password/number/date share the field skin.

### Checkbox, radio, switch, range, file

- Checkbox: white 13px square with 2px sunken bevel; **navy** check mark on white (the accent
  tint distinguishes it from Win98's black mark as a late-classic refinement; assumption noted
  below). Indeterminate navy bar. Disabled gray face and gray mark.
- Radio: white 13px circle with sunken bevel; checked draws a navy center dot; disabled gray.
- Switch (library extension): square beveled track and thumb with navy on-indicator, consistent
  with the rest of the theme. Not a historical control.
- Range: sunken 4px gray groove and raised beveled 11×21px rectangular thumb; ticks omitted.
- File: `::file-selector-button` as a 23px late-classic push button.

### Surfaces and primitives

- Raised: `#d4d0c8` with the late-classic bevel.
- Recessed: same palette with reversed bevel.
- Well: white with sunken bevel.
- Elevated: raised bevel plus hard 2px black-offset shadow (period popups used crisp 1px border
  - offset shadow; approximation).
- Divider: etched groove (#808080 line, white highlight).
- Pinstripe utility is not part of this theme.

### Modal dialog

The dialog is a stone-gray window with a 2px-padded navy→`#a6caf0` gradient title bar, bold white
left-aligned caption, and a 20×18px raised close button with a 2px gap. Body and footer share
the stone face without a separator line; native focus rings and embossed disabled text remain.

## Fidelity versus enhancements

Faithful default has no hover feedback, no transitions, square geometry and dense spacing.
`modernized` adds hover, amplified focus, transitions and modern geometry; `contemporary`
adds all applicable modules. Optional modules:

- `hover`: brightness lift on buttons/file button, pale field tint, underlined choice labels.
- `focus`: 4px solid ring in the focus color (amplified; navy in faithful tokens).
- `transitions`: enabled transitions, collapsed by reduced-motion baseline.
- `modern-spacing`: 2.4rem controls and larger gaps.
- `modern-colors`: contemporary blue accent `#1259b0` and danger `#a8201a` tokens.
- `modern-geometry`: 4px corners on controls/surfaces, 3px checkbox, pill switch, 4px thumb.

## Accessibility deviations, assumptions and simplifications

1. **Combined reference.** Windows 2000 and Me are grouped per the project brief; the theme
   follows Windows 2000's Windows Standard palette and Tahoma metrics. It is documented as a
   hybrid rather than claiming exact parity with every Me shell theme.
2. **Palette exactness.** `#d4d0c8` / `#404040` / `#0a246a` are the documented classic palette
   anchors; inner highlight `#f4f2ed` and the white emboss treatment are close approximations.
3. **Navy check/radio marks.** Check marks and radio dots historically rendered in dark
   ink/system text; using the navy accent on check marks is a deliberate late-classic
   interpretation applied consistently across this theme. Override `--os-color-accent` if a
   strictly black mark is preferred.
4. **Focus ring on fields** is added (1px navy outline) for accessibility; history only showed
   a caret. Button dotted inner focus rectangle is preserved.
5. **Invalid state** is modern (dark red outline + error text), not a period convention.
6. **No title-bar gradient, menus, toolbars, icons or sounds** yet; title palette references
   are recorded for future components.
7. **Native select/date/file popups** remain browser/OS-drawn; closed select uses an arrow
   simplification instead of a real 3D drop-down button.
8. **Fonts not bundled**: Tahoma falls back to MS Sans Serif/system sans on non-Windows hosts.

## Basis

- Documented Windows 2000 "Windows Standard" classic system color scheme and classic 3D border
  colors; Windows Me default appearance references; Tahoma 8pt system UI convention.
- Comparison with public late-classic Windows CSS recreations and classic Windows UI references
  for bevel ordering and default-button ring behavior.
- No Microsoft assets, fonts, icons or screenshots are bundled or redistributed.

## Extended components

Late-classic 2000/Me components keep warm `#d4d0c8` faces, softer `#404040` bevels, navy selection, segmented progress blocks, 16px beveled scrollbars, etched separators/group boxes and a navy title bar that darkens to the period `#a6caf0` gradient. Menus follow the same beveled gray language; window chrome uses the navy title bar with optional top-right minimize and maximize buttons followed by the mandatory close button. Cross-checked against the GUIdebook Windows gallery (`https://guidebookgallery.org/screenshots`).
