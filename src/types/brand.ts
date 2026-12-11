export type LogoConceptId =
  | 'aperture'
  | 'prism'
  | 'eclipse'
  | 'monolith'
  | 'beam'
  | 'helix'
  | 'crest'
  | 'nexus';

export type LockupVariant = 'horizontal' | 'stacked' | 'editorial' | 'mark';

export type SurfacePolarity = 'dark' | 'light';

export type Language = 'en' | 'ar';

export interface BrandPalette {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  darkBg: string;
  darkSurface: string;
  darkText: string;
  darkMuted: string;
  lightBg: string;
  lightSurface: string;
  lightText: string;
  lightMuted: string;
  accent: string;
  accentOnLight: string;
}

export interface LogoConceptMeta {
  id: LogoConceptId;
  index: string;
  name: string;
  nameAr: string;
  subtitle: string;
  subtitleAr: string;
  rationale: string;
  rationaleAr: string;
  bestFor: string;
  bestForAr: string;
}

export interface LogoConfig {
  concept: LogoConceptId;
  lockup: LockupVariant;
  paletteId: string;
  polarity: SurfacePolarity;
  useCustomColors: boolean;
  customBg: string;
  customFg: string;
  customAccent: string;
  customMuted: string;
  letterSpacing: number; // extra tracking in em * 100 (e.g. 14 = 0.14em)
  markScale: number; // 0.85 to 1.15
  showGrid: boolean;
  brandName: string;
  descriptor: string;
  tagline: string;
}
