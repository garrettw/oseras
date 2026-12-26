# Oseras

**Interfaces should look like they work.**

Oseras is a framework-independent CSS component library and design-system playground. It
explores the useful visual conventions of classic desktop interfaces — raised and recessed
surfaces, engraved edges, inset fields, pressed states — and makes them practical for
contemporary web development without turning interfaces into nostalgia props.

The repository contains two complementary things:

1. **A modern tactile design system** (called _Modern Tactile_): Oseras' own visual language,
   built around subtle, meaningful depth and modern accessibility.
2. **Historically faithful theme packs**: separate implementations of specific desktop
   environments, from Windows 3.1 through Windows XP and Mac OS 9 Platinum through Mac OS X
   Aqua, Leopard and Lion.

Both ship from a single CSS package; neither requires JavaScript at runtime. A small,
dependency-free optional script adds a few period interactive behaviors where CSS cannot
(see [`docs/optional-javascript.md`](docs/optional-javascript.md)).

---

## Why Oseras exists

Flat design gave us cleaner layouts, better responsiveness and less visual noise. It also made
it harder for controls to say what they are:

- Is this surface pressable, or is it a label?
- Is this area editable, or read-only?
- Is this control raised, recessed, or currently pressed?
- Is this option selected or merely available?

Classic desktop interfaces answered those questions with depth. Oseras brings back the
_informational_ use of depth — using edges, highlights and shallow shadows to describe
interaction — while keeping modern typography, spacing, keyboard behavior and contrast.

The rules are deliberately restrained: no plastic gloss, no heavy bevels on every element, no
raster artwork pretending to be a bevel. A crisp edge and a shallow shadow are enough.

---

## Two design objectives

### Modern Tactile (default)

An original design language rather than a re-creation of any one operating system:

- Raised controls with a fine border and a narrow inset highlight.
- Recessed fields with a white surface and shallow inset shadow.
- Pressed states that visibly flatten or sink.
- Calm neutral surfaces with a single, clear accent color.
- Three dimensionality levels: `subtle`, `balanced` (default), `pronounced`.

Modern Tactile is what you get when you import the core stylesheet with no theme attribute.

### Historical theme packs

Each historical theme is its own component implementation, not a recolored Modern Tactile:

| Theme                 | Reference                                           | Defining traits                                                                                                                                                                                           |
| --------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Windows 3.1**       | Windows 3.1 (1992), Windows Default scheme          | 13px System-font scale, 78px buttons with two-step highlight bevels, 25px white sunken fields, white dialog client areas, navy captions and selection                                                     |
| **Windows 95**        | Windows 95 RTM (1995), 3D gray scheme, 96 DPI       | Two-tone box-shadow bevels, `#c0c0c0` faces, sunken white fields, 11px system text, dotted focus rectangle, navy selection                                                                                |
| **Windows 98**        | Windows 98 / 98 SE (1998–1999), Windows Standard    | Three-pixel default-button bevel, 75px buttons, checkerboard latched toggles, 21px fields, navy focus selects, embossed disabled fields, thin dark slider track, 20×18 caption buttons                    |
| **Windows 2000 / Me** | Windows 2000 Windows Standard and Windows Me (2000) | Warm `#d4d0c8` stone face, softer `#404040` bevels, Tahoma 11px text, deep navy marks and selection; documented hybrid reference                                                                          |
| **Windows XP**        | Windows XP (2001–2006), Luna color schemes          | Skin-framed dialog chrome, gradient buttons, native hover/focus glows, 23px blue-bordered fields, green checks/radios, green-banded slider thumbs; Blue, Silver, Olive Green and Media Center Energy Blue |
| **Windows 7**         | Windows 7 (2009–2011), Aero visual style            | Blue glass dialog frames, Segoe UI 12px text, glossy gray buttons with Aero blue hover/pressed gradients, 23px airy fields, blue focus glow, dual-layer selects, blue check/radio marks                   |
| **Mac System 6**      | Apple System 6 (1988), monochrome 1-bit             | Chicago 12px system UI text, 2px black rounded button outlines, square white fields, striped title bars, black checks/radios, inverted presses, monochrome danger emphasis                                |
| **Mac System 7**      | Apple System 7 (1991–1997), colour-capable          | Chicago 12px system UI text, thinner 1px classic outlines, 4px control corners, square fields, striped titles, blue highlight for selection and focus, red danger/invalid accent                          |
| **Mac OS 8**          | Apple Mac OS 8.0–8.1 (1997–1998), early Platinum    | Darker gray `#d4d4d4` surfaces, compact 4px-radius 3D buttons, 2px field corners, dual-chevron select buttons, black-center radios, 2px blue focus halo                                                   |
| **Mac OS 9**          | Apple Mac OS 8.5–9.2.2 Platinum, centered on 9.2.2  | Lighter `#dddddd` surfaces, 7px rounded gradient buttons, double-outlined default buttons, pinstripe chrome, blue-center ring radios, dual-chevron selects, 3px blue focus halo                           |
| **Mac OS X Aqua**     | Mac OS X 10.1–10.4 Aqua                             | Glossy blue capsule default buttons, pill-shaped white buttons, blue focus glow, glossy blue checks/radios, popup chevrons, pinstripe-friendly chrome                                                     |
| **Mac OS X Leopard**  | Mac OS X 10.5 Leopard–10.6 Snow Leopard (2007–2009) | Pinstripe-free unified light gray chrome, glossy Aqua capsule buttons, blue focus halos, Lucida Grande 13px, soft shadows                                                                                 |
| **Mac OS X Lion**     | Mac OS X 10.7 Lion (2011)                           | Rounded-rectangle push buttons (not capsules), flatter cooler gradients, squarer chrome, crisper blue focus rings, compact controls                                                                       |
| **OS X Yosemite**     | OS X 10.10 Yosemite (2014), flat translucent design | Helvetica Neue 13px, white rounded buttons, solid blue default buttons, borderless light windows with flat traffic lights, blue-segment selects, blue checks/radios, soft blue focus halos                |
| **macOS Big Sur**     | macOS 11 Big Sur (2020), rounded San Francisco UI   | San Francisco 13px text, 10px rounded light windows, compact traffic lights, white rounded buttons, blue default buttons, blue-segment selects, blue accent checks/radios, compact pill switch            |

Windows XP Luna shipped in three main colors — **Blue** (default), **Silver**, and **Olive
Green** — and Media Center Edition added the alternate blue **Energy Blue** scheme (Royale
lineage). Select them on the same element as the theme:

```html
<html data-os-theme="windows-xp" data-os-variant="silver"></html>
<!-- data-os-variant: blue (default) | silver | olive | media-center -->
```

Each variant changes the chrome/control palette, title bars, button faces, focus/hover glows,
slider/switch accents, dialog title bars and title-bar glows while preserving Luna's geometry and behavior;
green checks, radio dots and slider thumbs stay green across all variants, matching Luna common controls.

The design references, including what was simplified or approximated, are documented in
[`docs/design-references/`](docs/design-references/).

Font stacks for every theme, official vendor download/reference links, open substitutes and
optional `<link>` hotlink examples are documented in [`docs/fonts.md`](docs/fonts.md). Oseras
itself never bundles fonts or loads remote font URLs from its CSS; the playground pages load
the documented open fonts (Inter, Arimo, IBM Plex Mono and Selawik) via `<link>` tags so
previews on non-native systems can use the closest available substitutes where a theme stack
includes them or a user overrides the font token.

Oseras is independent and unaffiliated with Microsoft or Apple. Product names identify the
historical designs being explored. No proprietary fonts, icons, screenshots or other operating
system assets are redistributed.

---

## Fidelity and modernization are separate controls

A historical theme defaults to _faithful_ reproduction: a Windows 95 button looks like a
Windows 95 button and does not gain modern hover feedback unless you ask for it. Modern
Tactile is an original identity rather than a historical recreation, so its base state is
called **Default**, not Faithful.

Enhancements are small, independent CSS modules that can be layered on top of any theme
without changing its identity:

| Enhancement       | What it adds                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| `hover`           | Pointer hover feedback on controls                                                                    |
| `focus`           | A wider, more prominent focus ring on top of the always-on baseline                                   |
| `transitions`     | Smooth state transitions (collapsed under `prefers-reduced-motion`)                                   |
| `modern-spacing`  | Larger targets and more generous field rhythm                                                         |
| `modern-colors`   | Higher-contrast accent and status colors                                                              |
| `modern-geometry` | Softer corners where period geometry was square                                                       |
| `modern-controls` | Exchanges period-only controls (e.g. the Windows 3.1 system-menu box) for familiar modern equivalents |

You configure them declaratively on `<html>` or any container:

```html
<html data-os-theme="windows-95" data-os-enhancements="hover focus transitions"></html>
```

Or use a convenience preset:

```html
<html data-os-theme="macos-9" data-os-fidelity="modernized"></html>
```

| Preset                                  | Enhancements enabled                                                                                                                                                                      |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `default` (Modern Tactile base)         | none added; Modern Tactile is original, not a historical recreation, so it has no `faithful` preset                                                                                       |
| `faithful` (historical themes, default) | none added; period-native hover in themes that had it (Windows XP/7, Mac OS X) stays part of the theme itself                                                                             |
| `modernized`                            | `hover focus` on every theme, plus `transitions` on Modern Tactile, Windows 95–7 and Mac OS X themes, and `modern-geometry` on Windows 3.1–2000 and Mac OS 6–9 (Windows 95–2000 get both) |
| `contemporary`                          | every applicable enhancement: `hover focus transitions modern-spacing modern-colors modern-geometry`; Windows 3.1 additionally gets `modern-controls`                                     |

Preset membership is theme-specific — your theme determines which modules its `modernized`
and `contemporary` slates include. `modern-controls` is applicable only to Windows 3.1 and is
disabled in the playground elsewhere. `data-os-enhancements` accepts any combination, so you
are never forced to take the whole bundle. Presets are sugar over the same selectors;
individual modules stay independently importable.

**Not optional:** semantic HTML, keyboard operability, visible focus indicators, reduced-motion
respect, forced-colors support, disabled/read-only semantics and adequate base contrast. The
`focus` enhancement only makes focus _more_ prominent; it never enables focus.

---

## Installation

The package is not published to npm yet; the name `@oseras/css` is provisional. In this
repository it is available as the workspace package `packages/oseras`. Once published (or
linked locally), consume it as plain CSS.

```bash
pnpm add @oseras/css
```

Or link the workspace package in a local project:

```json
{
  "dependencies": {
    "@oseras/css": "file:../oseras/packages/oseras"
  }
}
```

The CSS package has no JavaScript entry point and no runtime dependency. An optional
progressive-enhancement ES module is exported separately as
`@oseras/css/optional/fidelity.js` for period behaviors that CSS cannot express; it is never
required for styling or native control operation.

---

## Using the library

### 1. Import the CSS

Modern Tactile only:

```css
@import "@oseras/css/core";
```

Core plus one historical theme:

```css
@import "@oseras/css/core";
@import "@oseras/css/themes/windows-95";
@import "@oseras/css/enhancements/hover";
```

Everything (core, all themes, all enhancements, utilities):

```css
@import "@oseras/css";
```

Subpath exports:

- `@oseras/css` → full bundle
- `@oseras/css/core` → reset, base, Modern Tactile
- `@oseras/css/themes/modern-tactile`, `/windows-3.1`, `/windows-95`, `/windows-98`, `/windows-2000`, `/windows-xp`, `/windows-7`, `/macos-system-6`, `/macos-system-7`, `/macos-8`, `/macos-9`, `/macos-aqua`, `/macos-leopard`, `/macos-lion`, `/macos-yosemite`, `/macos-big-sur`
- `@oseras/css/enhancements/hover`, `/focus`, `/transitions`, `/modern-spacing`, `/modern-colors`, `/modern-geometry`, `/modern-controls`
- `@oseras/css/utilities/pinstripe`, `/preview-states`
- `@oseras/css/optional/fidelity.js` — optional, dependency-free JS fidelity helpers (not required by CSS)

The built files live in `packages/oseras/dist/` and can also be linked directly with `<link>`
tags from any static host.

### 2. Opt in to base styles

Nothing globally styles bare HTML. Put `.os-scope` on the container you want the library to
own (commonly `<body>`):

```html
<body class="os-scope">
  …
</body>
```

### 3. Use components

```html
<div class="os-field">
  <label class="os-label" for="email">Email address</label>

  <input
    class="os-input"
    id="email"
    type="email"
    placeholder="you@example.com"
    aria-describedby="email-help"
  />

  <small class="os-help" id="email-help"> We'll never share your email. </small>
</div>

<button class="os-button os-button--primary" type="button">Save changes</button>
```

Select a theme and enhancements on `<html>` or on a closed container:

```html
<html data-os-theme="macos-aqua" data-os-fidelity="faithful"></html>
```

`data-os-theme` may also be scoped to a single element, so two themes can coexist on one page.
Windows XP also accepts `data-os-variant="blue|silver|olive|media-center"` on the same element.

### 4. Customize with tokens

All surfaces, edges, shadows, radii, typography and control metrics are CSS custom properties
(`--os-*`). Override them in your own unlayered stylesheet or in a later cascade layer:

```css
:root {
  --os-color-accent: #7a3e9d;
  --os-color-surface: #f1eef6;
  --os-radius-control: 8px;
}
```

For the Modern Tactile identity, pick a depth with `data-os-depth="subtle|balanced|pronounced"`.
The playground's tuning panel generates a ready-to-paste `:root` block for selected tokens.

---

## Components

The initial scope focuses on form controls and buttons.

**Buttons**

- `.os-button` (default), `--primary`, `--secondary`, `--danger`, `--ghost`
- Sizes: `--small`, `--large`; icon-only: `--icon` with `.os-button__icon`
- Pressed state via native `:active`, `aria-pressed="true"` or `.os-is-active`
- Disabled via `disabled` / `aria-disabled="true"`

Button hierarchy is theme-governed. In Windows 95, `--primary` adds the classic default-button
ring; in Aqua it is the glossy blue capsule; in Platinum it carries the double outline.

**Text and value controls**

- `.os-input` — text, email, password, search (`--search`), number (`--number`), date (`--date`)
- `.os-textarea`
- `.os-select`
- `.os-file`

**Choice controls**

- `.os-checkbox`, `.os-radio`, `.os-switch` (switch is a library extension)
- `.os-choice` row wrapper with `.os-choice__text`
- `.os-choice-group` fieldset/group and `.os-legend`

**Range**

- `.os-range`

**Modal dialogs**

Built on the native `<dialog>` element, so the browser provides the top layer, backdrop,
focus containment, Escape-to-close and focus return. CSS only styles it; open/close wiring is a
few lines of application JavaScript. The optional fidelity script can additionally make
dialogs draggable by header and make Enter activate `.os-button--primary`.

- `.os-dialog` — dialog window (`.os-dialog[open]` is displayed as a column)
- `.os-dialog__header` / `.os-dialog__title` — title bar and heading
- `.os-dialog__close` — themed close button (provide `aria-label="Close dialog"`)
- `.os-dialog__body` — content region
- `.os-dialog__footer` — right-aligned action area for `.os-button`s
- `::backdrop` — dimmed backdrop in every theme

```html
<button class="os-button" type="button" data-os-dialog-open="confirm-dialog">Delete</button>
<dialog class="os-dialog" id="confirm-dialog" aria-labelledby="confirm-title">
  <header class="os-dialog__header">
    <h2 class="os-dialog__title" id="confirm-title">Delete workspace?</h2>
    <button class="os-dialog__close" type="button" aria-label="Close dialog" data-os-dialog-close>
      &times;
    </button>
  </header>
  <div class="os-dialog__body"><p>This action cannot be undone.</p></div>
  <footer class="os-dialog__footer">
    <button class="os-button" type="button" data-os-dialog-close>Cancel</button>
    <button class="os-button os-button--danger" type="button" data-os-dialog-close>Delete</button>
  </footer>
</dialog>
<script>
  document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-os-dialog-open]");
    if (opener) document.getElementById(opener.dataset.osDialogOpen).showModal();
    else if (event.target.closest("[data-os-dialog-close]")) event.target.closest("dialog").close();
  });
</script>
```

Every theme ships its own dialog chrome: 3D beveled windows with title bars (Windows 3.1
through 2000), Luna title bars (Blue/Silver/Olive/Energy Blue), Platinum pinstripes, Aqua's
brushed pinstripe bar and red close button, and a restrained Modern Tactile panel.

In **faithful Windows 3.1**, `.os-dialog__close` is styled as the period **system-menu box at
the left** of the title bar (beveled square with a horizontal white bar). Period behavior:
single click opens the window menu, double click closes the dialog. Include
`@oseras/css/optional/fidelity.js` to get this behavior, including `aria-label="Window menu"`,
`aria-haspopup="menu"`, `aria-expanded` and `aria-controls` synchronization; without the script
the box renders as an ordinary close button. With the `modern-controls` enhancement (included
in the `contemporary` preset), the same element moves to the **top-right as an × close button**
and behaves as an ordinary close button. The library ships the CSS for the box, the top-right
swap and the `.os-dialog__menu` system menu; behavior wiring is optional JS.

**Supporting elements**

- `.os-field`, `.os-label`, `.os-legend`, `.os-required`, `.os-help`, `.os-error`
- `.os-field-row`, `.os-button-group`
- `.os-raised`, `.os-recessed`, `.os-well`, `.os-elevated`, `.os-divider`
- `.os-pinstripe` utility

**States covered**

Default, hover (optional enhancement), active/pressed, focus-visible, disabled, read-only,
checked/indeterminate/selected, invalid/error. Not every historical design had every state;
the theme documents explain each difference.

## Optional JavaScript fidelity

Styles, states and accessibility work without JavaScript. For extra fidelity that CSS cannot
provide on native controls, include the optional dependency-free module:

```js
import { initFidelity } from "@oseras/css/optional/fidelity.js";
initFidelity();
```

It adds, per theme where applicable:

- Draggable modal dialogs by their title-bar header (all themes).
- Enter activates a dialog's `.os-button--primary` (all themes).
- Slider fill from the track start to the thumb via `--os-range-progress` (Windows XP,
  Windows 7, Mac OS 8/9, Aqua, Leopard, Lion, Yosemite, Big Sur).
- Faithful Windows 3.1 system-menu single-click menu, double-click close and Escape ordering
  (when `modern-controls` / `contemporary` is not active).

See [`docs/optional-javascript.md`](docs/optional-javascript.md) for setup, options
(`dragDialogs`, `defaultButton`, `rangeFill`, `win31SystemMenu`), `destroyFidelity()` /
`refreshFidelity()`, and exact behavior. The playground includes it with a toggle in the
sidebar; add `scripted=0` to the URL to disable it.

---

### Native control limitations

Some native controls render browser- or OS-owned UI that CSS cannot fully reproduce:

- `<select>` popup lists and `<input type="date">` calendar pickers are drawn by the browser/OS.
  Their closed controls are themed; the opened panels are not.
- `<input type="file">` exposes limited pseudo-element styling (`::file-selector-button` is
  supported in current browsers).
- `<input type="range">` styling uses `-webkit-slider-*` and `-moz-range-*` pseudo-elements;
  small browser differences remain. The filled left-of-thumb segment requires the optional
  fidelity script (CSS supplies the track layer and `--os-range-progress` hook).
- A `<select>` cannot contain a real beveled button; historical themes simplify or suggest the
  period arrow treatment in CSS and document the discrepancy.
- Date order and calendar presentation follow the browser locale, not the theme.

These controls are kept native rather than replaced with custom widgets so keyboard behavior,
screen-reader semantics and platform conventions continue to work without a JavaScript
runtime; the optional script only enhances states CSS cannot draw. See
[`docs/architecture/browser-support.md`](docs/architecture/browser-support.md).

---

## Playground

The static playground in `apps/playground` is both the documentation site and a development
environment for the design system.

```bash
pnpm install
pnpm dev          # builds CSS, starts Astro dev server
pnpm build        # builds CSS + static site into apps/playground/dist
pnpm preview      # serves the built static site
```

The playground lets you:

- Switch between Modern Tactile, Windows 3.1, 95, 98, 2000/Me, XP, Mac OS 9 Platinum, Mac OS X Aqua, Leopard and Lion.
- When Windows XP is active, switch Luna color schemes: Blue, Silver, Olive Green and Media Center
  (Energy Blue).
- Choose fidelity presets or toggle each enhancement independently.
- Adjust Modern Tactile depth and tokens (surface, accent, edge contrast, shadow intensity,
  corner radius) with live preview and a generated CSS snippet.
- Inspect rendered components, controlled state examples, markup examples and copyable code,
  including a working native modal dialog demo with theme-specific chrome.
- Copy a shareable configuration link; settings (including XP variant) are encoded in the URL query string.

The site builds to ordinary static files and needs no server, API or runtime service.

### Deploying the playground to GitHub Pages

A workflow is included at `.github/workflows/deploy-pages.yml`. It runs on pushes to `main`
that touch the playground, the CSS library or the workspace/build files, and on manual
dispatch. It uses `withastro/action` to install dependencies, run the root `pnpm build` (CSS
library first, then the Astro playground) and upload `apps/playground/dist`, then deploys with
`actions/deploy-pages`.

One-time setup: in the repository on GitHub, open **Settings → Pages** and set **Source** to
**GitHub Actions** (if Pages is not already configured). Pushing to `main` or running the
workflow manually then publishes the site at the Pages URL
(`https://<user>.github.io/<repo>/` for a project site).

`astro.config.mjs` derives the base path itself, so the workflow needs no extra environment
variables:

- In GitHub Actions, a project site (`GITHUB_REPOSITORY` not ending in `.github.io`) builds
  with `/<repo>/` as its base, so assets and the favicon resolve under the project subpath.
- User/organization sites (`<owner>.github.io`) and local builds use `/`.
- `BASE_PATH` explicitly overrides this, e.g. `BASE_PATH=/` for a custom domain at the root or
  for a local root build; `BASE_PATH=/oseras` previews a project-site subpath locally.

```bash
BASE_PATH=/oseras pnpm build
pnpm preview
```

---

## Repository layout

```text
.
├── apps/playground/          # Astro static playground (theme/preview environment)
├── packages/oseras/          # Publishable CSS library (@oseras/css)
│   ├── src/
│   │   ├── base/             # Opt-in reset and shared structural rules
│   │   ├── primitives/       # Raised/recessed primitives
│   │   ├── themes/           # Modern Tactile + seven historical themes
│   │   ├── enhancements/     # Independent enhancement modules
│   │   └── utilities/        # Pinstripe, preview state hooks
│   ├── scripts/build.mjs     # Deterministic fragment → layered bundle build
│   └── dist/                 # Built CSS (generated)
├── docs/
│   ├── architecture/         # CSS architecture, enhancements, browser support
│   ├── design-references/    # Historical references and theme fidelity notes
│   ├── fonts.md              # Per-theme font stacks, sources and substitution guidance
│   └── contributing/         # How to add components, themes and enhancements
├── tests/
│   ├── integration/          # Package, export and CSS-architecture tests (Node)
│   ├── accessibility/        # Axe + keyboard/a11y behavior tests (Playwright)
│   └── visual/               # Cross-theme screenshot fixtures (Playwright)
├── AGENTS.md                 # Operational guide for AI coding agents
├── README.md
└── package.json
```

---

## Development

Requirements: Node 24+ and pnpm 10 (the repo pins `pnpm@10.34.10` via `packageManager`).

```bash
pnpm install
pnpm build            # CSS package + static playground
pnpm lint:css         # stylelint over library and playground styles
pnpm format:check     # Prettier check
pnpm test:unit        # package & CSS-architecture tests
pnpm test:e2e         # build, then Playwright accessibility + visual tests
pnpm test:visual      # build, then screenshot regression only
pnpm test:a11y        # build, then accessibility checks only
pnpm test             # unit + e2e
```

First-time visual test setup: `pnpm exec playwright install chromium`. To accept intentional
visual changes, run `pnpm exec playwright test -c tests/playwright.config.ts --project=visual
--update-snapshots` after reviewing the diff.

### CSS architecture in one paragraph

Output is assembled from small source fragments into cascade layers
(`os.reset, os.tokens, os.base, os.theme, os.enhancements, os.utilities, os.overrides`).
Modern Tactile is the default skin on `.os-*` classes in the base + theme layers; historical
themes override it with `[data-os-theme="…"]`-scoped rules in their own theme files.
Enhancements live in a later layer and only activate through `data-os-enhancements` or
fidelity presets. Consumers can override anything with unlayered styles or a later layer.
Full details: [`docs/architecture/css-architecture.md`](docs/architecture/css-architecture.md).

---

## Accessibility commitments

- Semantic native HTML controls are the default; no JavaScript is required for ordinary use.
- Labels, help text and errors are associated with standard `for`/`id`,
  `aria-describedby` and `aria-invalid`.
- A visible keyboard focus indicator exists in every theme in the default mode (Default for
  Modern Tactile, Faithful for historical themes).
  Where the historical UI had no visible focus treatment (notably Windows 95 text fields),
  Oseras adds a minimal 1px indicator and documents the compromise in the design reference.
- Focus is never removed by an enhancement or preset.
- `prefers-reduced-motion` collapses animations and transitions in the core layer regardless of
  configuration.
- `forced-colors: active` keeps borders, system colors and visible focus; fully custom-painted
  controls fall back to native system rendering where needed.
- Color is not the only signal: invalid fields combine color with a border/outline change and
  visible error text; checked states use marks/shapes; disabled states change more than hue.
- Historical themes document any place where historical fidelity and accessibility requirements
  conflict.

Automated checks run with axe-core across all sixteen themes (plus the XP color variants) and both fidelity presets, plus
keyboard operability, focus visibility, reduced-motion and forced-colors tests, plus the
optional fidelity script, its export and its playground toggle.

---

## Testing strategy

- **Integration** (`tests/integration`): exports resolve, layers are present and ordered, themes
  are isolated, no runtime dependencies, no raster or external assets, token references resolve.
- **Accessibility** (`tests/accessibility`): axe-core WCAG 2 A/AA scans for every theme and
  preset; keyboard focus and operability; URL configuration round-trip; reduced motion; forced
  colors.
- **Visual** (`tests/visual`): one identical HTML fixture captured across all sixteen themes in
  base (Default/Faithful), modernized and contemporary configurations, plus Modern Tactile
  depth levels.

---

## Contributing

Contributions are welcome, especially documented corrections to historical details with
trustworthy references. Before adding components or themes, read
[`docs/contributing/extending.md`](docs/contributing/extending.md) and [`AGENTS.md`](AGENTS.md).

The short version:

- Keep the library CSS-first; do not add a runtime framework dependency.
- New components follow the `os-` naming convention and use `--os-*` tokens.
- New themes are independent implementations with their own design reference, not token
  swaps of Modern Tactile.
- Effects must be drawn with CSS, not rasterized or image-based simulation.
- Accessibility baseline (focus, keyboard, reduced motion, forced colors) is never optional.
- Run `pnpm lint:css`, `pnpm format:check`, `pnpm test:unit` and `pnpm test:e2e` before
  proposing a change.

---

## Current status

**Phase 1–5 foundation complete; initial implementation available for use.**

Implemented:

- pnpm workspace with a single CSS package (`@oseras/css`) and a static Astro playground.
- Modern Tactile design system with subtle/balanced/pronounced dimensionality and token tuning.
- Windows 3.1, Windows 95, Windows 98, Windows 2000/Me, Windows XP (Blue, Silver, Olive Green,
  Media Center Energy Blue), Mac OS 9 Platinum, Mac OS X Aqua, Leopard and Lion themes with
  independent component skins and design references.
- Independent enhancement modules (`hover`, `focus`, `transitions`, `modern-spacing`,
  `modern-colors`, `modern-geometry`, `modern-controls`) plus theme-specific presets (`default`
  or `faithful`, `modernized` and `contemporary`).
- Component family: inputs (text, search, password, email, number, date), textarea, select,
  checkbox, radio, switch (extension), range, file, labels/help/error/field groups, buttons,
  native modal dialogs, surface primitives, tabs/tab panels, progress bars, scrollbars,
  separators, group boxes, lists, tables, menus/menu bars and window chrome.
- Static playground with theme/preset/enhancement configuration, token tuning, state matrix,
  live token readout, markup examples, copy helpers and URL sharing.
- Integration, accessibility and visual regression tests.
- Architecture, design-reference and contributing documentation.

Not yet done / deliberately deferred:

- Additional themes (KDE 3 Plastik, further eras) — the theme architecture is ready.
- Toolbars and further shell integrations beyond menus/menu bars and window chrome.
- Custom accessible replacements for native `select`/date pickers (not justified yet; native
  limitations are documented instead).
- Manual testing on real Firefox and WebKit builds and on physical iOS/Android devices in CI.
- Publication to npm (package name ownership must be verified first).

---

## License

MIT. See [`LICENSE`](LICENSE).
