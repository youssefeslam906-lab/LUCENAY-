import React from 'react';
import { BrandPalette, Language, LogoConfig } from '../types/brand';
import { isLightHex, LucenayLogo, renderMarkPaths, resolveColors } from './LucenayLogo';

interface BrandMockupsProps {
  config: LogoConfig;
  palette: BrandPalette;
  lang: Language;
}

export const BrandMockups: React.FC<BrandMockupsProps> = ({ config, palette, lang }) => {
  const isAr = lang === 'ar';
  const activeColors = resolveColors(palette, config.polarity, config);
  const darkColors = config.useCustomColors
    ? activeColors
    : resolveColors(palette, 'dark');
  const invertedBgIsLight = isLightHex(activeColors.fg);
  const lightColors = config.useCustomColors
    ? {
        ...activeColors,
        bg: activeColors.fg,
        surface: activeColors.fg,
        fg: activeColors.bg,
        muted: invertedBgIsLight ? '#52525B' : '#A1A1AA',
        rule: invertedBgIsLight ? 'rgba(10,10,12,0.14)' : 'rgba(255,255,255,0.18)',
      }
    : resolveColors(palette, 'light');
  const brandText = config.brandName.trim() || 'LUCENAY';
  const descriptorText = config.descriptor.trim() || '{agency}';
  const taglineText = config.tagline.trim() || '(see beyond create impact)';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* 1. Matte Luxury Business Cards (7 cols) */}
      <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-black/10 bg-[#ECEAE4] p-6 sm:p-8">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0C0C0E]">
              {isAr ? '01. بطاقة الأعمال الفاخرة' : '01. Tactile Business Stationery'}
            </h3>
            <p className="mt-1 text-xs text-[#52525B]">
              {isAr
                ? 'طباعة بارزة على ورق قطني غير لامع 600gsm'
                : '600gsm uncoated cotton stock · Foil-stamped accent'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Card Front (Dark) */}
          <div
            className="relative flex aspect-[1.75/1] flex-col items-center justify-center rounded-xl p-6 shadow-md transition-colors duration-200"
            style={{ backgroundColor: darkColors.bg, color: darkColors.fg }}
          >
            <svg viewBox="0 0 100 100" className="h-14 w-14">
              {renderMarkPaths(config.concept, darkColors.fg, darkColors.accent)}
            </svg>
            <span
              className="font-mono-spec mt-3 text-[11px] tracking-[0.14em]"
              style={{ color: darkColors.accent }}
            >
              {descriptorText}
            </span>
          </div>

          {/* Card Back (Light) */}
          <div
            className="relative flex aspect-[1.75/1] flex-col justify-between rounded-xl border border-black/10 p-6 shadow-md transition-colors duration-200"
            style={{ backgroundColor: lightColors.surface, color: lightColors.fg }}
          >
            <div className="w-full max-w-[210px]">
              <LucenayLogo
                config={
                  config.useCustomColors
                    ? {
                        ...config,
                        lockup: 'horizontal',
                        customBg: lightColors.bg,
                        customFg: lightColors.fg,
                        customMuted: lightColors.muted,
                        showGrid: false,
                      }
                    : { ...config, lockup: 'horizontal', polarity: 'light', showGrid: false }
                }
                palette={palette}
                className="w-full h-auto"
              />
            </div>

            <div className="flex items-end justify-between border-t pt-3 text-[10px]" style={{ borderColor: lightColors.rule }}>
              <div className="space-y-0.5">
                <p className="font-semibold tracking-wide" style={{ color: lightColors.fg }}>
                  Youssef Eslam
                </p>
                <p style={{ color: lightColors.muted }}>Creative Director</p>
              </div>
              <div className="text-right font-mono-spec space-y-0.5" style={{ color: lightColors.muted }}>
                <p>hello@lucenay.agency</p>
                <p>lucenay.agency</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Social Avatar & Architectural Signage (5 cols) */}
      <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-black/10 bg-[#ECEAE4] p-6 sm:p-8">
        <div className="mb-6">
          <h3 className="font-display text-lg font-semibold text-[#0C0C0E]">
            {isAr ? '02. أيقونة المنصات ولوحة المقر' : '02. Digital Avatar & Studio Plaque'}
          </h3>
          <p className="mt-1 text-xs text-[#52525B]">
            {isAr
              ? 'وضوح الرمز في المقاسات الصغيرة واللافتات المعدنية'
              : 'Favicon legibility · Architectural wall signage'}
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 items-stretch">
          {/* App / Social Square Tile */}
          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-black/10 bg-white p-4">
            <div
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl shadow-sm"
              style={{ backgroundColor: activeColors.bg }}
            >
              <svg viewBox="0 0 100 100" className="h-12 w-12">
                {renderMarkPaths(config.concept, activeColors.fg, activeColors.accent)}
              </svg>
            </div>
            <div className="mt-4 text-center">
              <p className="font-display text-xs font-bold tracking-[0.12em] text-[#0C0C0E]">
                @{brandText.toLowerCase()}
              </p>
              <p className="font-mono-spec mt-0.5 text-[10px] text-[#52525B]">1:1 Social Icon</p>
            </div>
          </div>

          {/* Brushed Architectural Plaque */}
          <div
            className="col-span-7 relative flex flex-col items-center justify-center overflow-hidden rounded-xl p-5 shadow-md"
            style={{
              background: `linear-gradient(135deg, ${darkColors.surface} 0%, ${darkColors.bg} 100%)`,
            }}
          >
            <div className="w-full max-w-[180px]">
              <LucenayLogo
                config={{ ...config, lockup: 'stacked', polarity: 'dark', showGrid: false }}
                palette={palette}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Digital Website Flagship Header Preview (12 cols) */}
      <div className="lg:col-span-12 overflow-hidden rounded-2xl border border-black/10 bg-[#ECEAE4] p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0C0C0E]">
              {isAr ? '03. واجهة الموقع الرسمي للوكالة' : '03. Agency Web Flagship Header'}
            </h3>
            <p className="mt-1 text-xs text-[#52525B]">
              {isAr
                ? 'تطبيق الشعار في الهيدر الرقمي وقسم الافتتاحية'
                : 'Responsive web header & manifesto presentation'}
            </p>
          </div>
        </div>

        <div
          className="overflow-hidden rounded-xl border border-black/15 shadow-lg transition-colors duration-200"
          style={{ backgroundColor: activeColors.bg, color: activeColors.fg }}
        >
          {/* Mock Browser Top Strip */}
          <div
            className="flex items-center justify-between border-b px-5 py-3 text-[11px]"
            style={{ borderColor: activeColors.rule }}
          >
            <div className="flex items-center gap-2 font-mono-spec" style={{ color: activeColors.muted }}>
              <span>lucenay.agency</span>
            </div>
            <span className="font-mono-spec" style={{ color: activeColors.muted }}>
              {descriptorText}
            </span>
          </div>

          {/* Mock Agency Navbar */}
          <div
            className="flex items-center justify-between gap-6 border-b px-6 py-4"
            style={{ borderColor: activeColors.rule }}
          >
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 100 100" className="h-8 w-8 shrink-0">
                {renderMarkPaths(config.concept, activeColors.fg, activeColors.accent)}
              </svg>
              <span className="font-display text-base font-bold tracking-[0.14em]">
                {brandText}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-6 text-xs" style={{ color: activeColors.muted }}>
              <span>Selected Work</span>
              <span>Capabilities</span>
              <span>Studio</span>
              <span>Journal</span>
            </div>

            <span
              className="rounded-md px-3.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: activeColors.accent,
                color: config.polarity === 'dark' ? '#0A0A0C' : '#FFFFFF',
              }}
            >
              Start a Project
            </span>
          </div>

          {/* Mock Hero Manifesto */}
          <div className="grid grid-cols-1 gap-8 px-6 py-10 md:grid-cols-12 md:items-center sm:px-10 sm:py-12">
            <div className="md:col-span-7 space-y-4">
              <p className="font-mono-spec text-xs" style={{ color: activeColors.accent }}>
                {descriptorText} · {taglineText}
              </p>
              <h4 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-balance">
                We shape brand systems and digital products designed to outlast trends.
              </h4>
            </div>
            <div className="md:col-span-5 flex justify-start md:justify-end">
              <div
                className="w-full max-w-[320px] rounded-xl border p-5"
                style={{
                  backgroundColor: activeColors.surface,
                  borderColor: activeColors.rule,
                }}
              >
                <LucenayLogo
                  config={{ ...config, lockup: 'editorial', showGrid: false }}
                  palette={palette}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
