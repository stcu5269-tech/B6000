import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, Truck } from 'lucide-react';
import { formatArabicPrice, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PlacedOrder {
  code: string;
  customerName: string;
  phone: string;
  address: string;
  total: number;
  itemsCount: number;
  stageIndex: number;
  createdAt: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOrderPlaced: (order: PlacedOrder) => void;
  onOpenTracker: (code: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderPlaced,
  onOpenTracker,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'done'>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 1500 || subtotal === 0 ? 0 : 65;
  const total = subtotal + shipping;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('يرجى إدخال الاسم ورقم الهاتف والعنوان بالكامل.');
      return;
    }
    setError('');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newOrder: PlacedOrder = {
      code: `GNW-2026-${randomNum}`,
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      total,
      itemsCount: totalCount,
      stageIndex: 1,
      createdAt: 'الآن',
    };
    setConfirmedOrder(newOrder);
    onOrderPlaced(newOrder);
    onClearCart();
    setCheckoutStep('done');
  };

  const handleClose = () => {
    setError('');
    if (checkoutStep === 'done') {
      setCheckoutStep('cart');
      setName('');
      setPhone('');
      setAddress('');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="سلة التسوق">
      <div className="fixed inset-0 bg-black/45 backdrop-blur-[2px]" onClick={handleClose} />

      <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#EFE8E2]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#7A1C32]" />
            <h2 className="text-lg font-bold text-[#2B1216]">
              سلة التسوق ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C494C] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
            aria-label="إغلاق السلة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {checkoutStep === 'done' && confirmedOrder ? (
            <div className="bg-white rounded-2xl p-6 border border-[#EFE8E2] text-center space-y-4 mt-4">
              <div className="w-14 h-14 rounded-full bg-[#F5EAEF] text-[#7A1C32] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#2B1216]">تم استلام طلبكِ بنجاح</h3>
              <p className="text-sm text-[#6E5A5E] leading-relaxed">
                شكراً لاختياركِ Genawn. جاري تجهيز منتجاتكِ الفرنسية في فروع الشركة وسيتواصل معكِ المندوب قريباً.
              </p>

              <div className="bg-[#FAF7F2] rounded-xl p-4 border border-[#EFE8E2] space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6E5A5E]">رقم متابعة الطلب</span>
                  <span dir="ltr" className="font-bold text-[#7A1C32] tabular-nums">
                    {confirmedOrder.code}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E5A5E]">طريقة الدفع</span>
                  <span className="font-semibold text-[#2B1216]">الدفع عند الاستلام</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E5A5E]">الإجمالي</span>
                  <span className="font-bold text-[#2B1216] tabular-nums">
                    {formatArabicPrice(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const code = confirmedOrder.code;
                  handleClose();
                  onOpenTracker(code);
                }}
                className="w-full py-3 px-4 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Truck className="w-4 h-4" />
                <span>متابعة طلب المندوب الآن</span>
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-white border border-[#EFE8E2] flex items-center justify-center text-[#9E8B8E]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-bold text-[#2B1216]">سلة التسوق فارغة</p>
                <p className="text-sm text-[#6E5A5E]">اكتشفي أرقى منتجات العناية الفرنسية وأضيفيها إلى سلتكِ.</p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 rounded-full bg-[#7A1C32] text-white text-sm font-semibold hover:bg-[#621527] transition-colors cursor-pointer"
              >
                تصفحي المنتجات
              </button>
            </div>
          ) : checkoutStep === 'form' ? (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
              <div className="bg-white rounded-2xl p-4 border border-[#EFE8E2] space-y-3">
                <h3 className="font-bold text-[#2B1216] text-base">بيانات التوصيل (الدفع عند الاستلام)</h3>

                {error && (
                  <p className="text-xs text-[#7A1C32] bg-[#FAF0F2] px-3 py-2 rounded-lg font-medium">
                    {error}
                  </p>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#5C494C] mb-1">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: سارة أحمد"
                    className="w-full rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2.5 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C494C] mb-1">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01012345678"
                    className="w-full text-right rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2.5 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C494C] mb-1">
                    العنوان بالتفصيل (المحافظة / المنطقة / الشارع)
                  </label>
                  <textarea
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="مثال: القاهرة - مدينة نصر - شارع عباس العقاد..."
                    className="w-full rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2.5 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="text-xs font-semibold text-[#7A1C32] hover:underline cursor-pointer"
              >
                ← العودة لمراجعة السلة
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl p-3 border border-[#EFE8E2] flex gap-3 items-center"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#F7F2EC]">
                    <ProductVisual
                      visual={product.visual}
                      brand={product.brand}
                      alt={product.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-semibold text-[#C69948] uppercase">
                      {product.brand}
                    </div>
                    <h4 className="text-sm font-bold text-[#2B1216] truncate">{product.name}</h4>
                    <div className="text-sm font-bold text-[#7A1C32] mt-1 tabular-nums">
                      {formatArabicPrice(product.price * quantity)}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-[#E5DBD3] rounded-full bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#2B1216] hover:text-[#7A1C32] cursor-pointer"
                          aria-label="زيادة الكمية"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold tabular-nums">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-[#2B1216] hover:text-[#7A1C32] cursor-pointer"
                          aria-label="تقليل الكمية"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        className="p-1.5 text-[#8E7B7E] hover:text-[#7A1C32] transition-colors cursor-pointer"
                        aria-label={`حذف ${product.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && checkoutStep !== 'done' && (
          <div className="bg-white border-t border-[#EFE8E2] p-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6E5A5E]">
                <span>المجموع الفرعي</span>
                <span className="tabular-nums font-semibold">{formatArabicPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6E5A5E]">
                <span>رسوم التوصيل</span>
                <span className="tabular-nums font-semibold">
                  {shipping === 0 ? 'مجاني' : formatArabicPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-[#2B1216] font-extrabold text-base pt-2 border-t border-[#EFE8E2]">
                <span>الإجمالي</span>
                <span className="text-[#7A1C32] tabular-nums">{formatArabicPrice(total)}</span>
              </div>
            </div>

            {checkoutStep === 'cart' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('form')}
                className="w-full py-3 px-4 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                إتمام الطلب
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3 px-4 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                تأكيد الطلب ({formatArabicPrice(total)})
              </button>
            )}

            <p className="text-[11px] text-center text-[#8E7B7E]">
              الأسعار المعروضة والصور توضيحية، وقد تختلف عند تأكيد الطلب.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
