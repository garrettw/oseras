/*
 * Oseras optional fidelity script — progressive enhancements only.
 *
 * Everything here is optional. The CSS package renders and works without this
 * file; include it only when you want the extra period behaviors that CSS
 * cannot express. It has no dependencies and does not replace native controls.
 *
 * Usage:
 *   import { initFidelity } from "@oseras/css/optional/fidelity.js";
 *   initFidelity();
 *
 * API:
 *   initFidelity(root?, options?)    Initialize (or reinitialize) within root.
 *   destroyFidelity(root?)           Remove listeners, injected menus and state.
 *   refreshFidelity(root?)           Re-sync after theme/fidelity/DOM changes.
 */

export const FIDELITY_DEFAULTS = Object.freeze({
  dragDialogs: true,
  defaultButton: true,
  rangeFill: true,
  win31SystemMenu: true,
});

const STATES = new WeakMap();

const SYSTEM_MENU_ITEMS = [
  { label: "Restore", mnemonic: "R", disabled: true },
  { label: "Move", mnemonic: "M", disabled: true },
  { label: "Size", mnemonic: "S", disabled: true },
  { label: "Minimize", mnemonic: "N", disabled: true },
  { label: "Maximize", mnemonic: "X", disabled: true },
  { separator: true },
  { label: "Close", mnemonic: "C", action: "close" },
];

const DRAG_STYLE_PROPS = ["position", "margin", "left", "top", "right", "bottom"];

function resolveScope(root) {
  return root ?? (typeof document !== "undefined" ? document : null);
}

function queryAll(scope, selector) {
  return Array.from(scope.querySelectorAll(selector));
}

function closestElement(target) {
  return target instanceof Element ? target : null;
}

function usesModernControls(dialog) {
  return Boolean(
    dialog.closest('[data-os-enhancements~="modern-controls"], [data-os-fidelity="contemporary"]'),
  );
}

function isWin31SystemBoxDialog(dialog) {
  if (usesModernControls(dialog)) return false;
  const themeHost = dialog.closest("[data-os-theme]");
  return themeHost?.getAttribute("data-os-theme") === "windows-3.1";
}

function removeDialogMenu(dialog, returnFocus = false) {
  const menu = dialog.querySelector(".os-dialog__menu");
  const button = dialog.querySelector(".os-dialog__close");
  menu?.remove();
  if (button instanceof HTMLElement) {
    button.setAttribute("aria-expanded", "false");
    button.removeAttribute("aria-controls");
    if (returnFocus && dialog.open) button.focus();
  }
}

function buildSystemMenuItem(item) {
  if (item.separator) {
    const separator = document.createElement("div");
    separator.className = "os-dialog__menu-separator";
    separator.setAttribute("role", "separator");
    return separator;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "os-dialog__menu-item";
  button.setAttribute("role", "menuitem");
  if (item.disabled) {
    button.disabled = true;
    button.setAttribute("aria-disabled", "true");
  }
  if (item.action === "close") button.dataset.systemMenuClose = "";

  const label = item.label ?? "";
  const mnemonic = item.mnemonic ?? "";
  const index = mnemonic ? label.toLowerCase().indexOf(mnemonic.toLowerCase()) : -1;
  if (index >= 0) {
    const underline = document.createElement("u");
    underline.textContent = label[index];
    button.append(label.slice(0, index), underline, label.slice(index + 1));
  } else {
    button.textContent = label;
  }
  return button;
}

function openDialogMenu(dialog) {
  const button = dialog.querySelector(".os-dialog__close");
  if (!(button instanceof HTMLElement)) return;

  removeDialogMenu(dialog);
  const menu = document.createElement("div");
  menu.className = "os-dialog__menu";
  menu.id = `${dialog.id || "os-dialog"}-system-menu`;
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", "Window menu");
  for (const item of SYSTEM_MENU_ITEMS) menu.append(buildSystemMenuItem(item));

  const rect = button.getBoundingClientRect();
  menu.style.left = `${Math.round(rect.left)}px`;
  menu.style.top = `${Math.round(rect.bottom + 2)}px`;
  dialog.append(menu);
  button.setAttribute("aria-expanded", "true");
  button.setAttribute("aria-controls", menu.id);
  menu.querySelector(".os-dialog__menu-item:not(:disabled)")?.focus({ preventScroll: true });
}

function syncDialogSystemBox(dialog, state) {
  const button = dialog.querySelector(".os-dialog__close");
  if (!(button instanceof HTMLElement)) return;

  const originalLabel = state.buttonLabels.get(button) ?? button.getAttribute("aria-label") ?? "";
  const active = state.config.win31SystemMenu && isWin31SystemBoxDialog(dialog);
  button.dataset.osSystemMenu = active ? "true" : "false";

  if (active) {
    button.setAttribute("aria-label", "Window menu");
    button.setAttribute("aria-haspopup", "menu");
    button.setAttribute("aria-expanded", String(Boolean(dialog.querySelector(".os-dialog__menu"))));
    const menu = dialog.querySelector(".os-dialog__menu");
    if (menu?.id) button.setAttribute("aria-controls", menu.id);
    else button.removeAttribute("aria-controls");
  } else {
    removeDialogMenu(dialog);
    button.setAttribute("aria-label", originalLabel || "Close dialog");
    button.removeAttribute("aria-haspopup");
    button.removeAttribute("aria-expanded");
    button.removeAttribute("aria-controls");
    delete button.dataset.osSystemMenu;
    delete button.dataset.osLastClick;
  }
}

function clearSavedPosition(dialog, record) {
  if (!record) return;
  for (const prop of DRAG_STYLE_PROPS) {
    const { value, priority } = record.values[prop] ?? { value: "", priority: "" };
    if (value) dialog.style.setProperty(prop, value, priority);
    else dialog.style.removeProperty(prop);
  }
  delete dialog.dataset.osDragging;
}

function setupDialogDrag(dialog, state, cleanup) {
  const header = dialog.querySelector(".os-dialog__header");
  if (!(header instanceof HTMLElement)) return;

  let active = null;

  const onPointerDown = (event) => {
    if (event.button !== 0 || event.isPrimary === false) return;
    const origin = closestElement(event.target);
    if (
      origin?.closest(
        "button, a[href], input, select, textarea, [role='button'], [contenteditable='true'], .os-dialog__menu",
      )
    ) {
      return;
    }
    if (dialog.querySelector(".os-dialog__menu")) removeDialogMenu(dialog);

    let record = state.dragRecords.get(dialog);
    if (!record) {
      const values = {};
      for (const prop of DRAG_STYLE_PROPS) {
        values[prop] = {
          value: dialog.style.getPropertyValue(prop),
          priority: dialog.style.getPropertyPriority(prop),
        };
      }
      record = { values };
      state.dragRecords.set(dialog, record);
    }

    const rect = dialog.getBoundingClientRect();
    active = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };
    dialog.dataset.osDragging = "true";
    dialog.style.position = "fixed";
    dialog.style.margin = "0px";
    dialog.style.left = `${rect.left}px`;
    dialog.style.top = `${rect.top}px`;
    dialog.style.right = "auto";
    dialog.style.bottom = "auto";
    try {
      header.setPointerCapture(event.pointerId);
    } catch {
      /* Pointer capture is a progressive nicety. */
    }
    event.preventDefault();
  };

  const onPointerMove = (event) => {
    if (!active || event.pointerId !== active.pointerId) return;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const width = dialog.offsetWidth;
    const height = dialog.offsetHeight;
    const left = Math.max(
      0,
      Math.min(event.clientX - active.offsetX, Math.max(0, viewportWidth - width)),
    );
    const top = Math.max(
      0,
      Math.min(event.clientY - active.offsetY, Math.max(0, viewportHeight - height)),
    );
    dialog.style.left = `${Math.round(left)}px`;
    dialog.style.top = `${Math.round(top)}px`;
  };

  const onPointerUp = (event) => {
    if (!active || event.pointerId !== active.pointerId) return;
    active = null;
    try {
      if (header.hasPointerCapture(event.pointerId)) {
        header.releasePointerCapture(event.pointerId);
      }
    } catch {
      /* ignore */
    }
  };

  const onClose = () => {
    active = null;
    const record = state.dragRecords.get(dialog);
    if (record) clearSavedPosition(dialog, record);
  };

  header.addEventListener("pointerdown", onPointerDown);
  header.addEventListener("pointermove", onPointerMove);
  header.addEventListener("pointerup", onPointerUp);
  header.addEventListener("pointercancel", onPointerUp);
  dialog.addEventListener("close", onClose);

  cleanup.push(() => {
    header.removeEventListener("pointerdown", onPointerDown);
    header.removeEventListener("pointermove", onPointerMove);
    header.removeEventListener("pointerup", onPointerUp);
    header.removeEventListener("pointercancel", onPointerUp);
    dialog.removeEventListener("close", onClose);
    clearSavedPosition(dialog, state.dragRecords.get(dialog));
  });
}

function setupDialogDefaultButton(dialog, cleanup) {
  const onKeyDown = (event) => {
    if (!dialog.open || event.key !== "Enter" || event.defaultPrevented) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const origin = closestElement(event.target);
    if (
      origin?.closest(
        "button, a[href], textarea, select, [contenteditable='true'], input[type='button'], input[type='submit'], input[type='reset']",
      )
    ) {
      return;
    }
    if (dialog.querySelector(".os-dialog__menu")) return;
    const primary = dialog.querySelector(
      ".os-button--primary:not(:disabled):not([aria-disabled='true'])",
    );
    if (primary instanceof HTMLElement) {
      event.preventDefault();
      primary.click();
    }
  };
  dialog.addEventListener("keydown", onKeyDown);
  cleanup.push(() => dialog.removeEventListener("keydown", onKeyDown));
}

function setupWin31Dialog(dialog, state, cleanup) {
  const onCancel = (event) => {
    if (dialog.querySelector(".os-dialog__menu")) {
      event.preventDefault();
      removeDialogMenu(dialog, true);
    }
  };
  const onClose = () => removeDialogMenu(dialog);
  dialog.addEventListener("cancel", onCancel);
  dialog.addEventListener("close", onClose);
  cleanup.push(() => {
    dialog.removeEventListener("cancel", onCancel);
    dialog.removeEventListener("close", onClose);
    removeDialogMenu(dialog);
  });
}

function rangeProgressPercent(input) {
  const min = input.min === "" ? 0 : Number(input.min);
  const max = input.max === "" ? 100 : Number(input.max);
  const value = Number(input.value);
  if (!Number.isFinite(min) || !Number.isFinite(max) || !Number.isFinite(value)) return 0;
  if (max <= min) return 0;
  return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
}

function updateRangeFill(input) {
  input.style.setProperty("--os-range-progress", `${rangeProgressPercent(input).toFixed(2)}%`);
}

function setupRangeFill(input, cleanup) {
  const update = () => updateRangeFill(input);
  update();
  input.addEventListener("input", update);
  input.addEventListener("change", update);
  cleanup.push(() => {
    input.removeEventListener("input", update);
    input.removeEventListener("change", update);
    input.style.removeProperty("--os-range-progress");
  });
}

function setupGlobalListeners(scope, state, cleanup) {
  if (!state.config.win31SystemMenu) return;

  const onClick = (event) => {
    const origin = closestElement(event.target);
    if (!origin) return;

    const closeItem = origin.closest("[data-system-menu-close]");
    if (closeItem) {
      const dialog = closeItem.closest("dialog.os-dialog");
      if (dialog instanceof HTMLDialogElement) {
        removeDialogMenu(dialog);
        dialog.close();
      }
      return;
    }

    const openMenu = scope.querySelector(".os-dialog__menu");
    if (
      openMenu &&
      !openMenu.contains(origin) &&
      !origin.closest(".os-dialog__close") &&
      openMenu.closest("dialog")
    ) {
      removeDialogMenu(openMenu.closest("dialog"));
    }

    const button = origin.closest(".os-dialog__close");
    if (!(button instanceof HTMLElement) || button.dataset.osSystemMenu !== "true") return;
    const dialog = button.closest("dialog.os-dialog");
    if (!(dialog instanceof HTMLDialogElement)) return;

    const now = Date.now();
    const previous = Number(button.dataset.osLastClick ?? "0");
    const menuOpen = Boolean(dialog.querySelector(".os-dialog__menu"));
    button.dataset.osLastClick = String(now);
    const isDoubleClick = event.detail >= 2 || (menuOpen && previous > 0 && now - previous < 350);
    if (isDoubleClick) {
      button.dataset.osLastClick = "0";
      removeDialogMenu(dialog);
      dialog.close();
    } else if (menuOpen) {
      removeDialogMenu(dialog, true);
    } else {
      openDialogMenu(dialog);
    }
  };

  scope.addEventListener("click", onClick);
  cleanup.push(() => scope.removeEventListener("click", onClick));
}

/**
 * Initialize optional fidelity enhancements within root.
 * @param {Document | Element} [root]
 * @param {Partial<typeof FIDELITY_DEFAULTS>} [options]
 */
export function initFidelity(root, options = {}) {
  const scope = resolveScope(root);
  if (!scope) return null;
  destroyFidelity(scope);

  const config = { ...FIDELITY_DEFAULTS, ...options };
  const state = {
    config,
    dialogs: queryAll(scope, "dialog.os-dialog"),
    ranges: queryAll(scope, "input.os-range[type='range']"),
    dragRecords: new WeakMap(),
    buttonLabels: new WeakMap(),
    cleanup: [],
  };

  for (const dialog of state.dialogs) {
    const button = dialog.querySelector(".os-dialog__close");
    if (button instanceof HTMLElement) {
      state.buttonLabels.set(button, button.getAttribute("aria-label") ?? "");
    }
    if (config.dragDialogs) setupDialogDrag(dialog, state, state.cleanup);
    if (config.defaultButton) setupDialogDefaultButton(dialog, state.cleanup);
    if (config.win31SystemMenu) setupWin31Dialog(dialog, state, state.cleanup);
    state.cleanup.push(() =>
      syncDialogSystemBox(dialog, { ...state, config: { ...config, win31SystemMenu: false } }),
    );
  }

  if (config.rangeFill) {
    for (const input of state.ranges) setupRangeFill(input, state.cleanup);
  }

  setupGlobalListeners(scope, state, state.cleanup);
  STATES.set(scope, state);
  refreshFidelity(scope);
  return {
    destroy: () => destroyFidelity(scope),
    refresh: () => refreshFidelity(scope),
  };
}

/**
 * Re-synchronize optional behavior after theme/fidelity/DOM changes.
 * @param {Document | Element} [root]
 */
export function refreshFidelity(root) {
  const scope = resolveScope(root);
  if (!scope) return;
  const state = STATES.get(scope);
  if (!state) return;

  for (const dialog of state.dialogs) syncDialogSystemBox(dialog, state);
  if (state.config.rangeFill) {
    for (const input of state.ranges) updateRangeFill(input);
  }
}

/**
 * Remove all optional behavior, listeners and injected elements.
 * @param {Document | Element} [root]
 */
export function destroyFidelity(root) {
  const scope = resolveScope(root);
  if (!scope) return;
  const state = STATES.get(scope);
  if (!state) return;
  for (const fn of state.cleanup.reverse()) {
    try {
      fn();
    } catch {
      /* Keep cleanup best-effort. */
    }
  }
  state.cleanup.length = 0;
  STATES.delete(scope);
}
