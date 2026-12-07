# @gmvdotdev/theme-engine

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/gmvdotdev/theme-engine/blob/main/LICENSE)
[![Dependencies: 0](https://img.shields.io/badge/Dependencies-0-10B981.svg)](#features)
[![Universal ESM](https://img.shields.io/badge/Format-Universal_ESM-635BFF.svg)](#quick-start)
[![TypeScript Types](https://img.shields.io/badge/Types-Included-3178C6.svg)](index.d.ts)

Zero-dependency universal ESM **OKLab / OKLCH perceptual color ramp generator**, **WCAG 2.x contrast auto-repair resolver**, and **CSS custom property theme engine** built for e-commerce storefronts, ad rendering pipelines, and design systems.

- **Zero dependencies, zero Node.js built-ins** — runs identically in Node.js (`>=20`), browsers, Deno, Bun, and Cloudflare Workers.
- **Perceptually uniform OKLab/OKLCH math** — binary-search chroma gamut mapping into sRGB preserves hue and lightness cleanly.
- **Guaranteed WCAG AA/AAA readability** — every resolved theme guarantees `ink` `>= 7.0:1`, `muted` `>= 4.5:1`, `accentText` `>= 4.5:1`, `onAccent` `>= 4.5:1`, and `badge` `>= 4.5:1`, automatically repairing low-contrast custom brand accents (like `#FFF200` on white or `#0F172A` on obsidian).
- **10 curated e-commerce & editorial presets** (`clinical-white`, `obsidian-luxury`, `bold-dtc`, `warm-editorial`, `amazon-clean`, `editorial-ecru`, `obsidian-keynote`, `brutalist-stone`, `rhode-blush`, `espresso-linen`).
- **Complete TypeScript definitions** included in [`index.d.ts`](index.d.ts) covering all 20 exports.

---

## Quick Start

```bash
git clone https://github.com/gmvdotdev/theme-engine.git
```

### Generate an OKLCH accent ramp & full WCAG-repaired CSS theme

```js
import { resolveTheme, themeToCss } from '@gmvdotdev/theme-engine';

// Bright yellow fails WCAG (<1.1:1) on white — accentText & onAccent auto-repair cleanly.
const theme = resolveTheme({
  theme: 'clinical-white',
  accent: '#FFF200',
});

console.log(theme.contrast);
// { inkOnBg: 17.85, mutedOnBg: 7.58, accentTextOnBg: >=4.5, onAccent: >=4.5, badge: >=4.5 }

console.log(theme.ramp);
// { '50': '#...', '100': '#...', ..., '500': '#FFF200', '600': '#...', '700': '#...' }

const css = themeToCss(theme, ':root');
// :root {
//   --bg: #FFFFFF;
//   --surface: #F6F8FA;
//   ...
//   --accent-500: #FFF200;
// }
```

### Standalone OKLab / OKLCH & WCAG utilities

```js
import {
  deriveAccentRamp,
  ensureContrast,
  contrastRatio,
  pickReadableText,
  hexToOklab,
  oklabToOklch,
  oklchToOklab,
  oklabToHex,
} from '@gmvdotdev/theme-engine';

const { ramp, steps } = deriveAccentRamp('#0F766E');
const accessible = ensureContrast('#CCCCCC', '#FFFFFF', 4.5);
console.log(contrastRatio(accessible, '#FFFFFF')); // >= 4.5
console.log(pickReadableText('#0F766E'));          // '#FFFFFF'

const lch = oklabToOklch(hexToOklab('#D4AF37'));
const lighter = oklabToHex(oklchToOklab({ ...lch, L: Math.min(1, lch.L + 0.12) }));
```

---

## Built-In Theme Presets (`THEME_NAMES`)

| Preset | Mode | Background | Ink | Default Accent |
| --- | :---: | --- | --- | --- |
| `clinical-white` | Light | `#FFFFFF` | `#0F172A` | `#0F766E` |
| `obsidian-luxury` | Dark | `#0B0C0E` | `#F8FAFC` | `#D4AF37` |
| `bold-dtc` | Light | `#FFFBF5` | `#111111` | `#E03E1A` |
| `warm-editorial` | Light | `#F5EFE6` | `#1F1B18` | `#9A4E2E` |
| `amazon-clean` | Light | `#FFFFFF` | `#111827` | `#1D4ED8` |
| `editorial-ecru` | Light | `#F5F2EB` | `#141413` | `#8C6A4A` |
| `obsidian-keynote` | Dark | `#0B0B0D` | `#F5F4F0` | `#C8B08A` |
| `brutalist-stone` | Light | `#E6E5E1` | `#18191B` | `#2F3237` |
| `rhode-blush` | Light | `#F6EFEA` | `#2A1F1B` | `#B47B6B` |
| `espresso-linen` | Dark | `#1B1613` | `#F4EFE6` | `#C78A52` |

---

## All 20 Exports

- **Constants:** `THEME_PRESETS`, `THEME_NAMES`, `RAMP_KEYS`, `LUXURY_FONT_STACKS`
- **Hex / RGB:** `normalizeHex`, `hexToRgb`, `rgbToHex`
- **OKLab / OKLCH:** `rgbToOklab`, `oklabToRgb`, `hexToOklab`, `oklabToHex`, `oklabToOklch`, `oklchToOklab`
- **WCAG Contrast:** `relativeLuminance`, `contrastRatio`, `pickReadableText`, `ensureContrast`
- **Ramps & Themes:** `deriveAccentRamp`, `resolveTheme`, `themeToCss`

---

## Development

```bash
npm run check
npm test
```

## Related GMV Open-Source Projects

- **[GMV Open Agent Skills (`gmv.dev/skills`)](https://gmv.dev/skills)** — 28 MIT-licensed e-commerce Agent Skills powered by `theme-engine`
- **[GMV Free E-Commerce Tools (`gmv.dev/free-tools`)](https://gmv.dev/free-tools)** — interactive browser utilities for store operators & developers
- **[`github.com/gmvdotdev/layout-guard`](https://github.com/gmvdotdev/layout-guard)** — zero-dependency DOM collision, text overflow & vertical ad safe-zone checker
- **[`github.com/gmvdotdev/dtc-product-pack`](https://github.com/gmvdotdev/dtc-product-pack)** — 12 CC0-1.0 transparent `1200×1200` RGBA product cutout PNGs

## License

[MIT](LICENSE) © 2026 GMV (gmv.dev)
