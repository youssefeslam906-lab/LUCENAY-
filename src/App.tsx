import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Download, Eye, Grid3X3, Moon, RotateCcw, Sun } from 'lucide-react';
import { BrandGuidelines } from './components/BrandGuidelines';
import { BrandMockups } from './components/BrandMockups';
import { Header } from './components/Header';
import {
  isLightHex,
  LucenayLogo,
  renderMarkPaths,
  resolveColors,
  triggerPngDownload,
  triggerSvgDownload,
} from './components/LucenayLogo';
import {
  BRAND_PALETTES,
  COPY,
  LOCKUP_OPTIONS,
  LOGO_CONCEPTS,
  QUICK_COLOR_SWATCHES,
} from './data/brandPresets';
import { BrandPalette, Language, LogoConfig, SurfacePolarity } from './types/brand';

type ColorChannel = 'customBg' | 'customFg' | 'customAccent' | 'customMuted';

const STORAGE_CONFIG_KEY = 'lucenay_studio_config_v1';
const STORAGE_LANG_KEY = 'lucenay_studio_lang_v1';

const DEFAULT_CONFIG: LogoConfig = {
  concept: 'aperture',
  lockup: 'horizontal',
  paletteId: 'obsidian-amber',
  polarity: 'dark',
  useCustomColors: false,
  customBg: '#0A0A0C',
  customFg: '#F6F5F1',
  customAccent: '#E5A93B',
  customMuted: '#A1A1AA',
  letterSpacing: 14,
  markScale: 1,
  showGrid: false,
  brandName: 'LUCENAY',
  descriptor: '{agency}',
  tagline: '(see beyond create impact)',
};

const isHex6 = (val: unknown): val is string =>
  typeof val === 'string' && /^#[0-9A-Fa-f]{6}$/.test(val);

function HexInput({
  value,
  ariaLabel,
  onCommit,
}: {
  value: string;
  ariaLabel: string;
  onCommit: (hex: string) => void;
}) {
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  return (
    <input
      dir="ltr"
      type="text"
      maxLength={7}
      value={draft}
      onChange={(e) => {
        const raw = e.target.value;
        setDraft(raw);
        const trimmed = raw.trim();
        const normalized = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
        if (isHex6(normalized)) {
          onCommit(normalized);
        }
      }}
      onBlur={() => {
        const trimmed = draft.trim();
        const normalized = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
        if (isHex6(normalized)) {
          onCommit(normalized);
          setDraft(normalized);
        } else {
          setDraft(value);
        }
      }}
      aria-label={ariaLabel}
      className="font-mono-spec mt-2 w-full rounded-md border border-black/10 bg-white px-2 py-1 text-[11px] text-[#0C0C0E] focus:border-[#0C0C0E] focus:outline-none"
    />
  );
}

function loadInitialConfig(): LogoConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<LogoConfig> | null;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_CONFIG;
    const validConcept = LOGO_CONCEPTS.some((c) => c.id === parsed.concept)
      ? parsed.concept!
      : DEFAULT_CONFIG.concept;
    const validLockup = LOCKUP_OPTIONS.some((l) => l.id === parsed.lockup)
      ? parsed.lockup!
      : DEFAULT_CONFIG.lockup;
    const validPalette = BRAND_PALETTES.some((p) => p.id === parsed.paletteId)
      ? parsed.paletteId!
      : DEFAULT_CONFIG.paletteId;
    return {
      concept: validConcept,
      lockup: validLockup,
      paletteId: validPalette,
      polarity: parsed.polarity === 'light' ? 'light' : 'dark',
      useCustomColors: Boolean(parsed.useCustomColors),
      customBg: isHex6(parsed.customBg) ? parsed.customBg : DEFAULT_CONFIG.customBg,
      customFg: isHex6(parsed.customFg) ? parsed.customFg : DEFAULT_CONFIG.customFg,
      customAccent: isHex6(parsed.customAccent)
        ? parsed.customAccent
        : DEFAULT_CONFIG.customAccent,
      customMuted: isHex6(parsed.customMuted)
        ? parsed.customMuted
        : DEFAULT_CONFIG.customMuted,
      letterSpacing:
        typeof parsed.letterSpacing === 'number' &&
        parsed.letterSpacing >= 6 &&
        parsed.letterSpacing <= 24
          ? parsed.letterSpacing
          : DEFAULT_CONFIG.letterSpacing,
      markScale:
        typeof parsed.markScale === 'number' &&
        parsed.markScale >= 0.85 &&
        parsed.markScale <= 1.15
          ? parsed.markScale
          : DEFAULT_CONFIG.markScale,
      showGrid: Boolean(parsed.showGrid),
      brandName:
        typeof parsed.brandName === 'string'
          ? parsed.brandName
          : DEFAULT_CONFIG.brandName,
      descriptor:
        typeof parsed.descriptor === 'string'
          ? parsed.descriptor
          : DEFAULT_CONFIG.descriptor,
      tagline:
        typeof parsed.tagline === 'string'
          ? parsed.tagline
          : DEFAULT_CONFIG.tagline,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

function loadInitialLang(): Language {
  try {
    const raw = window.localStorage.getItem(STORAGE_LANG_KEY);
    return raw === 'ar' || raw === 'en' ? raw : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [config, setConfig] = useState<LogoConfig>(loadInitialConfig);
  const [lang, setLang] = useState<Language>(loadInitialLang);
  const [activeChannel, setActiveChannel] = useState<ColorChannel>('customAccent');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  const t = COPY[lang];
  const isAr = lang === 'ar';

  const activePalette = useMemo(
    () => BRAND_PALETTES.find((p) => p.id === config.paletteId) ?? BRAND_PALETTES[0],
    [config.paletteId]
  );

  const activeConcept = useMemo(
    () => LOGO_CONCEPTS.find((c) => c.id === config.concept) ?? LOGO_CONCEPTS[0],
    [config.concept]
  );

  const stageColors = resolveColors(activePalette, config.polarity, config);

  const handleSelectPalette = (pal: BrandPalette, targetPolarity: SurfacePolarity = config.polarity) => {
    const resolved = resolveColors(pal, targetPolarity);
    setConfig((prev) => ({
      ...prev,
      paletteId: pal.id,
      polarity: targetPolarity,
      useCustomColors: false,
      customBg: resolved.bg,
      customFg: resolved.fg,
      customAccent: resolved.accent,
      customMuted: resolved.muted,
    }));
  };

  const handleColorChannelChange = (channel: ColorChannel, hex: string) => {
    setConfig((prev) => ({
      ...prev,
      useCustomColors: true,
      [channel]: hex,
    }));
  };

  const handleSwapCustomBgFg = () => {
    setConfig((prev) => ({
      ...prev,
      useCustomColors: true,
      customBg: stageColors.fg,
      customFg: stageColors.bg,
      customAccent: stageColors.accent,
      customMuted: stageColors.muted,
    }));
  };

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
  };

  return (
    <div
      id="top"
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F6F5F2] text-[#0C0C0E]"
    >
      <Header
        lang={lang}
        onDownloadSvg={() => triggerSvgDownload(config, activePalette, false)}
      />

      <main className="mx-auto max-w-[1280px] px-6 pb-24 pt-10 sm:pt-14">
        {/* HERO + FLAGSHIP LOGO STAGE */}
        <section className="space-y-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#52525B]">
                {t.heroKicker}
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#0C0C0E] sm:text-5xl text-balance leading-[1.1]">
                {t.heroTitle}
              </h1>
              <p className="text-sm leading-relaxed text-[#52525B] sm:text-base max-w-[65ch]">
                {t.heroDesc}
              </p>
            </div>

            {/* Workspace Toolbar Controls (Language + Quick Export) */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                role="group"
                aria-label="Language switcher"
                className="inline-flex items-center rounded-lg border border-black/10 bg-white p-1"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#0C0C0E] text-[#F6F5F2]'
                      : 'text-[#52525B] hover:text-[#0C0C0E]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ar')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'ar'
                      ? 'bg-[#0C0C0E] text-[#F6F5F2]'
                      : 'text-[#52525B] hover:text-[#0C0C0E]'
                  }`}
                >
                  عربي
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerPngDownload(config, activePalette, true).catch(() => {
                    triggerSvgDownload(config, activePalette, true);
                  });
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#0C0C0E] transition-colors duration-150 hover:bg-[#ECEAE4] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.exportPng}</span>
              </button>
            </div>
          </div>

          {/* DOMINANT FOCAL STAGE */}
          <div className="overflow-hidden rounded-2xl border border-black/10 shadow-sm">
            {/* Stage Top Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 bg-white px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F2F0EA] p-1">
                {LOCKUP_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, lockup: opt.id }))}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      config.lockup === opt.id
                        ? 'bg-white text-[#0C0C0E] shadow-xs'
                        : 'text-[#52525B] hover:text-[#0C0C0E]'
                    }`}
                  >
                    {isAr ? opt.labelAr : opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextPolarity: SurfacePolarity =
                      config.polarity === 'dark' ? 'light' : 'dark';
                    handleSelectPalette(activePalette, nextPolarity);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#0C0C0E] transition-colors duration-150 hover:bg-[#ECEAE4] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {config.polarity === 'dark' ? (
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {config.polarity === 'dark'
                      ? t.controls.lightCanvas
                      : t.controls.darkCanvas}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, showGrid: !prev.showGrid }))
                  }
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    config.showGrid
                      ? 'border-[#0C0C0E] bg-[#0C0C0E] text-white'
                      : 'border-black/10 bg-[#FAF9F6] text-[#0C0C0E] hover:bg-[#ECEAE4]'
                  }`}
                >
                  <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.controls.constructionGrid}</span>
                </button>
              </div>
            </div>

            {/* Live Vector Stage (LTR locked so English typography stays precise) */}
            <div
              dir="ltr"
              className={`relative flex min-h-[340px] sm:min-h-[420px] items-center justify-center px-6 py-12 sm:px-14 transition-colors duration-200 ${
                config.showGrid
                  ? isLightHex(stageColors.bg)
                    ? 'studio-grid-light'
                    : 'studio-grid-dark'
                  : ''
              }`}
              style={{ backgroundColor: stageColors.bg }}
            >
              <div
                className={`w-full transition-transform duration-200 ${
                  config.lockup === 'mark'
                    ? 'max-w-[230px]'
                    : config.lockup === 'stacked'
                    ? 'max-w-[460px]'
                    : 'max-w-[680px]'
                }`}
              >
                <LucenayLogo
                  id="lucenay-primary-stage-svg"
                  config={config}
                  palette={activePalette}
                  className="h-auto w-full"
                />
              </div>
            </div>

            {/* Stage Metadata Bar (Unboxed metadata, zero pills) */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 bg-white px-6 py-3.5 text-xs text-[#52525B]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#0C0C0E]">
                  {activeConcept.index}. {isAr ? activeConcept.nameAr : activeConcept.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {config.useCustomColors
                    ? isAr
                      ? 'ألوان مخصصة'
                      : 'Custom Colors'
                    : isAr
                    ? activePalette.nameAr
                    : activePalette.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isAr ? activeConcept.bestForAr : activeConcept.bestFor}</span>
              </div>
              <span className="font-mono-spec text-[11px]">
                SVG Vector · 2400px PNG Ready
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 1: FOUR BESPOKE LOGO CONCEPTS */}
        <section id="concepts" className="mt-20 scroll-mt-24 space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0C0C0E] sm:text-3xl">
                {t.conceptsHeading}
              </h2>
              <p className="mt-1 text-sm text-[#52525B]">{t.conceptsSub}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {LOGO_CONCEPTS.map((concept) => {
              const isSelected = config.concept === concept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, concept: concept.id }))
                  }
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-start transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0E] ${
                    isSelected
                      ? 'border-[#0C0C0E] bg-white shadow-sm'
                      : 'border-black/10 bg-white/70 hover:border-black/30 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-spec font-semibold text-[#52525B]">
                        {concept.index}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 font-medium text-[#0C0C0E]">
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isAr ? 'مفعّل' : 'Active'}</span>
                        </span>
                      )}
                    </div>

                    {/* Concept Emblem + Mini Wordmark Preview */}
                    <div
                      dir="ltr"
                      className="mt-4 flex h-36 flex-col items-center justify-center rounded-xl transition-colors duration-150"
                      style={{ backgroundColor: stageColors.bg }}
                    >
                      <svg viewBox="0 0 100 100" className="h-14 w-14">
                        {renderMarkPaths(
                          concept.id,
                          stageColors.fg,
                          stageColors.accent
                        )}
                      </svg>
                      <span
                        className="font-display mt-2 text-xs font-bold tracking-[0.18em]"
                        style={{ color: stageColors.fg }}
                      >
                        {config.brandName || 'LUCENAY'}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-base font-bold text-[#0C0C0E]">
                      {isAr ? concept.nameAr : concept.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#52525B]">
                      {isAr ? concept.subtitleAr : concept.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#52525B]">
                      {isAr ? concept.rationaleAr : concept.rationale}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: STUDIO CUSTOMIZER */}
        <section id="customizer" className="mt-20 scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0C0C0E] sm:text-3xl">
                {t.customizerHeading}
              </h2>
              <p className="mt-1 text-sm text-[#52525B]">{t.customizerSub}</p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3.5 py-2 text-xs font-medium text-[#0C0C0E] transition-colors duration-150 hover:bg-[#ECEAE4] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.controls.resetDefaults}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Palette Picker (8 curated agency presets) */}
            <div className="lg:col-span-6 rounded-2xl border border-black/10 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-base font-semibold text-[#0C0C0E]">
                  {t.controls.palette}
                </h3>
                <span className="font-mono-spec text-[11px] text-[#52525B]">
                  {BRAND_PALETTES.length} Presets
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BRAND_PALETTES.map((pal) => {
                  const selected = !config.useCustomColors && pal.id === config.paletteId;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => handleSelectPalette(pal)}
                      className={`flex flex-col justify-between rounded-xl border p-3.5 text-start transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#0C0C0E] bg-[#FAF9F6] shadow-xs'
                          : 'border-black/10 bg-white hover:border-black/25'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-4 w-4 rounded border border-black/10"
                          style={{ backgroundColor: pal.darkBg }}
                        />
                        <span
                          className="h-4 w-4 rounded border border-black/10"
                          style={{ backgroundColor: pal.lightBg }}
                        />
                        <span
                          className="h-4 w-4 rounded border border-black/10"
                          style={{ backgroundColor: pal.accent }}
                        />
                      </div>
                      <div className="mt-2.5">
                        <p className="text-xs font-semibold text-[#0C0C0E]">
                          {isAr ? pal.nameAr : pal.name}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#52525B]">
                          {isAr ? pal.descriptionAr : pal.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Custom Color Studio + Proportions & Copy Inspector */}
            <div className="lg:col-span-6 rounded-2xl border border-black/10 bg-white p-6 sm:p-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-[#0C0C0E]">
                    {t.controls.customColors}
                  </h3>
                  <button
                    type="button"
                    onClick={handleSwapCustomBgFg}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] font-medium text-[#0C0C0E] transition-colors duration-150 hover:bg-[#ECEAE4] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                    <span>{t.controls.swapInvert}</span>
                  </button>
                </div>

                {/* 4 Direct Color Channel Pickers */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {(
                    [
                      { key: 'customBg', label: t.controls.customBg, value: stageColors.bg },
                      { key: 'customFg', label: t.controls.customFg, value: stageColors.fg },
                      { key: 'customAccent', label: t.controls.customAccent, value: stageColors.accent },
                      { key: 'customMuted', label: t.controls.customMuted, value: stageColors.muted },
                    ] as const
                  ).map((item) => {
                    const isActiveChannel = activeChannel === item.key;
                    const safePickerHex = /^#[0-9A-Fa-f]{6}$/.test(item.value)
                      ? item.value
                      : '#000000';
                    return (
                      <div
                        key={item.key}
                        onClick={() => setActiveChannel(item.key)}
                        className={`rounded-xl border p-2.5 transition-all duration-150 cursor-pointer ${
                          isActiveChannel
                            ? 'border-[#0C0C0E] bg-[#FAF9F6]'
                            : 'border-black/10 bg-white hover:border-black/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor={`picker-${item.key}`}
                            className="text-[11px] font-semibold text-[#0C0C0E] truncate"
                          >
                            {item.label}
                          </label>
                          <input
                            id={`picker-${item.key}`}
                            type="color"
                            value={safePickerHex}
                            onChange={(e) =>
                              handleColorChannelChange(item.key, e.target.value)
                            }
                            aria-label={item.label}
                            className="h-6 w-7 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
                          />
                        </div>
                        <HexInput
                          value={safePickerHex}
                          ariaLabel={`${item.label} hex`}
                          onCommit={(hex) => handleColorChannelChange(item.key, hex)}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Quick Full-Spectrum Swatches for Selected Channel */}
                <div className="mt-3.5 rounded-xl border border-black/10 bg-[#FAF9F6] p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-[#52525B]">
                    <span>
                      {isAr
                        ? 'اختر لون سريع للعنصر المحدد:'
                        : 'Quick-pick spectrum for selected layer:'}
                    </span>
                    <span className="font-mono-spec font-semibold text-[#0C0C0E]">
                      {activeChannel === 'customBg'
                        ? t.controls.customBg
                        : activeChannel === 'customFg'
                        ? t.controls.customFg
                        : activeChannel === 'customAccent'
                        ? t.controls.customAccent
                        : t.controls.customMuted}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_COLOR_SWATCHES.map((swatch) => (
                      <button
                        key={swatch}
                        type="button"
                        onClick={() => handleColorChannelChange(activeChannel, swatch)}
                        aria-label={`Set color ${swatch}`}
                        className="h-6 w-6 rounded-md border border-black/15 transition-transform duration-100 hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0E]"
                        style={{ backgroundColor: swatch }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-black/10 pt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="tracking-range" className="font-semibold text-[#0C0C0E]">
                      {t.controls.tracking}
                    </label>
                    <span className="font-mono-spec text-[#52525B]">
                      {(config.letterSpacing / 100).toFixed(2)}em
                    </span>
                  </div>
                  <input
                    id="tracking-range"
                    type="range"
                    min={6}
                    max={24}
                    step={1}
                    value={config.letterSpacing}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        letterSpacing: Number(e.target.value),
                      }))
                    }
                    className="mt-2.5 w-full accent-[#0C0C0E] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="scale-range" className="font-semibold text-[#0C0C0E]">
                      {t.controls.markScale}
                    </label>
                    <span className="font-mono-spec text-[#52525B]">
                      {Math.round(config.markScale * 100)}%
                    </span>
                  </div>
                  <input
                    id="scale-range"
                    type="range"
                    min={0.85}
                    max={1.15}
                    step={0.05}
                    value={config.markScale}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        markScale: Number(e.target.value),
                      }))
                    }
                    className="mt-2.5 w-full accent-[#0C0C0E] cursor-pointer"
                  />
                </div>
              </div>

              <div className="border-t border-black/10 pt-5">
                <p className="text-xs font-semibold text-[#0C0C0E]">
                  {t.controls.textPreview}
                </p>
                <div dir="ltr" className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label htmlFor="brand-name-input" className="block text-[11px] text-[#52525B]">
                      Brand
                    </label>
                    <input
                      id="brand-name-input"
                      type="text"
                      value={config.brandName}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, brandName: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-black/15 bg-[#FAF9F6] px-3 py-2 font-display text-xs font-semibold text-[#0C0C0E] focus:border-[#0C0C0E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="descriptor-input" className="block text-[11px] text-[#52525B]">
                      Descriptor
                    </label>
                    <input
                      id="descriptor-input"
                      type="text"
                      value={config.descriptor}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, descriptor: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-black/15 bg-[#FAF9F6] px-3 py-2 font-mono-spec text-xs text-[#0C0C0E] focus:border-[#0C0C0E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="tagline-input" className="block text-[11px] text-[#52525B]">
                      Tagline
                    </label>
                    <input
                      id="tagline-input"
                      type="text"
                      value={config.tagline}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, tagline: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-black/15 bg-[#FAF9F6] px-3 py-2 text-xs text-[#0C0C0E] focus:border-[#0C0C0E] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: REAL-WORLD BRAND MOCKUPS */}
        <section id="mockups" className="mt-20 scroll-mt-24 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0C0C0E] sm:text-3xl">
              {t.mockupsHeading}
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">{t.mockupsSub}</p>
          </div>

          <BrandMockups config={config} palette={activePalette} lang={lang} />
        </section>

        {/* SECTION 4: BRAND GUIDELINES & PRODUCTION EXPORT */}
        <section id="export" className="mt-20 scroll-mt-24 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0C0C0E] sm:text-3xl">
              {t.guidelinesHeading}
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">{t.guidelinesSub}</p>
          </div>

          <BrandGuidelines config={config} palette={activePalette} lang={lang} />
        </section>
      </main>

      <footer className="border-t border-black/10 bg-[#F6F5F2]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-[#52525B]">
          <span className="font-display font-bold tracking-[0.14em] text-[#0C0C0E]">
            LUCENAY {'{agency}'}
          </span>
          <span>(see beyond create impact)</span>
        </div>
      </footer>
    </div>
  );
}
