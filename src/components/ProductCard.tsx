import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatArabicPrice, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

const FrenchFlag: React.FC = () => (
  <svg
    viewBox="0 0 18 12"
    className="inline-block w-4 h-2.5 rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
    aria-label="فرنسا"
  >
    <rect width="6" height="12" x="0" fill="#002395" />
    <rect width="6" height="12" x="6" fill="#FFFFFF" />
    <rect width="6" height="12" x="12" fill="#ED2939" />
  </svg>
);

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onSelectProduct,
}) => {
  return (
    <article className="group bg-white rounded-2xl shadow-[0_2px_16px_rgba(43,18,22,0.05)] border border-[#F0E9E2] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(43,18,22,0.09)]">
      {/* Product image / visual */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="relative aspect-square w-full overflow-hidden bg-[#F7F2EC] text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7A1C32]"
        aria-label={`عرض تفاصيل ${product.name}`}
      >
        <ProductVisual
          visual={product.visual}
          brand={product.brand}
          alt={`${product.brand} ${product.name}`}
        />

        {/* Single badge matching exact screenshots */}
        {product.discountPercent ? (
          <span
            dir="ltr"
            className="absolute top-2.5 left-2.5 bg-[#7A1C32] text-white text-[11px] font-bold px-2.5 py-1 rounded-full leading-none shadow-sm tabular-nums"
          >
            - {product.discountPercent} %
          </span>
        ) : product.isNew ? (
          <span className="absolute top-2.5 right-2.5 bg-[#DFB96E] text-[#2B1216] text-[11px] font-bold px-3 py-1 rounded-full leading-none shadow-sm">
            جديد
          </span>
        ) : null}
      </button>

      {/* Card body */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 text-right">
        <div className="text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-[#C69948] uppercase truncate">
          {product.brand}
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="mt-1 text-right text-[#2B1216] font-bold text-[14px] sm:text-[15px] leading-snug line-clamp-2 hover:text-[#7A1C32] transition-colors cursor-pointer"
        >
          {product.name}
        </button>

        <div className="mt-1.5 flex items-center justify-start gap-1.5 text-xs text-[#7D6B6F] truncate">
          <span className="truncate">{product.subtitle.replace(' · فرنسا', '')}</span>
          <span aria-hidden="true">·</span>
          <FrenchFlag />
          <span className="shrink-0">فرنسا</span>
        </div>

        <div className="mt-auto pt-3 flex items-baseline gap-2 flex-wrap">
          <span className="text-[#7A1C32] font-extrabold text-[15px] sm:text-lg tabular-nums">
            {formatArabicPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[#9B8B8E] line-through text-xs sm:text-sm tabular-nums">
              {formatArabicPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-3 w-full bg-[#7A1C32] hover:bg-[#621527] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm py-2.5 px-3 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A1C32]"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" />
          <span>أضف للسلة</span>
        </button>
      </div>
    </article>
  );
};
