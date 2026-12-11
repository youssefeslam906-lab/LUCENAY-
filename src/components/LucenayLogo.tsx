import React from 'react';
import { BrandPalette, LockupVariant, LogoConceptId, LogoConfig } from '../types/brand';

interface LucenayLogoProps {
  config: LogoConfig;
  palette: BrandPalette;
  className?: string;
  id?: string;
}

export function isLightHex(hex: string): boolean {
  if (typeof hex !== 'string') return false;
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  return 0.299 * r + 0.587 * g + 0.114 * b > 145;
}

export function resolveColors(
  palette: BrandPalette,
  polarity: 'dark' | 'light',
  config?: Pick<
    LogoConfig,
    'useCustomColors' | 'customBg' | 'customFg' | 'customAccent' | 'customMuted'
  >
) {
  if (config?.useCustomColors) {
    const bgIsLight = isLightHex(config.customBg);
    return {
      bg: config.customBg,
      surface: config.customBg,
      fg: config.customFg,
      muted: config.customMuted,
      accent: config.customAccent,
      rule: bgIsLight ? 'rgba(10,10,12,0.16)' : 'rgba(255,255,255,0.18)',
      grid: bgIsLight ? 'rgba(10,10,12,0.12)' : 'rgba(255,255,255,0.14)',
    };
  }

  const isDark = polarity === 'dark';
  return {
    bg: isDark ? palette.darkBg : palette.lightBg,
    surface: isDark ? palette.darkSurface : palette.lightSurface,
    fg: isDark ? palette.darkText : palette.lightText,
    muted: isDark ? palette.darkMuted : palette.lightMuted,
    accent: isDark ? palette.accent : palette.accentOnLight,
    rule: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(10,10,12,0.14)',
    grid: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(10,10,12,0.10)',
  };
}

export function renderMarkPaths(
  concept: LogoConceptId,
  fg: string,
  accent: string
): React.ReactNode {
  switch (concept) {
    case 'aperture':
      return (
        <g>
          {/* Architectural L-frame */}
          <path d="M14 14 H28 V72 H86 V86 H14 Z" fill={fg} />
          {/* Complementary optical shutter corner */}
          <path d="M46 14 H86 V54 H72 V28 H46 Z" fill={fg} />
          {/* Precision focal lumen prism with evenodd optical iris */}
          <path
            d="M50 32 L68 50 L50 68 L32 50 Z M50 43.5 A6.5 6.5 0 1 0 50 56.5 A6.5 6.5 0 1 0 50 43.5 Z"
            fill={accent}
            fillRule="evenodd"
          />
        </g>
      );

    case 'prism':
      return (
        <g>
          {/* Left kinetic slab */}
          <path d="M24 16 H40 L28 66 H12 Z" fill={fg} />
          {/* Middle kinetic refraction slab */}
          <path d="M50 16 H66 L54 66 H38 Z" fill={fg} />
          {/* Ascending accent apex breaking the horizon */}
          <path d="M76 16 H90 L82 48 H68 Z" fill={accent} />
          {/* Solid horizon foundation */}
          <path d="M12 74 H88 V86 H12 Z" fill={fg} />
        </g>
      );

    case 'eclipse':
      return (
        <g>
          {/* Open 270-degree orbital ring */}
          <path
            d="M50 14 A36 36 0 1 0 86 50 H74 A24 24 0 1 1 50 26 Z"
            fill={fg}
          />
          {/* Inner architectural L cradle */}
          <path d="M40 36 V60 H64 V51 H49 V36 Z" fill={fg} />
          {/* Elevated horizon focal orb */}
          <circle cx="69" cy="31" r="10" fill={accent} />
        </g>
      );

    case 'monolith':
      return (
        <g>
          {/* Chamfered architectural bracket */}
          <path
            d="M14 24 L24 14 H52 V26 H26 V74 H74 V48 H86 V76 L76 86 H24 L14 76 Z"
            fill={fg}
          />
          {/* Inner structural L monogram */}
          <path d="M36 34 H48 V54 H66 V66 H36 Z" fill={fg} />
          {/* Four-point refraction spark in open quadrant */}
          <path
            d="M70 14 C71.2 24.8 75.2 28.8 86 30 C75.2 31.2 71.2 35.2 70 46 C68.8 35.2 64.8 31.2 54 30 C64.8 28.8 68.8 24.8 70 14 Z"
            fill={accent}
          />
        </g>
      );

    case 'beam':
      return (
        <g>
          {/* Solid L foundation */}
          <path d="M14 14 H28 V72 H86 V86 H14 Z" fill={fg} />
          {/* Upper-left optical prism wedge */}
          <path d="M38 14 H58 L38 42 Z" fill={fg} />
          {/* Ascending diagonal projection beam */}
          <path d="M38 62 L72 14 H86 L54 62 Z" fill={accent} />
        </g>
      );

    case 'helix':
      return (
        <g>
          {/* Continuous architectural ribbon loop */}
          <path
            d="M18 16 H62 A20 20 0 0 1 82 36 V42 H68 V36 A6 6 0 0 0 62 30 H32 V70 H82 V84 H18 Z"
            fill={fg}
          />
          {/* Interlocking horizon accent key */}
          <path d="M44 50 H86 V62 H44 Z" fill={accent} />
        </g>
      );

    case 'crest':
      return (
        <g>
          {/* Faceted hexagonal outer frame */}
          <path
            d="M50 10 L86 26 V64 L50 90 L14 64 V26 Z M50 22 L74 33 V58 L50 77 L26 58 V33 Z"
            fill={fg}
            fillRule="evenodd"
          />
          {/* Inner architectural L monolith */}
          <path d="M37 33 H47 V54 H64 V64 H37 Z" fill={fg} />
          {/* Faceted diamond focal node */}
          <path d="M60 33 L67 40 L60 47 L53 40 Z" fill={accent} />
        </g>
      );

    case 'nexus':
      return (
        <g>
          {/* Left 3x1 modular pillar */}
          <rect x="16" y="16" width="20" height="20" rx="3" fill={fg} />
          <rect x="16" y="40" width="20" height="20" rx="3" fill={fg} />
          <rect x="16" y="64" width="20" height="20" rx="3" fill={fg} />
          {/* Bottom modular base */}
          <rect x="40" y="64" width="20" height="20" rx="3" fill={fg} />
          <rect x="64" y="64" width="20" height="20" rx="3" fill={fg} />
          {/* Curved center optical bridge */}
          <path d="M40 40 H50 A10 10 0 0 1 60 50 V60 H40 Z" fill={fg} />
          {/* Luminous focal node */}
          <circle cx="74" cy="26" r="10" fill={accent} />
        </g>
      );
  }
}

function getViewBox(lockup: LockupVariant): string {
  switch (lockup) {
    case 'horizontal':
      return '0 0 660 180';
    case 'stacked':
      return '0 0 480 280';
    case 'editorial':
      return '0 0 680 200';
    case 'mark':
      return '0 0 200 200';
  }
}

export const LucenayLogo: React.FC<LucenayLogoProps> = ({
  config,
  palette,
  className = '',
  id,
}) => {
  const colors = resolveColors(palette, config.polarity, config);
  const viewBox = getViewBox(config.lockup);
  const trackingEm = (config.letterSpacing / 100).toFixed(2);
  const brandText = config.brandName.trim() || 'LUCENAY';
  const descriptorText = config.descriptor.trim() || '{agency}';
  const taglineText = config.tagline.trim() || '(see beyond create impact)';

  return (
    <svg
      id={id}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className}
      role="img"
      aria-label={`${brandText} ${descriptorText} ${taglineText}`}
    >
      <style>
        {`
          .lucenay-wordmark {
            font-family: 'Outfit', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-weight: 700;
          }
          .lucenay-descriptor {
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
            font-weight: 500;
          }
          .lucenay-tagline {
            font-family: 'Plus Jakarta Sans', 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;
            font-weight: 500;
          }
        `}
      </style>

      {/* Optional Architectural Construction Grid */}
      {config.showGrid && (
        <g opacity="0.9" data-export-exclude="true">
          {config.lockup === 'horizontal' && (
            <>
              <line x1="36" y1="0" x2="36" y2="180" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="132" y1="0" x2="132" y2="180" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="176" y1="0" x2="176" y2="180" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="624" y1="0" x2="624" y2="180" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="42" x2="660" y2="42" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="660" y2="90" stroke={colors.accent} strokeOpacity="0.35" strokeWidth="1" />
              <line x1="0" y1="138" x2="660" y2="138" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <rect x="36" y="42" width="96" height="96" fill="none" stroke={colors.accent} strokeOpacity="0.3" strokeWidth="1" />
              <circle cx="84" cy="90" r="48" fill="none" stroke={colors.grid} strokeWidth="1" strokeDasharray="2 2" />
            </>
          )}
          {config.lockup === 'stacked' && (
            <>
              <line x1="240" y1="0" x2="240" y2="280" stroke={colors.accent} strokeOpacity="0.35" strokeWidth="1" />
              <line x1="40" y1="126" x2="440" y2="126" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="186" x2="440" y2="186" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="226" x2="440" y2="226" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <rect x="190" y="26" width="100" height="100" fill="none" stroke={colors.accent} strokeOpacity="0.3" strokeWidth="1" />
              <circle cx="240" cy="76" r="50" fill="none" stroke={colors.grid} strokeWidth="1" strokeDasharray="2 2" />
            </>
          )}
          {config.lockup === 'editorial' && (
            <>
              <line x1="36" y1="0" x2="36" y2="200" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="644" y1="0" x2="644" y2="200" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="126" x2="680" y2="126" stroke={colors.accent} strokeOpacity="0.35" strokeWidth="1" />
              <rect x="36" y="34" width="74" height="74" fill="none" stroke={colors.accent} strokeOpacity="0.3" strokeWidth="1" />
            </>
          )}
          {config.lockup === 'mark' && (
            <>
              <line x1="100" y1="0" x2="100" y2="200" stroke={colors.accent} strokeOpacity="0.35" strokeWidth="1" />
              <line x1="0" y1="100" x2="200" y2="100" stroke={colors.accent} strokeOpacity="0.35" strokeWidth="1" />
              <rect x="36" y="36" width="128" height="128" fill="none" stroke={colors.grid} strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="100" cy="100" r="64" fill="none" stroke={colors.grid} strokeWidth="1" strokeDasharray="2 2" />
            </>
          )}
        </g>
      )}

      {/* HORIZONTAL LOCKUP */}
      {config.lockup === 'horizontal' && (
        <g>
          <g
            transform={`translate(${84 - 48 * config.markScale}, ${
              90 - 48 * config.markScale
            }) scale(${0.96 * config.markScale})`}
          >
            {renderMarkPaths(config.concept, colors.fg, colors.accent)}
          </g>

          {/* Hairline vertical separator */}
          <line x1="154" y1="46" x2="154" y2="134" stroke={colors.rule} strokeWidth="1.25" />

          {/* LUCENAY + {agency} */}
          <text x="178" y="95" fill={colors.fg} fontSize="46" letterSpacing={`${trackingEm}em`} className="lucenay-wordmark">
            <tspan>{brandText}</tspan>
            <tspan
              dx="14"
              dy="-4"
              fill={colors.accent}
              fontSize="16"
              letterSpacing="0.06em"
              className="lucenay-descriptor"
            >
              {descriptorText}
            </tspan>
          </text>

          {/* (see beyond create impact) */}
          <text
            x="180"
            y="128"
            fill={colors.muted}
            fontSize="14.5"
            letterSpacing="0.20em"
            className="lucenay-tagline"
          >
            {taglineText}
          </text>
        </g>
      )}

      {/* STACKED EMBLEM LOCKUP */}
      {config.lockup === 'stacked' && (
        <g>
          <g
            transform={`translate(${240 - 48 * config.markScale}, ${
              74 - 48 * config.markScale
            }) scale(${0.96 * config.markScale})`}
          >
            {renderMarkPaths(config.concept, colors.fg, colors.accent)}
          </g>

          <text
            x="240"
            y="176"
            textAnchor="middle"
            fill={colors.fg}
            fontSize="46"
            letterSpacing={`${(config.letterSpacing / 100 + 0.04).toFixed(2)}em`}
            className="lucenay-wordmark"
          >
            {brandText}
          </text>

          {/* {agency} flanked by architectural hairlines */}
          <line x1="88" y1="205" x2="178" y2="205" stroke={colors.rule} strokeWidth="1" />
          <text
            x="240"
            y="210"
            textAnchor="middle"
            fill={colors.accent}
            fontSize="14"
            letterSpacing="0.1em"
            className="lucenay-descriptor"
          >
            {descriptorText}
          </text>
          <line x1="302" y1="205" x2="392" y2="205" stroke={colors.rule} strokeWidth="1" />

          <text
            x="240"
            y="246"
            textAnchor="middle"
            fill={colors.muted}
            fontSize="13.5"
            letterSpacing="0.2em"
            className="lucenay-tagline"
          >
            {taglineText}
          </text>
        </g>
      )}

      {/* EDITORIAL MASTHEAD LOCKUP */}
      {config.lockup === 'editorial' && (
        <g>
          <g
            transform={`translate(${72 - 36 * config.markScale}, ${
              70 - 36 * config.markScale
            }) scale(${0.72 * config.markScale})`}
          >
            {renderMarkPaths(config.concept, colors.fg, colors.accent)}
          </g>

          <text
            x="132"
            y="89"
            fill={colors.fg}
            fontSize="50"
            letterSpacing={`${trackingEm}em`}
            className="lucenay-wordmark"
          >
            {brandText}
          </text>

          <text
            x="644"
            y="84"
            textAnchor="end"
            fill={colors.accent}
            fontSize="16"
            letterSpacing="0.08em"
            className="lucenay-descriptor"
          >
            {descriptorText}
          </text>

          <line x1="36" y1="124" x2="644" y2="124" stroke={colors.rule} strokeWidth="1.25" />

          <text
            x="36"
            y="156"
            fill={colors.muted}
            fontSize="14.5"
            letterSpacing="0.24em"
            className="lucenay-tagline"
          >
            {taglineText}
          </text>

          <rect x="612" y="148" width="32" height="3" fill={colors.accent} />
        </g>
      )}

      {/* STANDALONE ICON MARK */}
      {config.lockup === 'mark' && (
        <g
          transform={`translate(${100 - 64 * config.markScale}, ${
            100 - 64 * config.markScale
          }) scale(${1.28 * config.markScale})`}
        >
          {renderMarkPaths(config.concept, colors.fg, colors.accent)}
        </g>
      )}
    </svg>
  );
};

function cloneCleanSvgElement(
  config: LogoConfig,
  palette: BrandPalette,
  withBackground: boolean,
  stripTextNodes = false
): { serialized: string; vbW: number; vbH: number } | null {
  const colors = resolveColors(palette, config.polarity, config);
  const viewBox = getViewBox(config.lockup);
  const [, , vbW, vbH] = viewBox.split(' ').map(Number);

  const svgElement = document.getElementById('lucenay-primary-stage-svg');
  if (!svgElement) {
    return null;
  }

  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.removeAttribute('id');
  clone.removeAttribute('class');
  clone.setAttribute('width', String(vbW));
  clone.setAttribute('height', String(vbH));

  clone.querySelectorAll('[data-export-exclude="true"]').forEach((node) => node.remove());

  if (stripTextNodes) {
    clone.querySelectorAll('text').forEach((node) => node.remove());
  }

  if (withBackground) {
    const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bgRect.setAttribute('x', '0');
    bgRect.setAttribute('y', '0');
    bgRect.setAttribute('width', String(vbW));
    bgRect.setAttribute('height', String(vbH));
    bgRect.setAttribute('fill', colors.bg);
    clone.insertBefore(bgRect, clone.firstChild);
  }

  const serializer = new XMLSerializer();
  return {
    serialized: serializer.serializeToString(clone),
    vbW,
    vbH,
  };
}

/**
 * Produces a clean, standalone SVG document string suitable for vector editors & web.
 */
export function buildStandaloneSvgString(
  config: LogoConfig,
  palette: BrandPalette,
  withBackground: boolean
): string {
  const result = cloneCleanSvgElement(config, palette, withBackground, false);
  if (!result) return '';
  return `<?xml version="1.0" encoding="UTF-8"?>\n${result.serialized}`;
}

export function triggerSvgDownload(
  config: LogoConfig,
  palette: BrandPalette,
  withBackground = false
) {
  const svgContent = buildStandaloneSvgString(config, palette, withBackground);
  if (!svgContent) return;
  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `lucenay-${config.concept}-${config.lockup}-${config.polarity}.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function measureTrackedWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  trackingPx: number
): number {
  if (!text.length) return 0;
  let total = 0;
  for (let i = 0; i < text.length; i++) {
    total += ctx.measureText(text[i]).width;
    if (i < text.length - 1) total += trackingPx;
  }
  return total;
}

function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  trackingPx: number,
  align: 'left' | 'center' | 'right' = 'left'
): number {
  const totalWidth = measureTrackedWidth(ctx, text, trackingPx);
  let cursorX = x;
  if (align === 'center') cursorX = x - totalWidth / 2;
  if (align === 'right') cursorX = x - totalWidth;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    ctx.fillText(ch, cursorX, y);
    cursorX += ctx.measureText(ch).width + trackingPx;
  }
  return totalWidth;
}

export async function triggerPngDownload(
  config: LogoConfig,
  palette: BrandPalette,
  withBackground: boolean
) {
  const vectorOnly = cloneCleanSvgElement(config, palette, withBackground, true);
  if (!vectorOnly) return;

  if (document.fonts && document.fonts.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => setTimeout(resolve, 1200)),
    ]);
  }

  const { serialized, vbW, vbH } = vectorOnly;
  const targetWidth = 2400;
  const scale = targetWidth / vbW;
  const targetHeight = Math.round(vbH * scale);

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const img = new Image();
  const svgDoc = `<?xml version="1.0" encoding="UTF-8"?>\n${serialized}`;
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgDoc)}`;

  await new Promise<void>((resolve, reject) => {
    img.onload = () => {
      ctx.clearRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      resolve();
    };
    img.onerror = (err) => {
      reject(err);
    };
    img.src = dataUrl;
  });

  // Render crisp loaded Google Fonts directly onto the 2400px canvas
  const colors = resolveColors(palette, config.polarity, config);
  const brandText = config.brandName.trim() || 'LUCENAY';
  const descriptorText = config.descriptor.trim() || '{agency}';
  const taglineText = config.tagline.trim() || '(see beyond create impact)';

  ctx.save();
  ctx.scale(scale, scale);

  if (config.lockup === 'horizontal') {
    ctx.font = '700 46px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = colors.fg;
    const brandW = drawTrackedText(
      ctx,
      brandText,
      178,
      95,
      (config.letterSpacing / 100) * 46,
      'left'
    );

    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.accent;
    drawTrackedText(ctx, descriptorText, 178 + brandW + 14, 91, 0.06 * 16, 'left');

    ctx.font = '500 14.5px "Plus Jakarta Sans", "Outfit", sans-serif';
    ctx.fillStyle = colors.muted;
    drawTrackedText(ctx, taglineText, 180, 128, 0.2 * 14.5, 'left');
  } else if (config.lockup === 'stacked') {
    ctx.font = '700 46px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = colors.fg;
    drawTrackedText(
      ctx,
      brandText,
      240,
      176,
      (config.letterSpacing / 100 + 0.04) * 46,
      'center'
    );

    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.accent;
    drawTrackedText(ctx, descriptorText, 240, 210, 0.1 * 14, 'center');

    ctx.font = '500 13.5px "Plus Jakarta Sans", "Outfit", sans-serif';
    ctx.fillStyle = colors.muted;
    drawTrackedText(ctx, taglineText, 240, 246, 0.2 * 13.5, 'center');
  } else if (config.lockup === 'editorial') {
    ctx.font = '700 50px "Outfit", "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = colors.fg;
    drawTrackedText(
      ctx,
      brandText,
      132,
      89,
      (config.letterSpacing / 100) * 50,
      'left'
    );

    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.accent;
    drawTrackedText(ctx, descriptorText, 644, 84, 0.08 * 16, 'right');

    ctx.font = '500 14.5px "Plus Jakarta Sans", "Outfit", sans-serif';
    ctx.fillStyle = colors.muted;
    drawTrackedText(ctx, taglineText, 36, 156, 0.24 * 14.5, 'left');
  }

  ctx.restore();

  await new Promise<void>((resolve) => {
    canvas.toBlob((pngBlob) => {
      if (!pngBlob) {
        resolve();
        return;
      }
      const pngUrl = URL.createObjectURL(pngBlob);
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `lucenay-${config.concept}-${config.lockup}-${
        withBackground ? config.polarity : 'transparent'
      }-2400px.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
      resolve();
    }, 'image/png');
  });
}
