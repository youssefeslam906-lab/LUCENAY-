import { BrandPalette, Language, LockupVariant, LogoConceptMeta } from '../types/brand';

export const LOGO_CONCEPTS: LogoConceptMeta[] = [
  {
    id: 'aperture',
    index: '01',
    name: 'Lumen Aperture',
    nameAr: 'عدسة النور',
    subtitle: 'Optical focus & directional light',
    subtitleAr: 'تركيز بصري وإشعاع موجه',
    rationale:
      'Rooted in "Lux" (light) behind LUCENAY, an architectural L-frame opens toward a central optical iris—embodying "see beyond".',
    rationaleAr:
      'مستوحى من كلمة Lux (الضوء)؛ إطار حرف L الهندسي يفتح نحو عدسة مركزية تعبّر عن الرؤية الأبعد.',
    bestFor: 'Full-service creative & strategy agencies',
    bestForAr: 'وكالات الإبداع والاستراتيجية المتكاملة',
  },
  {
    id: 'prism',
    index: '02',
    name: 'Horizon Prism',
    nameAr: 'منشور الأفق',
    subtitle: 'Kinetic refraction & impact geometry',
    subtitleAr: 'انكسار حركي وهندسة الأثر',
    rationale:
      'Two precision-angled slabs break past the horizon baseline, creating forward momentum and unmistakable silhouette strength.',
    rationaleAr:
      'كتلتان مائلتان بدقة تخترقان خط الأفق لخلق زخم بصري وحركة للأمام وحضور قوي.',
    bestFor: 'Brand transformation & motion studios',
    bestForAr: 'استوديوهات العلامات التجارية والموشن',
  },
  {
    id: 'eclipse',
    index: '03',
    name: 'Orbital Beyond',
    nameAr: 'مدار الرؤية',
    subtitle: 'Minimalist luxury & celestial balance',
    subtitleAr: 'بساطة فاخرة وتوازن دائري',
    rationale:
      'An open 270-degree orbital ring cradles an architectural L with an elevated horizon sphere for timeless editorial authority.',
    rationaleAr:
      'حلقة مدارية مفتوحة تحتضن حرف L المعماري مع جرم صاعد يمنح الهوية رزانة وفخامة.',
    bestFor: 'Luxury branding & design consultancies',
    bestForAr: 'إدارة العلامات الفاخرة والاستشارات',
  },
  {
    id: 'monolith',
    index: '04',
    name: 'Monolith Spark',
    nameAr: 'شرارة المونوليث',
    subtitle: 'Architectural monogram & precision star',
    subtitleAr: 'مونوجرام معماري ونجمة الدقة',
    rationale:
      'A structural L-monogram anchored in a chamfered bracket, crowned with a four-point refraction spark representing creative clarity.',
    rationaleAr:
      'مونوجرام L معماري داخل إطار مشطوف الزوايا تتوجه نجمة انكسار رباعية للوضوح الإبداعي.',
    bestFor: 'Modern boutique agencies & media houses',
    bestForAr: 'الوكالات الحديثة وشركات الإعلام',
  },
  {
    id: 'beam',
    index: '05',
    name: 'Horizon Beam',
    nameAr: 'شعاع الأفق',
    subtitle: 'Ascending projection & sharp clarity',
    subtitleAr: 'انبعاث صاعد ووضوح هندسي',
    rationale:
      'A diagonal light ray projects upward out of a solid L foundation, translating "create impact" into pure directional geometry.',
    rationaleAr:
      'شعاع ضوئي قطري ينطلق للأعلى من قاعدة حرف L صلبة ليترجم فكرة صناعة الأثر هندسياً.',
    bestFor: 'Growth, digital product & tech agencies',
    bestForAr: 'وكالات النمو والمنتجات الرقمية والتقنية',
  },
  {
    id: 'helix',
    index: '06',
    name: 'Perspective Loop',
    nameAr: 'حلقة المنظور',
    subtitle: 'Interlocking continuity & depth',
    subtitleAr: 'تداخل مستمر وعمق بصري',
    rationale:
      'An interlocking continuous L ribbon crossed by a focal accent bar expresses collaboration, flow, and multi-disciplinary craft.',
    rationaleAr:
      'شريط حرف L متصل يتقاطع مع محور بارز ليعكس التكامل والعمل الجماعي وتعدد التخصصات.',
    bestFor: 'Multidisciplinary design & dev collectives',
    bestForAr: 'الاستوديوهات متعددة التخصصات والبرمجة',
  },
  {
    id: 'crest',
    index: '07',
    name: 'Kinetic Crest',
    nameAr: 'الدرع الهندسي',
    subtitle: 'Faceted authority & modern emblem',
    subtitleAr: 'هيبة حديثة وشارة متعددة الأوجه',
    rationale:
      'A clean hexagonal shield houses an L monolith and faceted diamond core—ideal for agencies seeking institutional trust.',
    rationaleAr:
      'درع سداسي حاد يحتضن حرف L ومعيناً مركزياً؛ مثالي للوكالات التي تستهدف ثقة المؤسسات الكبرى.',
    bestFor: 'Enterprise strategy & creative partners',
    bestForAr: 'شركاء الإبداع للمؤسسات والشركات الكبرى',
  },
  {
    id: 'nexus',
    index: '08',
    name: 'Optical Grid',
    nameAr: 'الشبكة البصرية',
    subtitle: 'Swiss modular system & focal node',
    subtitleAr: 'نظام شبكي سويسري ونقطة ارتكاز',
    rationale:
      'Built on a strict 3x3 modular grid forming an L foundation that guides the eye toward a single luminous focal node.',
    rationaleAr:
      'مبني على شبكة سويسرية دقيقة تشكل قاعدة حرف L توجه النظر نحو نقطة ارتكاز مضيئة.',
    bestFor: 'UI/UX systems, branding & art direction',
    bestForAr: 'تصميم الأنظمة الرقمية والإخراج الفني',
  },
];

export const BRAND_PALETTES: BrandPalette[] = [
  {
    id: 'obsidian-amber',
    name: 'Obsidian & Solar Gold',
    nameAr: 'أوبسيديان وذهب شمسي',
    description: 'High-contrast charcoal paired with warm luminous amber.',
    descriptionAr: 'أسود فحمي عميق مع ذهبي دافئ.',
    darkBg: '#0A0A0C',
    darkSurface: '#141418',
    darkText: '#F6F5F1',
    darkMuted: '#A1A1AA',
    lightBg: '#F6F5F1',
    lightSurface: '#FFFFFF',
    lightText: '#0A0A0C',
    lightMuted: '#52525B',
    accent: '#E5A93B',
    accentOnLight: '#B4690E',
  },
  {
    id: 'alabaster-cobalt',
    name: 'Studio Paper & Cobalt',
    nameAr: 'أبيض استوديو وكوبالت',
    description: 'Crisp Swiss editorial contrast with architectural blue.',
    descriptionAr: 'تباين سويسري حاد مع أزرق كوبالت.',
    darkBg: '#090D16',
    darkSurface: '#111827',
    darkText: '#F8FAFC',
    darkMuted: '#94A3B8',
    lightBg: '#F8F9FA',
    lightSurface: '#FFFFFF',
    lightText: '#090D16',
    lightMuted: '#475569',
    accent: '#3B82F6',
    accentOnLight: '#1D4ED8',
  },
  {
    id: 'emerald-champagne',
    name: 'Deep Forest & Champagne',
    nameAr: 'أخضر عميق وشامبين',
    description: 'Refined emerald ink balanced with warm champagne brass.',
    descriptionAr: 'أخضر زمردي متوازن مع نحاس دافئ.',
    darkBg: '#071410',
    darkSurface: '#0D211B',
    darkText: '#F4F1EA',
    darkMuted: '#9EB3AC',
    lightBg: '#F4F1EA',
    lightSurface: '#FCFBF8',
    lightText: '#071410',
    lightMuted: '#425951',
    accent: '#D4B475',
    accentOnLight: '#8E6D2F',
  },
  {
    id: 'crimson-noir',
    name: 'Crimson & Noir',
    nameAr: 'قرمزي وأسود حاد',
    description: 'Bold editorial vermilion against stark obsidian.',
    descriptionAr: 'أحمر قرمزي جريء مع أسود نقي.',
    darkBg: '#09090B',
    darkSurface: '#18181B',
    darkText: '#FAFAFA',
    darkMuted: '#A1A1AA',
    lightBg: '#FAF9F8',
    lightSurface: '#FFFFFF',
    lightText: '#09090B',
    lightMuted: '#52525B',
    accent: '#F43F5E',
    accentOnLight: '#E11D48',
  },
  {
    id: 'violet-pearl',
    name: 'Ultraviolet & Pearl',
    nameAr: 'بنفسجي ولؤلؤي',
    description: 'Contemporary studio indigo-violet paired with soft pearl.',
    descriptionAr: 'بنفسجي استوديو عصري مع لؤلؤي ناعم.',
    darkBg: '#0B0914',
    darkSurface: '#151226',
    darkText: '#F5F3FF',
    darkMuted: '#A5A1C2',
    lightBg: '#F7F6FA',
    lightSurface: '#FFFFFF',
    lightText: '#0B0914',
    lightMuted: '#524D6E',
    accent: '#A78BFA',
    accentOnLight: '#6D28D9',
  },
  {
    id: 'cyan-slate',
    name: 'Arctic Cyan & Slate',
    nameAr: 'سماوي ثلجي وسليت',
    description: 'Precision tech slate paired with crisp cyan optical accent.',
    descriptionAr: 'رمادي تقني داكن مع سماوي ضوئي.',
    darkBg: '#071117',
    darkSurface: '#0F1E26',
    darkText: '#F0F9FF',
    darkMuted: '#8BA6B5',
    lightBg: '#F4F8FA',
    lightSurface: '#FFFFFF',
    lightText: '#071117',
    lightMuted: '#475F6B',
    accent: '#22D3EE',
    accentOnLight: '#0891B2',
  },
  {
    id: 'terracotta-stone',
    name: 'Terracotta & Warm Stone',
    nameAr: 'تيراكوتا وحجر دافئ',
    description: 'Architectural clay accent rooted in natural limestone.',
    descriptionAr: 'لون طيني معماري مع رمادي حجري.',
    darkBg: '#14110F',
    darkSurface: '#211C19',
    darkText: '#F7F3EE',
    darkMuted: '#B0A69E',
    lightBg: '#F5F2ED',
    lightSurface: '#FDFBF8',
    lightText: '#14110F',
    lightMuted: '#5C534C',
    accent: '#EA734A',
    accentOnLight: '#C2410C',
  },
  {
    id: 'pure-monochrome',
    name: 'Pure Monochrome',
    nameAr: 'أحادي اللون الصافي',
    description: 'Timeless gallery black, stark white, and neutral graphite.',
    descriptionAr: 'أسود جاليري صافي وأبيض ناصع وجرافيت.',
    darkBg: '#050505',
    darkSurface: '#121212',
    darkText: '#FFFFFF',
    darkMuted: '#A3A3A3',
    lightBg: '#FFFFFF',
    lightSurface: '#F4F4F5',
    lightText: '#050505',
    lightMuted: '#52525B',
    accent: '#E4E4E7',
    accentOnLight: '#27272A',
  },
];

export const QUICK_COLOR_SWATCHES = [
  '#050505',
  '#0F172A',
  '#18181B',
  '#27272A',
  '#52525B',
  '#A1A1AA',
  '#F4F1EA',
  '#FFFFFF',
  '#E5A93B',
  '#F59E0B',
  '#EA734A',
  '#EF4444',
  '#E11D48',
  '#EC4899',
  '#8B5CF6',
  '#6366F1',
  '#2563EB',
  '#0EA5E9',
  '#14B8A6',
  '#10B981',
  '#84CC16',
];

export const LOCKUP_OPTIONS: { id: LockupVariant; label: string; labelAr: string }[] = [
  { id: 'horizontal', label: 'Horizontal', labelAr: 'أفقي' },
  { id: 'stacked', label: 'Stacked', labelAr: 'رأسي' },
  { id: 'editorial', label: 'Editorial', labelAr: 'تحريري' },
  { id: 'mark', label: 'Icon Mark', labelAr: 'أيقونة فقط' },
];

export const COPY: Record<
  Language,
  {
    heroKicker: string;
    heroTitle: string;
    heroDesc: string;
    exportPrimary: string;
    exportPng: string;
    exportPngTransparent: string;
    copySvg: string;
    copiedSvg: string;
    conceptsHeading: string;
    conceptsSub: string;
    customizerHeading: string;
    customizerSub: string;
    mockupsHeading: string;
    mockupsSub: string;
    guidelinesHeading: string;
    guidelinesSub: string;
    controls: {
      lockup: string;
      palette: string;
      customColors: string;
      customBg: string;
      customFg: string;
      customAccent: string;
      customMuted: string;
      swapInvert: string;
      canvasPolarity: string;
      darkCanvas: string;
      lightCanvas: string;
      constructionGrid: string;
      tracking: string;
      markScale: string;
      textPreview: string;
      resetDefaults: string;
    };
    specs: {
      paletteTitle: string;
      typographyTitle: string;
      clearspaceTitle: string;
      clearspaceDesc: string;
      copyHex: string;
      copiedHex: string;
    };
  }
> = {
  en: {
    heroKicker: 'Brand Identity System · Eight Vector Directions',
    heroTitle: 'LUCENAY visual identity built to see beyond and create impact.',
    heroDesc:
      'Explore eight bespoke vector logo concepts engineered for LUCENAY {agency}. Take full control of every color channel, inspect construction geometry, preview live brand applications, and export production SVG or 2400px PNG files.',
    exportPrimary: 'Download SVG',
    exportPng: 'Download PNG (2400px)',
    exportPngTransparent: 'PNG Transparent',
    copySvg: 'Copy SVG Code',
    copiedSvg: 'Copied SVG',
    conceptsHeading: 'Eight Bespoke Logo Directions',
    conceptsSub: 'Select any shape to load it onto the flagship stage, mockups, and export kit.',
    customizerHeading: 'Full Color Control & Geometry',
    customizerSub: 'Pick from eight curated palettes or dial in your own exact colors for every layer.',
    mockupsHeading: 'Real-World Brand Applications',
    mockupsSub: 'Every mockup updates dynamically with your chosen LUCENAY shape and custom colors.',
    guidelinesHeading: 'Color System & Production Export',
    guidelinesSub: 'Copy calibrated hex tokens or download ready-to-use vector and raster assets.',
    controls: {
      lockup: 'Lockup Arrangement',
      palette: 'Curated Agency Palettes',
      customColors: 'Custom Color Studio (Full Control)',
      customBg: 'Background',
      customFg: 'Logo & Name',
      customAccent: 'Accent & {agency}',
      customMuted: 'Tagline',
      swapInvert: 'Swap Bg / Ink',
      canvasPolarity: 'Surface Polarity',
      darkCanvas: 'Dark Stage',
      lightCanvas: 'Light Stage',
      constructionGrid: 'Construction Grid',
      tracking: 'Wordmark Tracking',
      markScale: 'Mark Proportion',
      textPreview: 'Lockup Copy',
      resetDefaults: 'Reset Defaults',
    },
    specs: {
      paletteTitle: 'Active Brand Color Tokens',
      typographyTitle: 'Typographic Hierarchy',
      clearspaceTitle: 'Clearspace & Minimum Size',
      clearspaceDesc:
        'Maintain a minimum clearspace equal to the height of the "{agency}" descriptor on all four sides. Minimum digital width is 140px for full lockups and 24px for the standalone mark.',
      copyHex: 'Copy',
      copiedHex: 'Copied',
    },
  },
  ar: {
    heroKicker: 'نظام الهوية البصرية · ثمانية تصاميم وألوان مخصصة بالكامل',
    heroTitle: 'هوية LUCENAY البصرية المصممة للرؤية الأبعد وصناعة الأثر.',
    heroDesc:
      'استعرض 8 أشكال شعارات احترافية مصممة خصيصاً لـ LUCENAY {agency}. تحكم بحرية في جميع الألوان (الخلفية، الشعار، لون التمييز، والنص الثانوي)، جرب التطبيقات الواقعية، وحمّل ملفات SVG أو PNG عالية الدقة.',
    exportPrimary: 'تحميل SVG',
    exportPng: 'تحميل PNG (2400px)',
    exportPngTransparent: 'PNG بدون خلفية',
    copySvg: 'نسخ كود SVG',
    copiedSvg: 'تم النسخ',
    conceptsHeading: 'ثمانية أشكال شعارات احترافية',
    conceptsSub: 'اختر أي شكل لعرضه على المنصة الرئيسية وتحديث الموكاب وملفات التحميل فوراً.',
    customizerHeading: 'التحكم الكامل بالألوان والهندسة',
    customizerSub: 'اختر من 8 باليتات جاهزة أو خصص كل لون بنفسك عبر منتقي الألوان الكامل.',
    mockupsHeading: 'تطبيقات الهوية على أرض الواقع',
    mockupsSub: 'تتحدث جميع النماذج تلقائياً حسب الشكل والألوان التي تحددها.',
    guidelinesHeading: 'أكواد الألوان وحزمة التحميل',
    guidelinesSub: 'انسخ أكواد الألوان المعتمدة أو قم بتحميل ملفات الشعار الجاهزة للطباعة والويب.',
    controls: {
      lockup: 'توزيع الشعار (Lockup)',
      palette: 'باليتات ألوان جاهزة',
      customColors: 'استوديو الألوان الحر (تحكم كامل)',
      customBg: 'لون الخلفية',
      customFg: 'لون الشعار والاسم',
      customAccent: 'لون التمييز و {agency}',
      customMuted: 'لون النص الثانوي',
      swapInvert: 'عكس الخلفية واللون',
      canvasPolarity: 'لون الخلفية',
      darkCanvas: 'خلفية داكنة',
      lightCanvas: 'خلفية فاتحة',
      constructionGrid: 'شبكة البناء الهندسية',
      tracking: 'تباعد الحروف',
      markScale: 'حجم الأيقونة',
      textPreview: 'نصوص الشعار',
      resetDefaults: 'إعادة الضبط',
    },
    specs: {
      paletteTitle: 'الألوان النشطة للهوية',
      typographyTitle: 'النظام الطباعي والخطوط',
      clearspaceTitle: 'المساحة الآمنة وأصغر مقاس',
      clearspaceDesc:
        'حافظ على مساحة فارغة حول الشعار لا تقل عن ارتفاع كلمة {agency} من كل جانب. أصغر عرض رقمي للشعار الكامل 140px وللأيقونة المنفردة 24px.',
      copyHex: 'نسخ',
      copiedHex: 'تم النسخ',
    },
  },
};
