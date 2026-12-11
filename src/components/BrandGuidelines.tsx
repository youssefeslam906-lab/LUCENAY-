import React, { useState } from 'react';
import { Check, Download, FileCode2, Image as ImageIcon } from 'lucide-react';
import { COPY } from '../data/brandPresets';
import { BrandPalette, Language, LogoConfig } from '../types/brand';
import {
  buildStandaloneSvgString,
  resolveColors,
  triggerPngDownload,
  triggerSvgDownload,
} from './LucenayLogo';

interface BrandGuidelinesProps {
  config: LogoConfig;
  palette: BrandPalette;
  lang: Language;
}

export const BrandGuidelines: React.FC<BrandGuidelinesProps> = ({
  config,
  palette,
  lang,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [exportingPng, setExportingPng] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const t = COPY[lang];
  const isAr = lang === 'ar';
  const colors = resolveColors(palette, config.polarity, config);

  const tokens = config.useCustomColors
    ? [
        { label: isAr ? 'الخلفية المخصصة' : 'Custom Background', hex: colors.bg },
        { label: isAr ? 'لون الشعار والاسم' : 'Logo & Wordmark', hex: colors.fg },
        { label: isAr ? 'لون التمييز' : 'Accent & {agency}', hex: colors.accent },
        { label: isAr ? 'النص الثانوي' : 'Tagline Ink', hex: colors.muted },
      ]
    : [
        { label: isAr ? 'الخلفية الداكنة' : 'Obsidian Canvas', hex: palette.darkBg },
        { label: isAr ? 'الخلفية الفاتحة' : 'Paper Canvas', hex: palette.lightBg },
        { label: isAr ? 'لون التمييز (داكن)' : 'Accent (Dark)', hex: palette.accent },
        { label: isAr ? 'لون التمييز (فاتح)' : 'Accent (Light)', hex: palette.accentOnLight },
        { label: isAr ? 'النص الثانوي' : 'Muted Ink', hex: colors.muted },
      ];

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCopySvg = async () => {
    const svg = buildStandaloneSvgString(config, palette, false);
    if (!svg) return;
    try {
      await navigator.clipboard.writeText(svg);
      setCopiedSvg(true);
      setTimeout(() => setCopiedSvg(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handlePngExport = async (mode: 'solid' | 'transparent') => {
    setExportError(null);
    setExportingPng(mode);
    try {
      await triggerPngDownload(config, palette, mode === 'solid');
    } catch {
      setExportError(
        isAr
          ? 'تعذر تصدير صورة PNG في هذا المتصفح. يمكنك تحميل ملف SVG بدلاً منه.'
          : 'Could not render PNG in this browser. Try downloading the SVG vector file.'
      );
    } finally {
      setExportingPng(null);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Color Tokens & Typography Specs */}
      <div className="lg:col-span-7 rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
        <h3 className="font-display text-lg font-semibold text-[#0C0C0E]">
          {t.specs.paletteTitle}
        </h3>
        <p className="mt-1 text-xs text-[#52525B]">
          {isAr ? palette.descriptionAr : palette.description}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tokens.map((token) => (
            <button
              key={`${token.label}-${token.hex}`}
              type="button"
              onClick={() => handleCopyHex(token.hex)}
              className="flex items-center justify-between rounded-xl border border-black/10 bg-[#FAF9F6] p-3 text-left transition-colors duration-150 hover:border-black/25 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-9 w-9 shrink-0 rounded-lg border border-black/10"
                  style={{ backgroundColor: token.hex }}
                />
                <div>
                  <p className="text-xs font-semibold text-[#0C0C0E]">{token.label}</p>
                  <p className="font-mono-spec text-xs text-[#52525B]">{token.hex}</p>
                </div>
              </div>
              <span className="font-mono-spec text-[11px] text-[#52525B]">
                {copiedHex === token.hex ? t.specs.copiedHex : t.specs.copyHex}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 border-t border-black/10 pt-6">
          <h4 className="font-display text-base font-semibold text-[#0C0C0E]">
            {t.specs.typographyTitle}
          </h4>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[#FAF9F6] p-4">
              <p className="font-mono-spec text-[11px] text-[#52525B]">Wordmark</p>
              <p className="font-display mt-1 text-base font-bold tracking-[0.14em] text-[#0C0C0E]">
                Outfit Bold
              </p>
              <p className="mt-1 text-xs text-[#52525B]">LUCENAY</p>
            </div>
            <div className="rounded-xl bg-[#FAF9F6] p-4">
              <p className="font-mono-spec text-[11px] text-[#52525B]">Descriptor</p>
              <p className="font-mono-spec mt-1 text-sm font-medium text-[#0C0C0E]">
                JetBrains Mono
              </p>
              <p className="font-mono-spec mt-1 text-xs text-[#52525B]">{'{agency}'}</p>
            </div>
            <div className="rounded-xl bg-[#FAF9F6] p-4">
              <p className="font-mono-spec text-[11px] text-[#52525B]">Tagline</p>
              <p className="mt-1 text-sm font-semibold text-[#0C0C0E]">Plus Jakarta Sans</p>
              <p className="mt-1 text-xs text-[#52525B]">(see beyond create impact)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Export Kit & Clearspace Rules */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-black/10 bg-[#0C0C0E] p-6 text-[#F6F5F2] sm:p-8">
        <div>
          <h3 className="font-display text-lg font-semibold">
            {isAr ? 'حزمة ملفات الإنتاج الجاهزة' : 'Production Export Kit'}
          </h3>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {isAr
              ? 'ملفات متجهة للطباعة وفيجما، وصور PNG بدقة 2400 بكسل.'
              : 'Vector SVG for Figma & print, plus 2400px ultra-sharp PNG assets.'}
          </p>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => triggerSvgDownload(config, palette, false)}
              className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0C0C0E] transition-colors duration-150 hover:bg-[#E4E4E7] cursor-pointer"
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.exportPrimary} (Transparent)
              </span>
              <span className="font-mono-spec text-xs text-[#52525B]">.svg</span>
            </button>

            <button
              type="button"
              onClick={() => triggerSvgDownload(config, palette, true)}
              className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 cursor-pointer"
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Download className="h-4 w-4" aria-hidden="true" />
                {isAr ? 'تحميل SVG مع الخلفية' : 'Download SVG (With Background)'}
              </span>
              <span className="font-mono-spec text-xs text-[#A1A1AA]">.svg</span>
            </button>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={exportingPng !== null}
                onClick={() => handlePngExport('solid')}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/10 disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{exportingPng === 'solid' ? '...' : t.exportPng}</span>
              </button>

              <button
                type="button"
                disabled={exportingPng !== null}
                onClick={() => handlePngExport('transparent')}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/10 disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{exportingPng === 'transparent' ? '...' : t.exportPngTransparent}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopySvg}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-[#D4D4D8] transition-colors duration-150 hover:border-white/30 hover:text-white cursor-pointer"
            >
              {copiedSvg ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedSvg ? t.copiedSvg : t.copySvg}</span>
            </button>

            {exportError && (
              <p role="alert" className="text-xs text-amber-300">
                {exportError}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5">
          <p className="font-display text-sm font-semibold text-white">
            {t.specs.clearspaceTitle}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
            {t.specs.clearspaceDesc}
          </p>
        </div>
      </div>
    </div>
  );
};
