import React from 'react';
import { Download } from 'lucide-react';
import { Language } from '../types/brand';

interface HeaderProps {
  lang: Language;
  onDownloadSvg: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onDownloadSvg }) => {
  const isAr = lang === 'ar';

  const navItems = isAr
    ? [
        { href: '#concepts', label: 'التصاميم' },
        { href: '#customizer', label: 'التخصيص' },
        { href: '#mockups', label: 'التطبيقات' },
        { href: '#export', label: 'التحميل' },
      ]
    : [
        { href: '#concepts', label: 'Concepts' },
        { href: '#customizer', label: 'Customizer' },
        { href: '#mockups', label: 'Mockups' },
        { href: '#export', label: 'Export' },
      ];

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#F6F5F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-[0.14em] text-[#0C0C0E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0E]"
        >
          LUCENAY
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0C0C0E] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onDownloadSvg}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0C0C0E] px-4 py-2 text-xs font-semibold text-[#F6F5F2] transition-colors duration-150 hover:bg-[#27272A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0E] focus-visible:ring-offset-2"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isAr ? 'تحميل SVG' : 'Download SVG'}</span>
        </button>
      </div>
    </header>
  );
};
