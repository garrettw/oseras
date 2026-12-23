# Optional JavaScript fidelity helpers

Oseras is CSS-first: styles, layout, states and accessibility work without JavaScript. A small,
dependency-free script is available for period behaviors that CSS cannot express on native
HTML controls.

It is shipped separately at `@oseras/css/optional/fidelity.js` (`dist/optional/fidelity.js`) and
is never loaded by any stylesheet. Include it only when you want the extra behaviors below.

## What it adds

| Feature                                  | Themes that benefit                                                            | What changes with the script                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Draggable modal dialogs**              | All themes                                                                     | Native `<dialog>` windows can be moved by dragging their `.os-dialog__header` (ignoring buttons, links and fields inside the header). The dialog is clamped to the viewport and returns to its centered position when closed. Without the script, modal dialogs stay where the browser centers them.                                                                                                                                                                                                                                            |
| **Return activates the default button**  | All themes                                                                     | Pressing Enter inside an open dialog (when focus is not on a button, link, textarea, select, contenteditable region or menu) clicks the dialog's enabled `.os-button--primary`, matching the period default-button behavior. Without the script, Enter does nothing unless a native form or button handles it.                                                                                                                                                                                                                                  |
| **Slider fill left of the thumb**        | Windows XP, Windows 7, Mac OS 8/9, Aqua, Leopard, Lion, Yosemite, Big Sur      | The script keeps a `--os-range-progress` value updated on `.os-range` inputs and on input/change events. Theme CSS uses it to paint the filled track segment from the start of the track to the thumb. Without the script, the track renders as a plain groove with no filled segment (the documented CSS-only simplification).                                                                                                                                                                                                                 |
| **Windows 3.1 system-menu box behavior** | Faithful `windows-3.1` (when `modern-controls` / `contemporary` is not active) | In faithful Windows 3.1, `.os-dialog__close` is the left-hand system-menu box: single click opens the `.os-dialog__menu` window menu, double-click closes the dialog, Escape closes only the menu first, and ARIA state (`aria-label="Window menu"`, `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`) is synchronized. Without the script, the styled box still renders but behaves as a ordinary close button and no menu is created. Under `modern-controls` / `contemporary`, the script leaves the top-right × close button alone. |

The script does not replace native `<select>`, date pickers, file dialogs or other controls;
their open panels remain browser/OS-owned. It adds no markup unless the Windows 3.1 system menu
is opened, and it does not require any CSS changes to run.

## Including the script

With a bundler or import map (recommended):

```js
import { initFidelity } from "@oseras/css/optional/fidelity.js";

initFidelity();
```

Or directly in a page as an ES module (place `fidelity.js` wherever your static assets are
served):

```html
<script type="module">
  import { initFidelity } from "/assets/oseras/optional/fidelity.js";
  initFidelity();
</script>
```

The script has no CSS import and no dependency. Include it after your dialog/range markup is
in the DOM (module scripts are deferred by default, so a normal `<script type="module">`
works). Existing native dialog wiring still uses `showModal()`/`close()` as usual; the script
only enhances open dialogs.

### API

```js
import {
  initFidelity,
  destroyFidelity,
  refreshFidelity,
  FIDELITY_DEFAULTS,
} from "@oseras/css/optional/fidelity.js";

const handle = initFidelity(); // document by default
initFidelity(document.querySelector("#app"), { dragDialogs: true });
destroyFidelity();
refreshFidelity();
```

- `initFidelity(root?, options?)` — initializes within `root` (default `document`). Calling it
  again on the same root replaces the previous instance.
- `destroyFidelity(root?)` — removes all listeners, injected Windows 3.1 menus, inline
  position styles, range-progress custom properties and ARIA changes made by the script,
  returning to the CSS-only baseline.
- `refreshFidelity(root?)` — re-syncs Windows 3.1 labels/menus and range progress after you
  change theme/fidelity/enhancement attributes or update range values programmatically. Call
  `initFidelity()` again if you add new dialogs or range inputs to the DOM.
- `FIDELITY_DEFAULTS` — `{ dragDialogs: true, defaultButton: true, rangeFill: true,
win31SystemMenu: true }`.

Options can disable individual behaviors:

```js
initFidelity(document, { rangeFill: false, win31SystemMenu: true });
```

`refreshFidelity()` does not need to be called when using `initFidelity()` in the playground
because the playground controller calls it after stage changes. In your own app, call it after
toggling `data-os-theme`, `data-os-fidelity`, `data-os-enhancements` or disabling/enabling
`modern-controls` on an ancestor.

## Playground

The main playground includes the script by default. Its sidebar has an **Optional JavaScript**
panel with a **Scripted fidelity** checkbox:

- Checked: the script is active — drag dialogs by their title bar, use Enter for a dialog's
  `.os-button--primary`, see range tracks fill to the thumb, and use the faithful Windows 3.1
  system-menu box.
- Unchecked: the script is destroyed, showing the CSS-only baseline (static centered dialogs,
  no range fill, native Windows 3.1 close button without the system menu).

The choice is reflected in the URL as `scripted=0` when disabled (shareable/reload-safe).

## Benefits and limits by theme

- All Windows themes and Mac themes get **dialog dragging** and **Enter default-button**
  behavior; these are desktop interaction conventions rather than visual changes.
- Range fill is visible where the theme CSS defines a `--os-range-progress` track layer:
  Windows XP, Windows 7, Mac OS 8/9, Aqua, Leopard, Lion, Yosemite and Big Sur. It follows the
  input's `min`, `max` and `value`; disabled inputs keep their muted styling and still show the
  fill where CSS does not suppress it.
- Windows 3.1 is the only theme with a custom system menu; the script detects the active theme
  and the `modern-controls`/`contemporary` override from ancestor data attributes.
- The script intentionally does not implement custom select popups, date pickers, file
  dialogs, window resize/minimize/maximize behavior, or real OS-level modal chrome; those stay
  native or are outside the current component set.
