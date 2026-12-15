import React, { useEffect, useRef, useState } from 'react';
import { Award, Globe2, ShieldCheck, Users } from 'lucide-react';

export type CountryCode =
  | 'SA'
  | 'KW'
  | 'AE'
  | 'JO'
  | 'IQ'
  | 'MA'
  | 'TN'
  | 'DE'
  | 'IT'
  | 'ES';

export interface ExportCountry {
  code: CountryCode;
  name: string;
}

export interface GlobalPresenceStat {
  id: string;
  targetValue: number;
  label: string;
  icon: 'globe' | 'users' | 'award';
}

export const GLOBAL_PRESENCE_DATA: {
  titleAr: string;
  subtitleEn: string;
  importLicenseNumber: string;
  countries: ExportCountry[];
  stats: GlobalPresenceStat[];
} = {
  titleAr: 'منتجات فرنسية بمعايير عالمية',
  subtitleEn: 'French Quality, Worldwide Reach',
  importLicenseNumber: '8379/028800',
  countries: [
    { code: 'SA', name: 'المملكة العربية السعودية' },
    { code: 'KW', name: 'الكويت' },
    { code: 'AE', name: 'الإمارات' },
    { code: 'JO', name: 'الأردن' },
    { code: 'IQ', name: 'العراق' },
    { code: 'MA', name: 'المغرب' },
    { code: 'TN', name: 'تونس' },
    { code: 'DE', name: 'ألمانيا' },
    { code: 'IT', name: 'إيطاليا' },
    { code: 'ES', name: 'إسبانيا' },
  ],
  stats: [
    { id: 'countries', targetValue: 10, label: 'دول للتصدير', icon: 'globe' },
    { id: 'customers', targetValue: 1083789, label: 'عميل', icon: 'users' },
    { id: 'europe', targetValue: 3, label: 'دول أوروبية', icon: 'award' },
  ],
};

const CountryFlagSvg: React.FC<{ code: CountryCode; label: string }> = ({ code, label }) => {
  const baseClass =
    'inline-block w-4 h-3 rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.10)] overflow-hidden';

  switch (code) {
    case 'SA':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="12" fill="#006C35" />
          <path d="M5 4.2h8M5.8 5.5h6.4" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
          <path d="M5.2 8.2h7.6M11.6 7.4l1.2.8" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case 'KW':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="4" y="0" fill="#007A3D" />
          <rect width="18" height="4" y="4" fill="#FFFFFF" />
          <rect width="18" height="4" y="8" fill="#CE1126" />
          <polygon points="0,0 5.5,4 5.5,8 0,12" fill="#000000" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="4" y="0" fill="#00732F" />
          <rect width="18" height="4" y="4" fill="#FFFFFF" />
          <rect width="18" height="4" y="8" fill="#000000" />
          <rect width="4.8" height="12" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case 'JO':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="4" y="0" fill="#000000" />
          <rect width="18" height="4" y="4" fill="#FFFFFF" />
          <rect width="18" height="4" y="8" fill="#007A3D" />
          <polygon points="0,0 7.5,6 0,12" fill="#CE1126" />
          <circle cx="2.5" cy="6" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case 'IQ':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="4" y="0" fill="#CE1126" />
          <rect width="18" height="4" y="4" fill="#FFFFFF" />
          <rect width="18" height="4" y="8" fill="#000000" />
          <path d="M5.6 6h6.8" stroke="#007A3D" strokeWidth="1.2" strokeDasharray="1.5 1" />
        </svg>
      );
    case 'MA':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="12" fill="#C1272D" />
          <polygon
            points="9,3 9.9,5.7 12.7,5.7 10.4,7.3 11.3,9.9 9,8.3 6.7,9.9 7.6,7.3 5.3,5.7 8.1,5.7"
            fill="none"
            stroke="#006233"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'TN':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="12" fill="#E70013" />
          <circle cx="9" cy="6" r="3.2" fill="#FFFFFF" />
          <circle cx="9.2" cy="6" r="2" fill="#E70013" />
          <circle cx="9.8" cy="6" r="1.6" fill="#FFFFFF" />
          <circle cx="10.1" cy="6" r="0.7" fill="#E70013" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="4" y="0" fill="#000000" />
          <rect width="18" height="4" y="4" fill="#DD0000" />
          <rect width="18" height="4" y="8" fill="#FFCE00" />
        </svg>
      );
    case 'IT':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="6" height="12" x="0" fill="#009246" />
          <rect width="6" height="12" x="6" fill="#FFFFFF" />
          <rect width="6" height="12" x="12" fill="#CE2B37" />
        </svg>
      );
    case 'ES':
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label={label}>
          <rect width="18" height="3" y="0" fill="#AA151B" />
          <rect width="18" height="6" y="3" fill="#F1BF00" />
          <rect width="18" height="3" y="9" fill="#AA151B" />
          <rect width="2.2" height="2.8" x="4.2" y="4.6" rx="0.5" fill="#AA151B" />
        </svg>
      );
  }
};

function useCountUp(target: number, isVisible: boolean, durationMs = 1350): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, isVisible, durationMs]);

  return value;
}

const StatCard: React.FC<{ stat: GlobalPresenceStat; isVisible: boolean }> = ({
  stat,
  isVisible,
}) => {
  const count = useCountUp(stat.targetValue, isVisible, stat.targetValue > 1000 ? 1500 : 1000);

  const Icon =
    stat.icon === 'globe' ? Globe2 : stat.icon === 'users' ? Users : Award;

  return (
    <div className="rounded-2xl bg-white border border-[#EDE2D6] hover:border-[#DFB96E] px-2 py-2.5 sm:px-4 sm:py-3.5 text-center shadow-[0_4px_14px_rgba(43,18,22,0.03)] transition-all duration-300">
      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FBF5EA] border border-[#EEDBB6] text-[#B48834] flex items-center justify-center mx-auto mb-1.5">
        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </div>
      <div
        dir="ltr"
        className="text-[15px] sm:text-2xl font-extrabold text-[#7A1C32] tabular-nums leading-tight tracking-tight"
      >
        {count.toLocaleString('en-US')}
      </div>
      <div className="mt-0.5 text-[11px] sm:text-xs font-bold text-[#5C494C]">
        {stat.label}
      </div>
    </div>
  );
};

export const GlobalPresenceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="الانتشار العالمي لمنتجات Genawn"
      className="max-w-4xl mx-auto px-4 sm:px-6 pb-8 pt-0"
    >
      <div
        className={`rounded-[24px] bg-gradient-to-b from-white via-[#FFFDF9] to-[#FBF7EF] border border-[#DFB96E]/60 px-4 py-5 sm:px-7 sm:py-6 shadow-[0_12px_32px_rgba(43,18,22,0.05)] transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-90 translate-y-2'
        }`}
      >
        {/* Header */}
        <header className="text-center space-y-1.5">
          <div className="inline-flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#B48834] uppercase font-brand">
            <Globe2 className="w-3.5 h-3.5 text-[#C69948]" />
            <span>{GLOBAL_PRESENCE_DATA.subtitleEn}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#2B1216] text-balance">
            {GLOBAL_PRESENCE_DATA.titleAr}
          </h2>
          <div className="mx-auto w-16 h-[1.5px] rounded-full bg-gradient-to-l from-[#E8C57B] via-[#7A1C32]/60 to-[#E8C57B]" />
        </header>

        {/* 3 Stats Cards */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3.5">
          {GLOBAL_PRESENCE_DATA.stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} isVisible={isVisible} />
          ))}
        </div>

        {/* 10 Export Countries with Flags */}
        <div className="mt-4 pt-3.5 border-t border-[#EFE5D8]">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {GLOBAL_PRESENCE_DATA.countries.map((country) => (
              <div
                key={country.code}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#ECE1D5] hover:border-[#CFA252] hover:-translate-y-0.5 transition-all duration-200 text-[11px] sm:text-xs font-bold text-[#2B1216] shadow-[0_1px_4px_rgba(43,18,22,0.03)]"
              >
                <CountryFlagSvg code={country.code} label={country.name} />
                <span>{country.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Import License Number */}
        <div className="mt-3.5 pt-3 border-t border-[#EFE5D8] flex items-center justify-center gap-2 text-xs sm:text-sm text-[#5C494C]">
          <ShieldCheck className="w-4 h-4 text-[#C69948] shrink-0" />
          <span className="font-bold">رقم ترخيص الاستيراد:</span>
          <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums">
            {GLOBAL_PRESENCE_DATA.importLicenseNumber}
          </span>
        </div>
      </div>
    </section>
  );
};
