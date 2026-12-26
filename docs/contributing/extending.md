# Extending Oseras

See `AGENTS.md` for the normative constraints and file map. This guide gives contributors the
practical workflow and a few conventions worth knowing before editing.

## Before you start

```bash
pnpm install
pnpm build          # must work before and after your change
pnpm lint:css
pnpm format:check
pnpm test:unit
```

If you will run browser tests, install Chromium once:

```bash
pnpm exec playwright install chromium
```

## Adding a component

1. **Structure first.** Put layout and native-control scaffolding in
   `packages/oseras/src/base/components.css`. This is where wrappers such as `.os-field`,
   `.os-choice` and `.os-choice-group` live, together with normalization that is identical
   across themes (fonts, disabled cursor, placeholder color, box-sizing).
2. **Modern Tactile next.** Add visual rules to
   `packages/oseras/src/themes/modern-tactile/components.css` using existing tokens. If you need
   a new token, add it to `modern-tactile/tokens.css` and to every historical theme's
   `tokens.css` with an appropriate value (unused tokens are acceptable if the concept does not
   apply, but document it).
3. **Each historical theme independently.** Add scoped rules under
   `[data-os-theme="…"]` in each theme's `components.css`. Think about whether the period
   control existed at all; if it is a modern extension (like switches), say so in the theme's
   design reference and in the playground note.
4. **States.** Cover default, hover (only under the hover enhancement unless historically
   native), active/pressed, focus-visible, disabled, read-only (if applicable), checked/selected,
   indeterminate (checkbox), and invalid where form-related.
5. **Accessibility.** Keep native semantics; use `:focus-visible`; never remove focus; test
   `forced-colors` and `prefers-reduced-motion` implications.
6. **Playground + fixture.** Add a rendered example with labels and error/help text to
   `apps/playground/src/pages/index.astro` (unique ids, copyable markup), and add it to
   `apps/playground/src/pages/fixture.astro` if it should be covered by visual snapshots.
7. **Tests and snapshots.** Run `pnpm build`, inspect the new component in all themes via the
   playground, then update visual snapshots deliberately.
8. **Docs.** Update README component list, the fixture, `AGENTS.md` if the architecture or
   conventions changed, and design references if a historical decision was made.

### Component markup pattern

```html
<div class="os-field">
  <label class="os-label" for="field-id">Label</label>
  <input class="os-input" id="field-id" type="text" aria-describedby="field-help" />
  <small class="os-help" id="field-help">Helpful text.</small>
</div>
```

- One field wrapper per control.
- Error text uses `.os-error` and `aria-invalid="true"` on the control; connect them with
  `aria-describedby`.
- Groups use `<fieldset class="os-choice-group">` with `<legend>` (or `.os-legend` on a span
  when a fieldset would be wrong).
- Buttons use `type="button"` unless submitting a form, with accessible names for icon-only
  buttons (provide `aria-label` or visible text).
- Do not rely on a CSS-only state class for semantics when a native attribute exists
  (`disabled`, `readonly`, `checked`, `aria-invalid`, `aria-pressed`).

## Optional JavaScript fidelity

The CSS package is complete without JS. Optional period behaviors for native controls live in
`packages/oseras/src/optional/fidelity.js`, are copied to `dist/optional/fidelity.js`, and are
exported as `@oseras/css/optional/fidelity.js`. Keep that module dependency-free, progressive
and safe to destroy: features must restore CSS-only behavior, avoid replacing native controls,
and work per subtree (`root`) without global side effects. When adding a new JS-assisted
behavior, document its benefit and scope in `docs/optional-javascript.md` and update the
playground **Optional JavaScript** toggle if it affects the demo.

## Adding a theme

1. Create `packages/oseras/src/themes/<id>/tokens.css` with a header comment identifying the
   exact OS/version/era and the path to `docs/design-references/<id>.md`.
2. Define the complete token contract under
   `:root[data-os-theme="<id>"], [data-os-theme="<id>"]`. Keep all declarations in the
   `tokens.css` fragment (the build wraps it in `os.tokens`).
3. Create `components.css` with rules scoped under `[data-os-theme="<id>"]` for every current
   component and primitive: buttons (+ variants/sizes/icon), inputs (all text types, search,
   number, date, textarea), select, checkbox, radio, switch (extension), range, file, field
   scaffolding labels/help/error, raised/recessed/well/elevated/divider. Add focus, disabled,
   read-only and invalid treatments.
4. Write `docs/design-references/<id>.md`: reference version, palette, metrics, control
   treatments, historical behavior versus enhancements, accessibility deviations, assumptions,
   simplifications, and what was consulted. Be explicit about uncertainty. Do not claim pixel
   fidelity without trustworthy references.
5. Register the theme in:
   - `packages/oseras/scripts/build.mjs` (`THEMES`)
   - `tests/integration/package.test.mjs` (`THEMES` and `expectations` in the docs test)
   - `tests/visual/states.spec.ts`, `tests/accessibility/a11y.spec.ts`,
     `tests/accessibility/keyboard.spec.ts` (theme arrays)
   - `apps/playground/src/pages/index.astro` (`themes` array; add a swatch style in
     `playground.css` with `.pg-theme__swatch--<id>`)
   - README theme table and AGENTS docs map if needed
6. Run the build; update snapshots after reviewing all four fixture images.
7. Avoid claiming official affiliation; no vendor assets, fonts, icons or screenshots.

## Adding an enhancement module

1. Add `packages/oseras/src/enhancements/<name>.css`. The build wraps it in `os.enhancements`.
   Selectors must opt in through `[data-os-enhancements~="<name>"]` and whichever presets
   include it.
2. Register in `scripts/build.mjs` `ENHANCEMENTS`, in the playground's `enhancements` array in
   `index.astro`, and in `ENHANCEMENT_IDS` / `THEME_PRESETS` / `PRESET_NOTES` in
   `playground.ts` if preset membership changes.
3. Update README and `docs/architecture/enhancements.md`.
4. Check every theme in base (default/faithful), modernized, contemporary and individual modes. Each module
   should visibly change every applicable theme where possible; update snapshots for
   base (`default` for Modern Tactile, `faithful` for historical themes), `modernized` and
   `contemporary`.
5. If the module only exposes token hooks, prefer using variables themes already define and
   supply fallbacks (`var(--os-…, fallback)`).

## Units and layout

- Use `rem` for spacing/control sizing and `clamp()` with `rem` bounds in Modern Tactile
  and playground chrome. Keep period `px` metrics in historical themes.
- Keep border/bevel widths as integer `px` values; do not add fractional, `rem`, or keyword
  borders.
- Prefer flexible tracks (`minmax()`, `clamp()`) and container queries over hardcoded
  offsets. Sticky playground offsets use `--pg-header-h`, which is measured on resize.
- The `/fixture/` board and theme swatches are intentionally fixed `px` reproductions.

## Adding a design token

- Add it to every theme's `tokens.css` (each theme explicitly declares the full contract, no
  silent inheritance between themes) and document its purpose in `docs/architecture/css-architecture.md`.
- Reference it as `var(--os-name)` only if every theme declares it; otherwise supply a fallback.
- `pnpm test:unit` checks that fallback-less `var(--os-*)` references resolve in `index.css`.

## Playground contribution notes

- The playground stage is `<div id="pg-stage" class="pg-stage os-scope">`. Configuration
  attributes go on the stage, not on the chrome.
- Demo controls should use unique `id` values (prefix `demo-`) so `<label for>` associations are
  valid. The accessibility tests run axe over the whole page.
- Markup snippets are plain template literals in `index.astro` frontmatter and are rendered via
  `<Example code={...}>`. Keep them copy-pasteable and consistent with the rendered demo.
- State matrix uses preview hooks: `.os-is-hover` (styled by native theme hover where present
  and/or the hover enhancement), `.os-is-focus` (baseline outline preview in `os.base`,
  amplified by the focus enhancement), and `.os-is-active` on buttons (theme rules treat it
  like `:active`).
- If you add a token control to the tuning panel, update state, `applyTokenStyles()`,
  `buildTokenCss()`, URL serialization, reset logic, and `syncUI()` together. Prefer reusing the
  `mix()` helper.
- Keyboard accessibility of the playground UI itself matters: native buttons with `aria-pressed`,
  native checkboxes, labelled sliders/outputs, and a focus-visible style are mandatory. Run
  `pnpm test:a11y` before submitting.

## Reviewing visual snapshots

`tests/visual/*.spec.ts` captures `#fixture` for each theme under `faithful`, `modernized` and
`contemporary`, plus Modern Tactile depth levels and dialogs. When updating:

```bash
pnpm build
pnpm exec playwright test -c tests/playwright.config.ts --project=visual --update-snapshots
git status --short tests/visual/__screenshots__
```

Open the changed PNGs in `tests/visual/__screenshots__/` and confirm the differences are
intentional. Do not regenerate snapshots to "make tests pass" without checking that the visual
change matches the intended theme/design update.

## Formatting and linting

- Prettier config: `.prettierrc.json` (double quotes, semicolons, printWidth 100).
- Stylelint config: `stylelint.config.mjs`; class pattern allows `os-*`, `pg-*`, `is-*`;
  token pattern allows `os-*`, `win-*`, `mac-*`, `macos-*`, `aqua-*`, `pg-*` (check the current
  config before adding a new prefix). Source fragments are unwrapped; `@layer` usage is added
  by the build, so do not add layers manually in `src/`.
- Prefer `pnpm format` over hand-formatting; do not mix unrelated formatting churn into a
  focused change.
