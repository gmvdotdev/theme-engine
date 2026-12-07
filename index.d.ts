export type ThemeName =
  | 'clinical-white'
  | 'obsidian-luxury'
  | 'bold-dtc'
  | 'warm-editorial'
  | 'amazon-clean'
  | 'editorial-ecru'
  | 'obsidian-keynote'
  | 'brutalist-stone'
  | 'rhode-blush'
  | 'espresso-linen';

export type RampKey = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700';

export type AccentRamp = Record<RampKey, string>;

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface OklabColor {
  L: number;
  a: number;
  b: number;
}

export interface OklchColor {
  L: number;
  C: number;
  H: number;
}

export interface ThemePreset {
  readonly name: ThemeName;
  readonly label: string;
  readonly isDark: boolean;
  readonly bg: string;
  readonly surface: string;
  readonly surfaceAlt: string;
  readonly ink: string;
  readonly muted: string;
  readonly border: string;
  readonly accent: string;
  readonly shadowColor: string;
  readonly fontDisplay: string;
  readonly fontDisplaySerif?: string;
  readonly fontSans: string;
  readonly fontMono: string;
}

export interface ReadableTextOptions {
  dark?: string;
  light?: string;
}

export interface DerivedAccentRamp {
  base: string;
  ramp: AccentRamp;
  steps: string[];
}

export interface ResolveThemeOptions {
  theme?: ThemeName;
  accent?: string;
}

export interface ResolvedPalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  surfaceInk: string;
  muted: string;
  border: string;
  accent: string;
  accentHover: string;
  accentText: string;
  onAccent: string;
  accentSoft: string;
  accentBorder: string;
  badgeBg: string;
  badgeFg: string;
  shadowColor: string;
}

export interface ResolvedContrastMetrics {
  inkOnBg: number;
  mutedOnBg: number;
  accentTextOnBg: number;
  onAccent: number;
  badge: number;
}

export type ThemeCssVarName =
  | '--bg'
  | '--surface'
  | '--surface-alt'
  | '--ink'
  | '--surface-ink'
  | '--muted'
  | '--border'
  | '--accent'
  | '--accent-hover'
  | '--accent-text'
  | '--on-accent'
  | '--accent-soft'
  | '--accent-border'
  | '--badge-bg'
  | '--badge-fg'
  | '--shadow-color'
  | '--font-display'
  | '--font-display-serif'
  | '--font-sans'
  | '--font-mono'
  | '--accent-50'
  | '--accent-100'
  | '--accent-200'
  | '--accent-300'
  | '--accent-400'
  | '--accent-500'
  | '--accent-600'
  | '--accent-700';

export interface ResolvedTheme {
  name: ThemeName;
  label: string;
  isDark: boolean;
  palette: ResolvedPalette;
  ramp: AccentRamp;
  steps: string[];
  contrast: ResolvedContrastMetrics;
  cssVars: Record<ThemeCssVarName, string>;
}

export declare const LUXURY_FONT_STACKS: Readonly<{
  displaySerif: string;
  displaySans: string;
  sans: string;
  mono: string;
}>;
export declare const THEME_PRESETS: Readonly<Record<ThemeName, ThemePreset>>;
export declare const THEME_NAMES: readonly ThemeName[];
export declare const RAMP_KEYS: readonly RampKey[];

export declare function normalizeHex(input: string): string;
export declare function hexToRgb(hex: string): RgbColor;
export declare function rgbToHex(rgb: RgbColor): string;
export declare function rgbToOklab(rgb: RgbColor): OklabColor;
export declare function oklabToRgb(lab: OklabColor): RgbColor;
export declare function hexToOklab(hex: string): OklabColor;
export declare function oklabToHex(lab: OklabColor): string;
export declare function oklabToOklch(lab: OklabColor): OklchColor;
export declare function oklchToOklab(lch: OklchColor): OklabColor;
export declare function relativeLuminance(hex: string): number;
export declare function contrastRatio(fgHex: string, bgHex: string): number;
export declare function pickReadableText(bgHex: string, options?: ReadableTextOptions): string;
export declare function ensureContrast(fgHex: string, bgHex: string, minRatio?: number): string;
export declare function deriveAccentRamp(accentHex: string): DerivedAccentRamp;
export declare function resolveTheme(options?: ResolveThemeOptions): ResolvedTheme;
export declare function themeToCss(resolvedTheme: ResolvedTheme, selector?: string): string;
