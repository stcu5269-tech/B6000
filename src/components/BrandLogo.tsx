import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'hero' | 'footer';
  onClick?: () => void;
}

const LeafMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-3' }) => (
  <svg viewBox="0 0 20 14" className={className} fill="currentColor" aria-hidden="true">
    <path d="M10 1C6.2 3.4 4.5 7.2 6.8 11.2C8.1 12.1 9.1 12.6 10 13C10.9 12.6 11.9 12.1 13.2 11.2C15.5 7.2 13.8 3.4 10 1ZM10 3.2C10.3 5.8 10.3 8.4 10 11.4C9.7 8.4 9.7 5.8 10 3.2Z" />
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header', onClick }) => {
  if (variant === 'hero') {
    return (
      <div className="flex flex-col items-center text-center select-none">
        <LeafMark className="w-5 h-3.5 text-[#E8C57B] mb-1" />
        <span className="font-brand text-3xl sm:text-4xl font-semibold tracking-[0.22em] text-white drop-shadow-sm leading-none">
          GENAWN
        </span>
        <span className="mt-1.5 text-[10px] sm:text-xs tracking-[0.28em] text-[#E8C57B] font-semibold uppercase">
          FRENCH BEAUTY &amp; CARE
        </span>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="flex flex-col items-start select-none">
        <div className="flex flex-col items-center">
          <LeafMark className="w-4 h-3 text-[#D8B064] mb-0.5" />
          <span className="font-brand text-3xl font-semibold tracking-[0.2em] text-white leading-none">
            GENAWN
          </span>
        </div>
        <span className="mt-1.5 text-[10px] tracking-[0.26em] text-[#D8B064] font-semibold uppercase">
          FRENCH BEAUTY &amp; CARE
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-center text-center group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1C32] rounded-lg px-2 py-0.5"
      aria-label="Genawn الرئيسية"
    >
      <LeafMark className="w-4 h-3 text-[#5C534E] mb-0.5" />
      <span className="font-brand text-[25px] sm:text-[29px] font-medium tracking-[0.16em] text-[#5C534E] leading-none">
        GENAWN
      </span>
      <span className="mt-1 text-[7.5px] sm:text-[8.5px] tracking-[0.26em] text-[#8E827C] font-medium uppercase whitespace-nowrap">
        SKINCARE • BEAUTY • WELLNESS
      </span>
    </button>
  );
};
