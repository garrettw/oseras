/** @type {import('stylelint').Config} */
export default {
  extends: ["stylelint-config-standard"],
  ignoreFiles: ["**/dist/**", "**/node_modules/**"],
  rules: {
    "selector-class-pattern": [
      "^(os|pg|is)-[a-z0-9]+(?:[-_]{1,2}[a-z0-9]+)*$",
      { message: "Class names must use the os-, pg-, or is- prefix." },
    ],
    "custom-property-pattern": [
      "^(os|win|win7|win31|win98|win2k|mac|macos|aqua|xp|leopard|lion|yos|bigsur|pg)-[a-z0-9]+(?:-[a-z0-9]+)*$",
      {},
    ],
    "custom-property-empty-line-before": null,
    "declaration-empty-line-before": null,
    "no-descending-specificity": null,
    "no-duplicate-selectors": null,
    "alpha-value-notation": null,
    "color-function-notation": "modern",
    "value-keyword-case": null,
    "property-no-vendor-prefix": null,
    "value-no-vendor-prefix": null,
    "selector-no-vendor-prefix": null,
    "media-feature-range-notation": "context",
    "rule-empty-line-before": [
      "always-multi-line",
      { except: ["first-nested"], ignore: ["after-comment"] },
    ],
    "at-rule-empty-line-before": [
      "always",
      {
        except: ["blockless-after-same-name-blockless", "first-nested"],
        ignore: ["after-comment"],
      },
    ],
    "comment-empty-line-before": [
      "always",
      { except: ["first-nested"], ignore: ["stylelint-commands"] },
    ],
    "custom-property-no-missing-var-function": true,
    "declaration-block-no-redundant-longhand-properties": null,
  },
};
