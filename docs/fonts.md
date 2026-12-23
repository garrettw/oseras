# Fonts by theme

Oseras never bundles font files and never loads remote fonts from its own CSS. Each theme
declares an ordered font stack through its `--os-font-family` (UI) and `--os-font-mono`
(monospace) tokens. A font is used when its exact family name is available locally (installed
on the OS, installed by the user, or loaded by your page's own `@font-face`/`<link>` tags);
otherwise the browser moves down the stack to the next available fallback.

The playground page itself loads the documented open/hotlinkable fonts — **Inter**,
**Arimo**, **IBM Plex Mono** (Google Fonts) and **Selawik** (CDN Fonts) — through `<link>`
tags in `apps/playground/src/layouts/Base.astro`, so previews on non-native systems can use
the available substitutes; the theme stacks below decide where they are automatic fallbacks.
The library stylesheets remain free of remote URLs.

The tables below list the exact stacks, their historical target, and where the fonts can be
obtained. Proprietary system fonts cannot legally be hotlinked from a public CDN; use the
licensed system copy, a licensed webfont service, or the open substitutes noted below.

## Windows themes

| Theme            | UI font stack (`--os-font-family`)                                                                 | Mono stack (`--os-font-mono`)                                                 | Where to get the fonts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modern-tactile` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` | Original theme: uses the host OS UI font. No download is needed. Optional web substitutes: [Inter](https://fonts.google.com/specimen/Inter) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) via Google Fonts.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `windows-3.1`    | `"System", "MS Sans Serif", Tahoma, Arimo, Geneva, Verdana, sans-serif`                            | `Fixedsys, "IBM Plex Mono", "Courier New", Courier, monospace`                | `System` and `Fixedsys` are historical Windows bitmap fonts included with licensed classic Windows installs; there is no official web download or CDN. `MS Sans Serif` is documented at [Microsoft Sans Serif](https://learn.microsoft.com/en-us/typography/font-list/microsoft-sans-serif). Open stand-in: [Arimo](https://fonts.google.com/specimen/Arimo).                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `windows-95`     | `"MS Sans Serif", "Microsoft Sans Serif", Tahoma, Arimo, Geneva, Verdana, sans-serif`              | `Fixedsys, "IBM Plex Mono", "Courier New", Courier, monospace`                | MS Sans Serif / Microsoft Sans Serif ship with licensed Windows; see [Microsoft Sans Serif](https://learn.microsoft.com/en-us/typography/font-list/microsoft-sans-serif). Tahoma is included with Windows/Office ([Tahoma reference](https://learn.microsoft.com/en-us/typography/font-list/tahoma)). No official CDN hotlink. Open stand-in: [Arimo](https://fonts.google.com/specimen/Arimo).                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `windows-98`     | same as Windows 95                                                                                 | same as Windows 95                                                            | Same sources as Windows 95.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `windows-2000`   | `Tahoma, "MS Sans Serif", Arimo, Geneva, Verdana, sans-serif`                                      | `"Lucida Console", "IBM Plex Mono", "Courier New", Courier, monospace`        | Tahoma and Lucida Console ship with licensed Windows. References: [Tahoma](https://learn.microsoft.com/en-us/typography/font-list/tahoma), [Lucida Console](https://learn.microsoft.com/en-us/typography/font-list/lucida-console). Open stand-ins: [Arimo](https://fonts.google.com/specimen/Arimo), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `windows-xp`     | `Tahoma, "Trebuchet MS", Arimo, Geneva, Verdana, sans-serif`                                       | `"Lucida Console", "IBM Plex Mono", "Courier New", monospace`                 | Tahoma, Trebuchet MS and Lucida Console ship with licensed Windows/Office. Reference: [Tahoma](https://learn.microsoft.com/en-us/typography/font-list/tahoma). Open stand-ins: Arimo and IBM Plex Mono.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `windows-7`      | `"Segoe UI", Tahoma, Geneva, Verdana, sans-serif`                                                  | `Consolas, "Lucida Console", "Courier New", monospace`                        | Segoe UI and Consolas ship with licensed Windows. References: [Segoe UI](https://learn.microsoft.com/en-us/typography/font-list/segoe-ui), [Consolas](https://learn.microsoft.com/en-us/typography/font-list/consolas). Open Segoe UI metric-compatible substitute: **Selawik** (SIL OFL), available as a [GitHub release download](https://github.com/microsoft/Selawik/releases/download/1.01/Selawik_Release.zip) / [source repository](https://github.com/microsoft/Selawik). A community-hosted stylesheet is linked by the playground at `https://fonts.cdnfonts.com/css/selawik`, but the default Windows 7 stack keeps the native `Tahoma` fallback for rendering quality; override `--os-font-family` to use Selawik if desired (see the `<link>` example below). Open mono substitute: IBM Plex Mono. |

## Classic Mac themes

| Theme            | UI font stack (`--os-font-family`)                                                            | Mono stack (`--os-font-mono`)                       | Where to get the fonts                                                                                                                                                                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `macos-system-6` | `Chicago, "ChicagoFLF", "ChiKareGo2", Geneva, "Helvetica Neue", Helvetica, Arial, sans-serif` | `Monaco, "IBM Plex Mono", "Courier New", monospace` | Chicago and Monaco are Apple system fonts, not licensed for free redistribution or public CDN hotlinking. They ship with classic Mac OS installs/emulators; `ChicagoFLF` and `ChiKareGo2` are local recreation family names listed for convenience if already installed. No official web download. Fallbacks are built in. |
| `macos-system-7` | same as System 6                                                                              | same as System 6                                    | Same sources as System 6.                                                                                                                                                                                                                                                                                                  |
| `macos-8`        | `Charcoal, Geneva, "Helvetica Neue", Helvetica, Arial, sans-serif`                            | `Monaco, "IBM Plex Mono", "Courier New", monospace` | Charcoal (Font Bureau/Apple) and Monaco are proprietary Apple-era system fonts included with classic Mac OS installs; there is no official free web download or CDN hotlink. Fallback: Geneva / Helvetica Neue / Arial.                                                                                                    |
| `macos-9`        | same as Mac OS 8                                                                              | same as Mac OS 8                                    | Same sources as Mac OS 8.                                                                                                                                                                                                                                                                                                  |

## Mac OS X and macOS themes

| Theme            | UI font stack (`--os-font-family`)                                                                                  | Mono stack (`--os-font-mono`)                                                         | Where to get the fonts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `macos-aqua`     | `"Lucida Grande", "Lucida Sans Unicode", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`                     | `Monaco, "IBM Plex Mono", "Courier New", monospace`                                   | Lucida Grande (Bigelow & Holmes) and Monaco are bundled with macOS; they are not freely redistributable or officially CDN-hosted for the web. On non-Apple systems use the fallback stack or an open humanist substitute such as Inter/Noto Sans.                                                                                                                                                                                                                                                                                         |
| `macos-leopard`  | `"Lucida Grande", "Lucida Sans Unicode", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`                     | `Menlo, Monaco, "IBM Plex Mono", "Courier New", monospace`                            | Lucida Grande is bundled with macOS. Monaco is the 10.5-era mono face; Menlo was introduced with 10.6 and is bundled with macOS. No free official webfont/hotlink.                                                                                                                                                                                                                                                                                                                                                                        |
| `macos-lion`     | `"Lucida Grande", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`                                            | `Menlo, Monaco, "IBM Plex Mono", "Courier New", monospace`                            | Lucida Grande and Menlo are bundled with macOS; no official free download or CDN hotlink. Open stand-ins: Inter + IBM Plex Mono.                                                                                                                                                                                                                                                                                                                                                                                                          |
| `macos-yosemite` | `"Helvetica Neue", Inter, Helvetica, Arial, sans-serif`                                                             | `Menlo, Monaco, "IBM Plex Mono", "Courier New", monospace`                            | Helvetica Neue is included with macOS and is available as a licensed webfont through [Adobe Fonts](https://fonts.adobe.com/fonts/helvetica-neue) (requires an Adobe Fonts plan/project; use the project's generated stylesheet URL). Menlo is bundled with macOS. Open alternatives: Inter and IBM Plex Mono.                                                                                                                                                                                                                             |
| `macos-big-sur`  | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif` | `"SF Mono", SFMono-Regular, Menlo, Monaco, "IBM Plex Mono", "Courier New", monospace` | San Francisco (SF Pro) and SF Mono are available from [Apple Developer Fonts](https://developer.apple.com/fonts/) as [SF Pro.dmg](https://devimages-cdn.apple.com/design/resources/download/SF-Pro.dmg) and [SF Mono.dmg](https://devimages-cdn.apple.com/design/resources/download/SF-Mono.dmg). Apple's license permits use for designing/developing on Apple platforms; there is no public web CDN hotlink. On Apple devices `-apple-system` resolves to the system SF face automatically. Open alternatives: Inter and IBM Plex Mono. |

## Hotlinking open substitutes with `<link>`

Because theme CSS never loads external fonts, a `<link>` alone does not activate a new face
unless its family name is already in the theme's stack. Load the font, then override the font
token for the theme (unlayered CSS beats Oseras' layered tokens):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
  rel="stylesheet"
/>

<style>
  [data-os-theme="macos-yosemite"] {
    --os-font-family: "Inter", "Helvetica Neue", Helvetica, Arial, sans-serif;
  }
</style>
```

Monospace substitute (e.g. for Windows 7/2000 monospace or macOS terminal-style text):

```html
<link
  href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
<style>
  [data-os-theme="windows-2000"] {
    --os-font-mono: "IBM Plex Mono", "Lucida Console", monospace;
  }
</style>
```

Windows 7 with the open Selawik face:

```html
<link rel="stylesheet" href="https://fonts.cdnfonts.com/css/selawik" />
<style>
  [data-os-theme="windows-7"] {
    --os-font-family: "Selawik", "Segoe UI", Tahoma, sans-serif;
  }
</style>
```

Arimo is a metric-compatible Arial-like open substitute useful for older Windows/CJK fallback
testing:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Arimo:wght@400;700&display=swap"
  rel="stylesheet"
/>
<style>
  [data-os-theme="windows-95"] {
    --os-font-family: "Arimo", "MS Sans Serif", Tahoma, sans-serif;
  }
</style>
```

Notes:

- **Exact historical fonts** (Chicago, Charcoal, MS Sans Serif, Tahoma, Segoe UI, Lucida
  Grande, Helvetica Neue, SF Pro, etc.) are proprietary system/bundled fonts. Downloading
  them from unofficial font sites or hotlinking unlicensed copies is not recommended; use
  fonts already licensed on your platform or the official vendor links above.
- **Open substitutes** (Inter, Arimo, IBM Plex Mono, Selawik) preserve useful proportions but
  are not pixel-identical replacements for the historical faces.
- **Local recreations** whose names are already in a stack (for example `ChicagoFLF` and
  `ChiKareGo2`) activate automatically when installed, or can be supplied with `@font-face`
  using the same family name.
- **CDN availability is not guaranteed.** For production, self-host downloaded open fonts
  (WOFF2) and serve them from your own origin; the Google Fonts and CDN Fonts links above are
  conveniences for prototyping.
