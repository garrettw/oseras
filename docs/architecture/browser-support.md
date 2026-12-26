# Browser support policy

## Target baseline

Oseras targets **current evergreen browsers**: the last two stable versions of Chrome, Edge,
Firefox and Safari (desktop and mobile where applicable). This corresponds roughly to a
Baseline 2023+ feature set. Older browsers may render most controls acceptably, but the
following features are relied upon for the complete experience:

- CSS cascade layers (`@layer`) — required for correct layer ordering. Without them, source
  order still largely works because theme overrides come later, but the guarantees in
  `docs/architecture/css-architecture.md` do not apply.
- CSS custom properties and `:is()` / `:where()`.
- `:has()` — used for disabled label styling (`.os-choice:has(:disabled)`). Where unsupported,
  labels of disabled controls do not dim, while the native input still shows disabled state.
- `::file-selector-button` — used to theme file inputs. Other browsers show the native button.
- `accent-color`, `-webkit-slider-*`, `-moz-range-*` — used for native range/file controls.

The playground uses `color-mix`-like computations only in JavaScript (manual hex mixing) and
native color inputs; its browser requirements match the library baseline (ES2022 modules).

## Native control limitations

Some user-interface pieces are owned by the browser or operating system and cannot be styled
identically across engines. Oseras themes the part it controls and documents the rest instead of
replacing controls with JavaScript widgets.

| Control                                                 | Themed by Oseras                                                                                               | Not themed / engine-dependent                                                                                                                             |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<input type="text/email/password/search/number/date">` | Closed box, padding, typography, border, shadow, focus, invalid styling, placeholder, selection                | Number spinner rendering, date picker indicator internals and opened calendar panel                                                                       |
| `<textarea>`                                            | Same as inputs; resize handle uses native rendering                                                            | Resize handle appearance varies (WebKit draws custom resize corner, Firefox may draw native)                                                              |
| `<select>`                                              | Closed control background, border, arrow indicator, padding, disabled state                                    | Open dropdown list/popup (native OS/browser rendering; on macOS it ignores most CSS)                                                                      |
| `<input type="checkbox">` / `radio`                     | Fully custom-painted via `appearance: none` except in `forced-colors` (falls back to native)                   | Native forced-colors appearance; label focus drawing                                                                                                      |
| `<input type="range">`                                  | Track and thumb via WebKit/Mozilla pseudo-elements; firefox uses `::-moz-range-progress` not styled by default | Filled track progress, tick marks, focus ring rendering differences, thumb active appearance                                                              |
| `<input type="file">`                                   | `::file-selector-button`, filename text color/font; disabled state                                             | Picker dialog, native button behavior in unsupported engines, drag-and-drop visual feedback                                                               |
| `<input type="date">`                                   | Closed field, calendar picker indicator opacity/size                                                           | Opened date picker and locale date order                                                                                                                  |
| `<input type="password">`                               | Closed field, reveal button where engine provides one                                                          | Password manager icons/autofill overlays                                                                                                                  |
| `<button>`                                              | Fully styled with `appearance: none` where needed                                                              | Default `:active` nuance on iOS Safari (`:active` requires touch handling; buttons still show focus/pressed semantics via aria/`:active` where available) |

## Scrollbar styling

`.os-scroll` themes the native scrollbars with `::-webkit-scrollbar-*` pseudo-elements for
Chromium/WebKit and keeps native scrollbars elsewhere (including current Firefox). No custom
scrollbar markup or JavaScript is required; content remains keyboard-scrollable at all times.

## Keyboard and screen readers

- All controls are native HTML elements with native semantics. No ARIA widget re-implementations
  are shipped.
- Labels use `<label for>`; helper/error text is associated by the consumer via
  `aria-describedby`; invalid state uses `aria-invalid`. The library ships CSS only, so the
  example markup demonstrates the expected accessible pattern.
- Switch controls use `<input type="checkbox" role="switch">`.
- Focus order is DOM order. Disabled controls leave the tab order natively; read-only inputs
  remain focusable and selectable.
- Screen-reader announcement of checked/disabled/required/invalid states follows native
  semantics. Themed marks (checkboxes, radios, switches) are visual only; state lives in the
  native element.

## Forced colors / high contrast

In `forced-colors: active`, base rules:

- Give controls 1px `CanvasText` borders and system button/field colors.
- Preserve visible focus using `Highlight`.
- The checkbox/radio/switch native rendering returns in forced-colors so checked states remain
  perceivable. This is applied in `os.base/components.css`; verify after changing any
  `appearance: none` rules.

If a new component relies on custom-painted shapes for state, add a `forced-colors` fallback
that preserves the state using system colors, borders, or native appearance.

## Motion

`prefers-reduced-motion: reduce` is enforced globally inside `.os-scope` with `!important`
animation/transition duration overrides and `scroll-behavior: auto`. Enhancements may add
transitions only when the user has no reduced-motion preference; the baseline wins.

The playground itself reduces its chrome transitions under the same media query and disables
smooth scrolling.

## Testing coverage

Automated Playwright checks run on Chromium (installed via `pnpm exec playwright install
chromium`). The test suite also includes forced-colors emulation and reduced-motion context
emulation. Firefox and WebKit were not available in the initial environment; before claiming
cross-engine verification, install them (`pnpm exec playwright install firefox webkit`) and add
matching projects to `tests/playwright.config.ts`. Manual smoke checks on real Windows, macOS
and mobile browsers are recommended before a tagged release, especially for native selects,
date pickers and range inputs.

## CSS feature usage notes

- `background-image` data URIs are inline SVG icons only (check marks, arrows, search glyph);
  gradients used for Aqua/Platinum/Windows 95 surfaces are pure CSS.
- Some themes rely on `box-shadow: inset` layered edges to draw bevels without borders; print
  styles may drop them. Print styling is out of scope for the initial release.
- `color-scheme: light` is declared per theme root; dark mode is not implemented (the historical
  themes are light-only and Modern Tactile's initial palette is light). Components remain usable
  under OS dark mode because `color-scheme: light` keeps native controls and scrollbars light.

## Support matrix summary

| Capability                | Target                                                                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| CSS cascade layers        | Required                                                                                                                               |
| Native HTML form controls | Required                                                                                                                               |
| JavaScript runtime        | Not required for CSS/core; optional fidelity script adds draggable dialogs, default-button Enter, slider fill, Win3.1 menu             |
| Dark mode                 | Not supported initially (light-only design)                                                                                            |
| RTL                       | Mostly supported via logical properties (`margin-inline`, `inset-inline-start`, `padding-inline`); untested visually — see limitations |
| Zoom / text zoom          | Supported; fixed-pixel historical heights are minimums where practical                                                                 |
| Forced colors             | Supported baseline                                                                                                                     |
| Reduced motion            | Supported baseline                                                                                                                     |
| Print                     | Out of scope                                                                                                                           |
