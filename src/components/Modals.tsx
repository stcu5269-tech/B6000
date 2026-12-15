import React, { useState, useEffect } from 'react';
import {
  X,
  ShoppingBag,
  Truck,
  CheckCircle2,
  Briefcase,
  Send,
  MapPin,
  Clock,
  Search,
} from 'lucide-react';
import { formatArabicPrice, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';
import type { PlacedOrder } from './CartDrawer';

/* =========================================================
   1. Product Detail Modal
   ========================================================= */
interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#EFE8E2]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 left-3.5 z-20 w-9 h-9 rounded-full bg-white/90 text-[#2B1216] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
          aria-label="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/3] w-full bg-[#F7F2EC]">
          <ProductVisual
            visual={product.visual}
            brand={product.brand}
            alt={product.name}
          />
        </div>

        <div className="p-6 text-right space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold tracking-wider text-[#C69948] uppercase">
              {product.brand}
            </span>
            <span className="text-xs text-[#7D6B6F]">الحجم: {product.size}</span>
          </div>

          <h3 className="text-xl font-bold text-[#2B1216]">{product.name}</h3>
          <p className="text-sm text-[#5C494C] leading-relaxed">{product.description}</p>

          <div className="pt-2 flex items-baseline gap-2.5">
            <span className="text-2xl font-extrabold text-[#7A1C32] tabular-nums">
              {formatArabicPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#9B8B8E] line-through tabular-nums">
                {formatArabicPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full py-3 px-5 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>أضف للسلة</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   2. Delegate / Order Tracking Modal (متابعة طلب مندوب)
   ========================================================= */
interface DelegateTrackerModalProps {
  isOpen: boolean;
  initialCode?: string;
  orders: PlacedOrder[];
  onClose: () => void;
}

const TRACKING_STAGES = [
  'تم استلام الطلب وتأكيده',
  'جاري التجهيز في مخزن الشركة',
  'تم التسليم لمندوب التوصيل',
  'تم التسليم للعميل بنجاح',
];

export const DelegateTrackerModal: React.FC<DelegateTrackerModalProps> = ({
  isOpen,
  initialCode,
  orders,
  onClose,
}) => {
  const [query, setQuery] = useState(initialCode || '');
  const [foundOrder, setFoundOrder] = useState<PlacedOrder | null>(null);
  const [notFound, setNotFound] = useState(false);

  const findOrder = (searchText: string): PlacedOrder | null => {
    const cleaned = searchText.trim().toLowerCase();
    if (!cleaned) return null;

    const fromOrders = orders.find(
      (o) => o.code.toLowerCase() === cleaned || o.phone.trim() === cleaned
    );
    if (fromOrders) return fromOrders;

    try {
      const savedRaw = localStorage.getItem('genawn_admin_transfers');
      const parsed = savedRaw ? JSON.parse(savedRaw) : [];
      if (Array.isArray(parsed)) {
        const match = parsed.find(
          (r: { code?: string; contactPhone?: string; senderPhone?: string }) =>
            r.code?.toLowerCase() === cleaned ||
            r.contactPhone?.trim() === cleaned ||
            r.senderPhone?.trim() === cleaned
        );
        if (match) {
          return {
            code: match.code,
            customerName: match.applicantName || '',
            phone: match.contactPhone || '',
            address: `${match.governorate || ''} - ${match.address || ''}`.replace(/^ - | - $/g, ''),
            total: match.shippingSpeed === 'express' ? 165 : 90,
            itemsCount: 1,
            stageIndex: 0,
            createdAt: 'الآن (قيد مراجعة التحويل)',
          };
        }
      }
    } catch {
      // ignore invalid storage
    }

    return null;
  };

  useEffect(() => {
    if (isOpen) {
      if (initialCode) {
        setQuery(initialCode);
        const match = findOrder(initialCode);
        setFoundOrder(match);
        setNotFound(!match);
      } else {
        setQuery('');
        setFoundOrder(null);
        setNotFound(false);
      }
    }
  }, [isOpen, initialCode, orders]);

  if (!isOpen) return null;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) {
      setFoundOrder(null);
      setNotFound(false);
      return;
    }
    const match = findOrder(cleaned);
    if (match) {
      setFoundOrder(match);
      setNotFound(false);
    } else {
      setFoundOrder(null);
      setNotFound(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#EFE8E2]">
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#EFE8E2]">
          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-[#7A1C32]" />
            <h3 className="text-base font-bold text-[#2B1216]">متابعة طلب مندوب</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#5C494C] hover:bg-[#FAF7F2] cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <form onSubmit={handleTrack} className="flex gap-2">
            <input
              type="text"
              dir="ltr"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب رقم الطلب"
              className="flex-1 text-right rounded-full border border-[#E0D4CB] bg-white px-4 py-2.5 text-sm text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>بحث</span>
            </button>
          </form>

          {!foundOrder && !notFound && (
            <div className="bg-white rounded-2xl p-4 border border-[#EFE8E2] text-center text-xs sm:text-sm text-[#6E5A5E]">
              اكتب رقم الطلب الذي ظهر لك لمتابعة حالة طلبك.
            </div>
          )}

          {notFound && (
            <div className="bg-white rounded-2xl p-4 border border-[#EFE8E2] text-center text-sm text-[#6E5A5E]">
              لم يتم العثور على طلب بهذا الرقم. يرجى التأكد من رقم الطلب أو رقم الهاتف.
            </div>
          )}

          {foundOrder && (
            <div className="bg-white rounded-2xl p-4 border border-[#EFE8E2] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#F2EAE4]">
                <div>
                  <div className="text-xs text-[#7D6B6F]">رقم الطلب</div>
                  <div dir="ltr" className="text-sm font-bold text-[#7A1C32] tabular-nums">
                    {foundOrder.code}
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-xs text-[#7D6B6F]">الإجمالي</div>
                  <div className="text-sm font-bold text-[#2B1216] tabular-nums">
                    {foundOrder.total > 0
                      ? formatArabicPrice(foundOrder.total)
                      : 'حسب التحويل'}
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-xs text-[#5C494C]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C69948]" />
                  <span>{foundOrder.address}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C69948]" />
                  <span>وقت التسجيل: {foundOrder.createdAt}</span>
                </div>
              </div>

              {foundOrder.stageIndex === 0 && (
                <div className="rounded-xl bg-[#FBF5EA] border border-[#DFB96E] p-3.5 flex items-start gap-2.5 text-right">
                  <Clock className="w-4 h-4 text-[#7A1C32] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="text-xs sm:text-sm font-extrabold text-[#7A1C32]">
                      الطلب بيتأكد — برجاء الانتظار
                    </div>
                    <p className="text-xs text-[#4F3B3F] leading-relaxed font-semibold">
                      جاري مراجعة طلبك وتأكيد التحويل، وسيتم الرد عليك في خلال 48 ساعة.
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-1">
                {TRACKING_STAGES.map((label, idx) => {
                  const active = idx <= foundOrder.stageIndex;
                  const stageText =
                    idx === 0 && foundOrder.stageIndex === 0
                      ? 'الطلب بيتأكد برجاء الانتظار (الرد خلال 48 ساعة)'
                      : label;
                  return (
                    <div key={label} className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          idx === 0 && foundOrder.stageIndex === 0
                            ? 'bg-[#C69948] text-white'
                            : active
                            ? 'bg-[#7A1C32] text-white'
                            : 'bg-[#F2EAE4] text-[#9E8B8E]'
                        }`}
                      >
                        {idx === 0 && foundOrder.stageIndex === 0 ? (
                          <Clock className="w-3.5 h-3.5" />
                        ) : active ? (
                          '✓'
                        ) : (
                          idx + 1
                        )}
                      </div>
                      <span
                        className={`text-xs sm:text-sm ${
                          active ? 'font-bold text-[#2B1216]' : 'text-[#8E7B7E]'
                        }`}
                      >
                        {stageText}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   3. Job Application Modal (قدّم على وظيفة الآن)
   ========================================================= */
interface JobApplicationModalProps {
  isOpen: boolean;
  selectedShift?: string;
  onClose: () => void;
}

const JOB_ROLES = [
  'موظف متابعة خدمة العملاء - كول سنتر (العمل من المنزل)',
  'مندوب مبيعات وتوصيل (القاهرة والجيزة)',
  'أخصائية استشارات عناية بالبشرة',
  'منسق مخزون وتجهيز شحنات (فروع الشركة)',
];

const MODAL_SHIFTS = [
  'الشيفت الصباحي (9:00 ص – 1:00 م)',
  'الشيفت المسائي الأول (3:00 م – 6:00 م)',
  'الشيفت المسائي الثاني (7:00 م – 11:00 م)',
];

export const JobApplicationModal: React.FC<JobApplicationModalProps> = ({
  isOpen,
  selectedShift,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState('');
  const [role, setRole] = useState(JOB_ROLES[0]);
  const [shift, setShift] = useState(selectedShift || MODAL_SHIFTS[0]);
  const [experience, setExperience] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedShift) {
      setShift(selectedShift);
    }
  }, [selectedShift]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setPhone('');
    setGovernorate('');
    setExperience('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={resetAndClose} />
      <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#EFE8E2] max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#EFE8E2] shrink-0">
          <div className="flex items-center gap-2.5">
            <Briefcase className="w-5 h-5 text-[#7A1C32]" />
            <h3 className="text-base font-bold text-[#2B1216]">التقديم على وظيفة في Genawn</h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#5C494C] hover:bg-[#FAF7F2] cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto">
          {submitted ? (
            <div className="bg-white rounded-2xl p-6 border border-[#EFE8E2] text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#EDF9F2] text-[#0E7443] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-[#2B1216]">تم إرسال طلب التقديم بنجاح</h4>
              <p className="text-sm text-[#6E5A5E] leading-relaxed">
                شكراً لك يا {fullName}. تم تسجيل طلبك لوظيفة &quot;{role}&quot; ({shift}) وسيتم التواصل معك على رقم {phone} لإضافتك إلى جروب العمل الرسمي. التوظيف مجاني تمامًا.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-6 py-2.5 rounded-full bg-[#7A1C32] text-white text-sm font-semibold hover:bg-[#621527] cursor-pointer"
              >
                حسناً
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 bg-white rounded-2xl p-4 border border-[#EFE8E2]">
              <div className="rounded-xl bg-[#EDF9F2] border border-[#B7E4CA] px-3 py-2 text-xs text-[#0C5230] font-semibold">
                التوظيف مجاني تمامًا ولا توجد أي رسوم للتقديم أو التعاقد.
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C494C] mb-1">الاسم بالكامل</label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="أدخل الاسم الثلاثي"
                  className="w-full rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C494C] mb-1">رقم الهاتف / واتساب</label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01012345678"
                    className="w-full text-right rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C494C] mb-1">المحافظة</label>
                  <input
                    type="text"
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    placeholder="مثال: القاهرة / الجيزة"
                    className="w-full rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C494C] mb-1">الوظيفة المطلوبة</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                >
                  {JOB_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C494C] mb-1">الشيفت المناسب لك</label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className="w-full rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                >
                  {MODAL_SHIFTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C494C] mb-1">ملاحظات إضافية (اختياري)</label>
                <textarea
                  rows={2}
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="لا يشترط خبرة سابقة — اكتب أي ملاحظة تود إضافتها..."
                  className="w-full rounded-xl border border-[#E5DBD3] bg-[#FCFBF9] px-3.5 py-2 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                إرسال طلب التقديم
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   4. WhatsApp Chat Modal (واتساب - الرد الآلي الفوري)
   ========================================================= */
export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.002 2.667C8.647 2.667 2.667 8.647 2.667 16.002c0 2.352.615 4.65 1.784 6.674L2.56 29.333l6.827-1.79a13.27 13.27 0 0 0 6.615 1.792h.005c7.353 0 13.326-5.98 13.326-13.333 0-3.562-1.387-6.912-3.905-9.431a13.24 13.24 0 0 0-9.426-3.904Zm7.772 18.893c-.325.915-1.908 1.747-2.633 1.855-.672.1-1.522.142-2.456-.155-.566-.18-1.294-.42-2.226-.823-3.917-1.69-6.475-5.638-6.671-5.899-.195-.26-1.594-2.12-1.594-4.045 0-1.925 1.008-2.871 1.366-3.262.358-.39.782-.488 1.042-.488.26 0 .52.002.748.014.24.012.562-.091.879.67.325.781 1.106 2.7 1.204 2.896.098.195.163.423.033.683-.13.26-.195.423-.39.65-.195.228-.411.509-.586.683-.195.195-.398.407-.171.798.228.39 1.011 1.668 2.171 2.702 1.491 1.33 2.748 1.742 3.139 1.937.39.195.618.163.846-.098.228-.26.976-1.139 1.236-1.53.26-.39.521-.325.879-.195.358.13 2.277 1.074 2.668 1.27.39.195.65.293.748.455.098.163.098.944-.228 1.86Z" />
  </svg>
);

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SupportMsg {
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

const getNowTime = (): string => {
  try {
    return new Date().toLocaleTimeString('ar-EG', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'الآن';
  }
};

const normalizeArabic = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');

const lookupSavedOrder = (rawText: string): string | null => {
  const cleaned = rawText.trim().toLowerCase();
  const codeMatch = cleaned.match(/gnw-[a-z0-9-]+/i);
  const phoneMatch = cleaned.match(/01[0-9]{9}/);
  const token = codeMatch?.[0] || phoneMatch?.[0];
  if (!token) return null;

  try {
    const transfersRaw = localStorage.getItem('genawn_admin_transfers');
    const transfers = transfersRaw ? JSON.parse(transfersRaw) : [];
    if (Array.isArray(transfers)) {
      const match = transfers.find(
        (r: { code?: string; contactPhone?: string; senderPhone?: string }) =>
          r.code?.toLowerCase() === token ||
          r.contactPhone?.trim() === token ||
          r.senderPhone?.trim() === token
      );
      if (match) {
        return `تم العثور على طلبك رقم ${match.code}:\n• الحالة: الطلب بيتأكد حاليًا برجاء الانتظار.\n• مدة الرد: يتم تأكيد التحويل والرد عليك خلال 48 ساعة.\n• سرعة التوصيل: ${match.shippingSpeed === 'express' ? 'توصيل سريع (165 جنيه)' : 'توصيل عادي (90 جنيه)'}.`;
      }
    }

    const ordersRaw = localStorage.getItem('genawn_orders');
    const orders = ordersRaw ? JSON.parse(ordersRaw) : [];
    if (Array.isArray(orders)) {
      const match = orders.find(
        (o: { code?: string; phone?: string }) =>
          o.code?.toLowerCase() === token || o.phone?.trim() === token
      );
      if (match) {
        return `تم العثور على طلبك رقم ${match.code}:\n• الحالة: الطلب مسجّل وقيد المراجعة والتجهيز.\n• العنوان: ${match.address || 'مسجل بالطلب'}.`;
      }
    }
  } catch {
    // ignore storage errors
  }

  return `لم يتم العثور على طلب مسجل برقم (${token.toUpperCase()}).\nتأكد من كتابة رقم الطلب الصحيح مثل GNW-123456، وإذا رفعت إيصال التحويل للتو فسيتم المراجعة والرد خلال 48 ساعة.`;
};

const saveSupportCallback = (name: string, phone: string, complaint: string): string => {
  const ticketCode = `CS-${Math.floor(100000 + Math.random() * 900000)}`;
  try {
    const existingRaw = localStorage.getItem('genawn_support_callbacks');
    const parsed = existingRaw ? JSON.parse(existingRaw) : [];
    const existing = Array.isArray(parsed) ? parsed : [];
    localStorage.setItem(
      'genawn_support_callbacks',
      JSON.stringify([
        {
          code: ticketCode,
          name: name.trim(),
          phone: phone.trim(),
          complaint: complaint.trim(),
          status: 'سيتم الاتصال خلال 48 ساعة',
          createdAt: new Date().toISOString(),
        },
        ...existing,
      ])
    );
  } catch {
    // ignore storage errors
  }
  return ticketCode;
};

interface AutoReplyResult {
  reply: string;
  openCallbackForm?: boolean;
}

const getWhatsAppAutoReply = (rawText: string): AutoReplyResult => {
  const trimmedRaw = rawText.trim();
  const q = normalizeArabic(trimmedRaw);

  // 0. إذا كتب العميل رسالة فيها رقم هاتف + شكوى أو طلب تواصل مباشرة
  const phoneInText = trimmedRaw.match(/01[0-9]{9}/)?.[0];
  if (
    phoneInText &&
    !/gnw-/i.test(trimmedRaw) &&
    trimmedRaw.replace(phoneInText, '').trim().length >= 8
  ) {
    const ticketCode = saveSupportCallback(
      'عميل واتساب',
      phoneInText,
      trimmedRaw
    );
    return {
      reply:
        `تم استلام رقمك والشكوى بنجاح ✅\n` +
        `• رقم المتابعة: ${ticketCode}\n` +
        `• رقم الهاتف المسجل: ${phoneInText}\n` +
        `• سيتواصل معك أحد ممثلي خدمة عملاء Genawn هاتفيًا خلال 48 ساعة.`,
    };
  }

  // 0b. طلب مكالمة خدمة العملاء / تقديم شكوى
  if (
    q.includes('يكلمن') ||
    q.includes('يكلمك') ||
    q.includes('خدمه عملاء') ||
    q.includes('خدمه العملاء') ||
    q.includes('شكو') ||
    q.includes('مكالم') ||
    q.includes('اتصال') ||
    q.includes('كلموني') ||
    q.includes('موظف')
  ) {
    return {
      reply:
        '📞 طلب تواصل من خدمة العملاء:\n' +
        'لو عايز حد من خدمة العملاء يكلمك، ابعتلنا اسمك ورقمك والشكوى في الخانات بالأسفل (أو في رسالة واحدة هنا)، وهنكلمك خلال 48 ساعة.',
      openCallbackForm: true,
    };
  }

  const orderLookupReply = lookupSavedOrder(rawText);
  if (orderLookupReply) return { reply: orderLookupReply };

  // 1. تأخير المندوب
  if (
    q.includes('تاخير') ||
    q.includes('متاخر') ||
    q.includes('تاخر') ||
    q.includes('موصلش') ||
    q.includes('اتأخر') ||
    q.includes('اتاخرت')
  ) {
    return {
      reply:
        'بخصوص تأخير المندوب:\n' +
        '• التوصيل السريع يتم خلال 24 ساعة (165 جنيه)، والتوصيل العادي خلال 4 أيام (90 جنيه) حسب المحافظة.\n' +
        '• يرجى العلم أن مراجعة وتأكيد التحويل تستغرق حتى 48 ساعة قبل تسليم الشحنة للمندوب.\n' +
        '• أرسل رقم الطلب هنا الآن (مثال: GNW-123456) أو اضغط «عايز خدمة العملاء يكلمني» لإرسال رقمك واسمك والشكوى وهنكلمك خلال 48 ساعة.',
    };
  }

  // 2. كل تفاصيل الوظيفة (كاملة وشاملة)
  if (
    q.includes('كل تفاصيل') ||
    q.includes('تفاصيل الوظيف') ||
    q.includes('كول سنتر') ||
    q.includes('وظيف') ||
    q.includes('شغل') ||
    q.includes('تقديم')
  ) {
    return {
      reply:
        '📋 كل تفاصيل وظيفة كول سنتر من المنزل (Genawn):\n\n' +
        '• طبيعة العمل: متابعة عملاء الشركة هاتفيًا بعد استلام المنتجات (28 إلى 35 مكالمة يوميًا، حوالي دقيقة لكل عميل) وتسجيل الملاحظات على جروب الواتساب الرسمي — بدون تسويق أو مبيعات.\n' +
        '• الشروط: متاحة للبنات والسيدات والشباب في جميع المحافظات، بدون خبرة سابقة وبدون مؤهل دراسي محدد.\n' +
        '• الراتب الثابت: ٧٬٩٠٠ ج.م شهريًا (أو ١٬٩٥٠ ج.م أسبوعيًا) — الصرف كل يوم خميس عبر فودافون كاش أو اتصالات كاش أو InstaPay أو أي منفذ محافظ.\n' +
        '• ساعات العمل: 3 إلى 4 ساعات يوميًا باختيارك من 3 شيفتات:\n' +
        '  - الصباحي: 9:00 ص – 1:00 م\n' +
        '  - المسائي الأول: 3:00 م – 6:00 م\n' +
        '  - المسائي الثاني: 7:00 م – 11:00 م\n' +
        '• المميزات والتدريب: متابعة يومية من مديرة الفريق، عقد عمل مختوم، كارنيه وظيفي، تأمين بعد 6 أشهر، حوافز ومكافآت، وبدون رسوم توظيف.\n' +
        '• استلام خط العمل: مجانًا من فرع الإسكندرية أو بني سويف (حضور شخصي)، أو عبر المندوب لأي محافظة (سريع 165 جنيه / عادي 90 جنيه).',
    };
  }

  // 3. أسئلة محددة عن الراتب وطرق القبض
  if (
    q.includes('راتب') ||
    q.includes('مرتب') ||
    q.includes('قبض') ||
    q.includes('فلوس') ||
    q.includes('خميس') ||
    q.includes('فودافون') ||
    q.includes('اتصالات')
  ) {
    return {
      reply:
        '💰 تفاصيل الراتب وموعد الصرف:\n' +
        '• الراتب الشهري الثابت: ٧٬٩٠٠ ج.م.\n' +
        '• أو القبض الأسبوعي: ١٬٩٥٠ ج.م كل أسبوع.\n' +
        '• موعد الصرف: كل يوم خميس.\n' +
        '• طرق استلام الراتب: فودافون كاش، اتصالات كاش، InstaPay، أو أي منفذ/سنترال يدعم المحافظ الإلكترونية.',
    };
  }

  // 4. أسئلة عن الشيفتات وساعات العمل أو الشروط والتدريب والمميزات
  if (
    q.includes('شيفت') ||
    q.includes('مواعيد') ||
    q.includes('ساعات') ||
    q.includes('شروط') ||
    q.includes('خبره') ||
    q.includes('مؤهل') ||
    q.includes('تدريب') ||
    q.includes('عقد') ||
    q.includes('تامين') ||
    q.includes('كارنيه')
  ) {
    return {
      reply:
        '🕒 الشروط والشيفتات والمميزات:\n' +
        '• الشيفتات المتاحة (3 – 4 ساعات يوميًا):\n' +
        '  1) الصباحي: 9:00 ص – 1:00 م\n' +
        '  2) المسائي الأول: 3:00 م – 6:00 م\n' +
        '  3) المسائي الثاني: 7:00 م – 11:00 م\n' +
        '• الشروط: لا يشترط خبرة أو مؤهل دراسي معين، والعمل أونلاين بالكامل من المنزل لجميع المحافظات.\n' +
        '• التدريب والمميزات: إضافة لجروب العمل مع مديرة فريق، عقد عمل مختوم، كارنيه وظيفي، تأمين بعد 6 أشهر، وحوافز ومكافآت.',
    };
  }

  // 5. طرق الدفع والتحويل ورسوم توصيل الخط
  if (
    q.includes('دفع') ||
    q.includes('تحويل') ||
    q.includes('اورانج') ||
    q.includes('انستا') ||
    q.includes('اسعار الشحن') ||
    q.includes('مصاريف') ||
    q.includes('165') ||
    q.includes('90') ||
    q.includes('ايصال')
  ) {
    return {
      reply:
        '💳 طرق الدفع والتحويل المسبق في Genawn:\n' +
        '• لا يوجد دفع عند الاستلام نهائيًا — التحويل مسبقًا لإتمام الطلب:\n' +
        '  - توصيل سريع (خلال 24 ساعة): 165 جنيه.\n' +
        '  - توصيل عادي (خلال 4 أيام): 90 جنيه.\n' +
        '• حسابات التحويل المعتمدة:\n' +
        '  1) Orange Cash: 01221237546 (باسم: هوايدة)\n' +
        '  2) InstaPay: 01120598763 (باسم: إيمان)\n' +
        '• بعد رفع صورة الإيصال، يظهر لك رقم الطلب وتستغرق المراجعة والتأكيد حتى 48 ساعة.',
    };
  }

  // 6. فروع الشركة وعناوينها واستلام الخط من الفرع
  if (
    q.includes('فرع') ||
    q.includes('فروع') ||
    q.includes('اسكندري') ||
    q.includes('بني سويف') ||
    q.includes('عنوان') ||
    q.includes('مقر') ||
    q.includes('خط') ||
    q.includes('تواصل') ||
    q.includes('ايميل') ||
    q.includes('بريد') ||
    q.includes('ترخيص') ||
    q.includes('استيراد')
  ) {
    return {
      reply:
        '📍 فروع شركة Genawn واستلام الخط مجانًا:\n' +
        '• فرع الإسكندرية: 117 شارع الكورنيش، بالقرب من شارع ليلى عباس (من 10 ص إلى 4 م).\n' +
        '• فرع بني سويف: 79 شارع علي شاهين الرئيسي، بالقرب من شارع ممدوح عمر (من 10 ص إلى 3 م).\n' +
        '• رقم ترخيص الاستيراد: 8379/028800.\n' +
        '• الإجازة الأسبوعية للفروع: الجمعة والسبت.\n' +
        '• استلام خط العمل من الفرع مجاني تمامًا ويشترط الحضور الشخصي.\n' +
        '• البريد الرسمي: contact@genawn.fr',
    };
  }

  // 7. سياسة الاسترجاع والاستبدال والاسترداد والإلغاء
  if (
    q.includes('استرجاع') ||
    q.includes('استبدال') ||
    q.includes('استرداد') ||
    q.includes('مرتجع') ||
    q.includes('الغاء') ||
    q.includes('سياس') ||
    q.includes('تالف')
  ) {
    return {
      reply:
        '🛡️ سياسة الاسترجاع والاستبدال والإلغاء (Genawn):\n' +
        '• مدة الاسترجاع والاستبدال: خلال 14 يومًا من تاريخ الاستلام.\n' +
        '• الشروط: المنتج غير مستخدم وغير مفتوح وبكامل العبوة والملحقات مع رقم الطلب أو إثبات الشراء.\n' +
        '• استرداد الأموال: بعد فحص المرتجع يتم رد المبلغ عبر وسيلة الدفع الأصلية أو وسيلة متفق عليها.\n' +
        '• الإلغاء: متاح قبل تسليم الشحنة للمندوب (مصاريف الشحن غير قابلة للاسترداد بعد خروج المندوب).',
    };
  }

  // 8. حالة المندوب والطلب
  if (
    q.includes('حاله') ||
    q.includes('مندوب') ||
    q.includes('طلب') ||
    q.includes('متابعه') ||
    q.includes('توصيل') ||
    q.includes('شحن')
  ) {
    return {
      reply:
        '🚚 متابعة حالة المندوب والطلب:\n' +
        '• بعد رفع صورة التحويل، يظهر لك رقم الطلب ويكون بحالة «قيد المراجعة — برجاء الانتظار» ويتم الرد عليك خلال 48 ساعة.\n' +
        '• بعد التأكيد يتم تجهيز الشحنة وتسليمها للمندوب للتوصيل لجميع المحافظات.\n' +
        '• أرسل رقم الطلب هنا الآن (مثال: GNW-123456) أو رقم هاتفك لعرض حالته مباشرة، أو اضغط «متابعة طلب مندوب» في الصفحة الرئيسية.',
    };
  }

  // 9. عن موقع Genawn والمنتجات والانتشار العالمي
  if (
    q.includes('موقع') ||
    q.includes('عن') ||
    q.includes('genawn') ||
    q.includes('جيناون') ||
    q.includes('منتج') ||
    q.includes('عروض') ||
    q.includes('فرنس') ||
    q.includes('تصدير') ||
    q.includes('عالمي') ||
    q.includes('دول') ||
    q.includes('سعر') ||
    q.includes('شراء') ||
    q.includes('سله')
  ) {
    return {
      reply:
        '✨ كل شيء عن موقع ومنتجات Genawn:\n' +
        '• الهوية: علامة فرنسية متخصصة في العناية بالبشرة والشعر والجسم (أكثر من 300 منتج فرنسي أصلي).\n' +
        '• رقم ترخيص الاستيراد: 8379/028800.\n' +
        '• الانتشار العالمي: نصدر منتجاتنا إلى 10 دول (السعودية، الكويت، الإمارات، الأردن، العراق، المغرب، تونس، و3 دول أوروبية: ألمانيا، إيطاليا، إسبانيا) ونخدم أكثر من 1,083,789 عميل.\n' +
        '• خدمات الموقع: تسوق المنتجات والعروض، متابعة طلب المندوب، التقديم على وظيفة كول سنتر من المنزل، وسياسات الشحن والاسترجاع.\n' +
        '• الشحن: لجميع محافظات مصر مع إمكانية التتبع برقم الطلب.',
    };
  }

  return {
    reply:
      'أهلاً بك في الرد الآلي لواتساب Genawn 👋\n' +
      'اختر زرًا بالأسفل أو اكتب سؤالك عن:\n' +
      '• كل تفاصيل الوظيفة أو حالة/تأخير المندوب\n' +
      '• طرق الدفع والفروع والمنتجات وسياسة الاسترجاع\n' +
      '• أو لو عايز حد من خدمة العملاء يكلمك: ابعتلنا اسمك ورقمك والشكوى وهنكلمك خلال 48 ساعة.',
  };
};

const QUICK_TOPICS = [
  'عايز خدمة العملاء يكلمني',
  'كل تفاصيل الوظيفة',
  'حالة مندوب',
  'تأخير مندوب',
  'طرق الدفع والشحن',
  'فروع الشركة',
  'عن Genawn والمنتجات',
  'سياسة الاسترجاع والشحن',
];

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<SupportMsg[]>([
    {
      sender: 'bot',
      text: 'أهلاً بك في واتساب خدمة عملاء Genawn 👋\nهنا الرد الآلي لكل تفاصيل وظيفة الكول سنتر، حالة وتأخير المندوب، وكل شيء عن الموقع.\n\nولو عايز حد من خدمة العملاء يكلمك، اضغط «عايز خدمة العملاء يكلمني» أو ابعتلنا رقمك واسمك والشكوى وهنكلمك خلال 48 ساعة.',
      time: getNowTime(),
    },
  ]);
  const [input, setInput] = useState('');
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbComplaint, setCbComplaint] = useState('');
  const [cbError, setCbError] = useState<string | null>(null);
  const endRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, showCallbackForm]);

  if (!isOpen) return null;

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = getNowTime();
    const { reply, openCallbackForm } = getWhatsAppAutoReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed, time: now },
      { sender: 'bot', text: reply, time: now },
    ]);
    if (openCallbackForm) {
      setShowCallbackForm(true);
      setCbError(null);
    }
    setInput('');
  };

  const handleSubmitCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim() || !cbComplaint.trim()) {
      setCbError('يرجى كتابة الاسم ورقم الهاتف والشكوى قبل الإرسال.');
      return;
    }
    const now = getNowTime();
    const ticketCode = saveSupportCallback(cbName, cbPhone, cbComplaint);
    const userSummary = `الاسم: ${cbName.trim()}\nرقم الهاتف: ${cbPhone.trim()}\nالشكوى: ${cbComplaint.trim()}`;
    const botConfirm =
      `تم استلام بياناتك والشكوى بنجاح ✅\n` +
      `• رقم المتابعة: ${ticketCode}\n` +
      `• الاسم: ${cbName.trim()}\n` +
      `• رقم الهاتف: ${cbPhone.trim()}\n` +
      `سيتواصل معك أحد ممثلي خدمة عملاء Genawn هاتفيًا خلال 48 ساعة.`;

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: userSummary, time: now },
      { sender: 'bot', text: botConfirm, time: now },
    ]);
    setCbName('');
    setCbPhone('');
    setCbComplaint('');
    setCbError(null);
    setShowCallbackForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-[#EFEAE2] rounded-3xl overflow-hidden shadow-2xl border border-[#D9D2C8] flex flex-col h-[82vh] max-h-[640px]">
        {/* WhatsApp Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#075E54] text-white shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shadow-sm shrink-0">
              <WhatsAppIcon className="w-6 h-6 text-white" />
            </span>
            <div className="text-right">
              <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                واتساب Genawn
              </h3>
              <p className="text-[11px] text-[#D1FADF] font-medium">
                رد آلي فوري · خدمة العملاء
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/85 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="إغلاق المحادثة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* WhatsApp Chat Wallpaper Body */}
        <div
          className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-2.5 bg-[#ECE5DD]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(7,94,84,0.06) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          {messages.map((msg, idx) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={idx}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs sm:text-sm leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.1)] whitespace-pre-line ${
                    isUser
                      ? 'bg-[#DCF8C6] text-[#111B21] rounded-bl-sm'
                      : 'bg-white text-[#111B21] rounded-br-sm'
                  }`}
                >
                  <div>{msg.text}</div>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#667781] tabular-nums">
                    <span>{msg.time}</span>
                    {isUser && (
                      <span className="text-[#53BDEB] font-bold" aria-hidden="true">
                        ✓✓
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Quick Topic Buttons inside Chat */}
          <div className="pt-2 flex flex-wrap gap-1.5">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => sendMessage(topic)}
                className={`text-xs px-3 py-1.5 rounded-full font-bold shadow-xs transition-colors cursor-pointer ${
                  topic === 'عايز خدمة العملاء يكلمني'
                    ? 'bg-[#075E54] text-white border border-[#075E54] hover:bg-[#054A42]'
                    : 'bg-white border border-[#25D366]/50 text-[#075E54] hover:bg-[#E7FCEB]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          {/* Interactive Customer Service Callback & Complaint Card */}
          {showCallbackForm && (
            <form
              onSubmit={handleSubmitCallback}
              className="mt-2 rounded-2xl bg-white border border-[#25D366]/65 p-3.5 shadow-sm space-y-2.5 text-right"
            >
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#EFE8E2]">
                <span className="text-xs sm:text-sm font-extrabold text-[#075E54]">
                  طلب مكالمة من خدمة العملاء (خلال 48 ساعة)
                </span>
                <button
                  type="button"
                  onClick={() => setShowCallbackForm(false)}
                  className="text-xs font-bold text-[#667781] hover:text-[#2B1216] cursor-pointer"
                >
                  إغلاق
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={cbName}
                  onChange={(e) => setCbName(e.target.value)}
                  placeholder="اسمك بالكامل"
                  className="w-full rounded-xl border border-[#DDE2E6] bg-[#FAF9F7] px-3 py-2 text-xs sm:text-sm text-[#111B21] focus:outline-none focus:border-[#00A884]"
                />
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={cbPhone}
                  onChange={(e) => setCbPhone(e.target.value)}
                  placeholder="01012345678"
                  className="w-full text-right rounded-xl border border-[#DDE2E6] bg-[#FAF9F7] px-3 py-2 text-xs sm:text-sm text-[#111B21] tabular-nums focus:outline-none focus:border-[#00A884]"
                />
              </div>

              <textarea
                rows={2}
                required
                value={cbComplaint}
                onChange={(e) => setCbComplaint(e.target.value)}
                placeholder="اكتب الشكوى أو الموضوع اللي تحب نكلمك بخصوصه..."
                className="w-full rounded-xl border border-[#DDE2E6] bg-[#FAF9F7] px-3 py-2 text-xs sm:text-sm text-[#111B21] resize-none focus:outline-none focus:border-[#00A884]"
              />

              {cbError && (
                <p className="text-xs font-bold text-[#7A1C32]">{cbError}</p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                إرسال الشكوى وطلب المكالمة (خلال 48 ساعة)
              </button>
            </form>
          )}
          <div ref={endRef} />
        </div>

        {/* WhatsApp Bottom Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-2.5 sm:p-3 bg-[#F0F2F5] border-t border-[#E2DDD5] flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب عن حالة مندوب، تأخير، أو وظيفة..."
            className="flex-1 rounded-full border border-[#DDE2E6] bg-white px-4 py-2.5 text-xs sm:text-sm text-[#111B21] placeholder:text-[#667781] focus:outline-none focus:border-[#00A884]"
          />
          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-[#00A884] hover:bg-[#008F70] text-white flex items-center justify-center shrink-0 shadow-sm transition-colors cursor-pointer"
            aria-label="إرسال"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
