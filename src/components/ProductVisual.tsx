import React, { useEffect, useState } from 'react';
import type { VisualStyle } from '../data/products';

interface ProductVisualProps {
  visual: VisualStyle;
  brand: string;
  alt: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ visual, brand, alt }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [visual]);

  if (visual.type === 'photo' && !hasError) {
    return (
      <div className="relative w-full h-full bg-[#F5EFE9] overflow-hidden">
        <img
          src={visual.src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#FAF5EA] to-[#EFE5D6] flex flex-col items-center justify-center p-4 text-center">
      <svg viewBox="0 0 20 14" className="w-5 h-3.5 text-[#7A1C32] mb-1" fill="currentColor" aria-hidden="true">
        <path d="M10 1C6.2 3.4 4.5 7.2 6.8 11.2C8.1 12.1 9.1 12.6 10 13C10.9 12.6 11.9 12.1 13.2 11.2C15.5 7.2 13.8 3.4 10 1Z" />
      </svg>
      <span className="font-brand text-xl font-semibold tracking-[0.2em] text-[#2B1216]">
        {brand}
      </span>
      <span className="mt-1 text-[10px] text-[#6E5A5E] line-clamp-2">{alt}</span>
    </div>
  );
};
