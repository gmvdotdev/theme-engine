import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import * as themeEngine from '../index.mjs';
import {
  LUXURY_FONT_STACKS,
  RAMP_KEYS,
  THEME_NAMES,
  THEME_PRESETS,
  contrastRatio,
  deriveAccentRamp,
  ensureContrast,
  hexToOklab,
  hexToRgb,
  normalizeHex,
  oklabToHex,
  oklabToOklch,
  oklabToRgb,
  oklchToOklab,
  pickReadableText,
  relativeLuminance,
  resolveTheme,
  rgbToHex,
  rgbToOklab,
  themeToCss,
} from '../index.mjs';

describe('@gmvdotdev/theme-engine', () => {
  it('exposes all 20 documented exports with zero Node.js built-ins', () => {
    const src = readFileSync(new URL('../index.mjs', import.meta.url), 'utf8');
    assert.equal(/\bfrom\s+['"]node:/.test(src), false);
    assert.equal(/\brequire\s*\(/.test(src), false);
    assert.equal(Object.keys(themeEngine).length, 20);
  });

  it('normalizes 3-digit and 6-digit hex codes and converts RGB <-> hex', () => {
    assert.equal(normalizeHex('abc'), '#AABBCC');
    assert.equal(normalizeHex(' #0f766e '), '#0F766E');
    assert.deepEqual(hexToRgb('#0F766E'), { r: 15, g: 118, b: 110 });
    assert.equal(rgbToHex({ r: 15, g: 118, b: 110 }), '#0F766E');
    assert.equal(rgbToHex({ r: -10, g: 300, b: 128 }), '#00FF80');
    assert.throws(() => normalizeHex(123), /must be a string/);
    assert.throws(() => normalizeHex('#GGGGGG'), /Invalid hex color/);
  });

  it('round-trips colors through RGB <-> OKLab <-> OKLCH and gamut-maps out-of-gamut chroma', () => {
    for (const hex of ['#0F766E', '#D4AF37', '#E03E1A', '#1D4ED8', '#FFFFFF', '#0B0C0E']) {
      const rgb = hexToRgb(hex);
      const lab = rgbToOklab(rgb);
      assert.deepEqual(oklabToRgb(lab), rgb);
      assert.equal(oklabToHex(hexToOklab(hex)), hex);

      const lch = oklabToOklch(lab);
      assert.equal(oklabToHex(oklchToOklab(lch)), hex);
    }

    // Out-of-gamut high chroma clamps safely to valid 0..255 RGB bytes
    const mapped = oklabToRgb({ L: 0.7, a: 0.45, b: 0.45 });
    for (const ch of [mapped.r, mapped.g, mapped.b]) {
      assert.ok(ch >= 0 && ch <= 255 && Number.isInteger(ch));
    }
  });

  it('computes WCAG 2.x relativeLuminance, contrastRatio, pickReadableText, and ensureContrast', () => {
    assert.equal(relativeLuminance('#000000'), 0);
    assert.equal(relativeLuminance('#FFFFFF'), 1);
    assert.equal(Number(contrastRatio('#000000', '#FFFFFF').toFixed(2)), 21);

    assert.equal(pickReadableText('#FFFFFF'), '#0B0C0E');
    assert.equal(pickReadableText('#000000'), '#FFFFFF');
    assert.equal(pickReadableText('#FFFFFF', { dark: '#111', light: '#eee' }), '#111111');

    const fixedLight = ensureContrast('#CCCCCC', '#FFFFFF', 4.5);
    assert.ok(contrastRatio(fixedLight, '#FFFFFF') >= 4.5);

    const fixedDark = ensureContrast('#222222', '#0B0C0E', 4.5);
    assert.ok(contrastRatio(fixedDark, '#0B0C0E') >= 4.5);

    // Already passing color stays unchanged
    assert.equal(ensureContrast('#0F172A', '#FFFFFF', 7.0), '#0F172A');
  });

  it('derives an 8-step OKLCH accent ramp preserving base hex at step 500', () => {
    const { base, ramp, steps } = deriveAccentRamp('#ff4d1c');
    assert.equal(base, '#FF4D1C');
    assert.equal(steps.length, 8);
    assert.deepEqual(Object.keys(ramp), [...RAMP_KEYS]);
    assert.equal(ramp['500'], '#FF4D1C');

    const lightnesses = RAMP_KEYS.map(key => hexToOklab(ramp[key]).L);
    for (let i = 1; i < lightnesses.length; i++) {
      if (RAMP_KEYS[i] !== '500' && RAMP_KEYS[i - 1] !== '500') {
        assert.ok(lightnesses[i] < lightnesses[i - 1], `Expected step ${RAMP_KEYS[i]} darker than ${RAMP_KEYS[i - 1]}`);
      }
    }
    assert.ok(lightnesses[0] > 0.9);
    assert.ok(lightnesses[lightnesses.length - 1] < 0.4);
  });

  it('resolves all 10 presets with guaranteed WCAG AA/AAA readability and valid CSS variables', () => {
    assert.equal(THEME_NAMES.length, 10);
    for (const name of THEME_NAMES) {
      assert.ok(THEME_PRESETS[name]);
      const theme = resolveTheme({ theme: name });
      assert.equal(theme.name, name);
      assert.equal(theme.steps.length, 8);
      assert.ok(theme.contrast.inkOnBg >= 7.0, `${name} inkOnBg`);
      assert.ok(theme.contrast.mutedOnBg >= 4.5, `${name} mutedOnBg`);
      assert.ok(theme.contrast.accentTextOnBg >= 4.5, `${name} accentTextOnBg`);
      assert.ok(theme.contrast.onAccent >= 4.5, `${name} onAccent`);
      assert.ok(theme.contrast.badge >= 4.5, `${name} badge`);
      assert.ok(contrastRatio(theme.palette.surfaceInk, theme.palette.surface) >= 7.0);
      assert.ok(contrastRatio(theme.palette.accentText, theme.palette.surface) >= 4.5);

      const css = themeToCss(theme, '[data-theme="demo"]');
      assert.ok(css.startsWith('[data-theme="demo"] {'));
      assert.ok(css.includes('--bg:'));
      assert.ok(css.includes('--accent-50:'));
      assert.ok(css.includes('--accent-700:'));
      assert.ok(css.includes('--font-display-serif:'));
    }
    assert.ok(LUXURY_FONT_STACKS.displaySerif.includes('Didot'));
  });

  it('auto-repairs extreme low-contrast custom accents on light and dark themes', () => {
    const light = resolveTheme({ theme: 'clinical-white', accent: '#FFF200' });
    assert.ok(contrastRatio(light.palette.accentText, light.palette.bg) >= 4.5);
    assert.ok(contrastRatio(light.palette.onAccent, light.palette.accent) >= 4.5);

    const dark = resolveTheme({ theme: 'obsidian-luxury', accent: '#0F172A' });
    assert.ok(contrastRatio(dark.palette.accentText, dark.palette.bg) >= 4.5);
    assert.ok(contrastRatio(dark.palette.onAccent, dark.palette.accent) >= 4.5);

    assert.throws(() => resolveTheme({ theme: 'unknown' }), /Unknown theme preset/);
  });
});
