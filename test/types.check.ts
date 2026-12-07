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
  type ResolvedTheme,
  type ThemeName,
} from '@gmvdotdev/theme-engine';

const name: ThemeName = 'obsidian-luxury';
const preset = THEME_PRESETS[name];
const hex = normalizeHex('#0f766e');
const rgb = hexToRgb(hex);
const lab = rgbToOklab(rgb);
const lch = oklabToOklch(lab);
const back: string = oklabToHex(oklchToOklab(lch));
const backRgb = oklabToRgb(hexToOklab(back));
const backHex = rgbToHex(backRgb);
const lum: number = relativeLuminance(backHex);
const ratio: number = contrastRatio(backHex, '#FFFFFF');
const fg: string = pickReadableText(backHex);
const repaired: string = ensureContrast('#FFF200', '#FFFFFF', 4.5);
const ramp = deriveAccentRamp(backHex);
const resolved: ResolvedTheme = resolveTheme({ theme: name, accent: '#D4AF37' });
const css: string = themeToCss(resolved, ':root');

void [LUXURY_FONT_STACKS, RAMP_KEYS, THEME_NAMES, preset, lum, ratio, fg, repaired, ramp, css];
