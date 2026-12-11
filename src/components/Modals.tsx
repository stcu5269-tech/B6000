import React, { useState, useEffect } from 'react';
import {
  X,
  ShoppingBag,
  Truck,
  CheckCircle2,
  Briefcase,
  MessageCircle,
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

const DEMO_ORDERS: PlacedOrder[] = [
  {
    code: 'GNW-2026-4812',
    customerName: 'نورهان محمود',
    phone: '01094521830',
    address: 'القاهرة - التجمع الخامس',
    total: 1730,
    itemsCount: 2,
    stageIndex: 2,
    createdAt: 'اليوم 11:30 صباحاً',
  },
  {
    code: 'GNW-2026-3095',
    customerName: 'مريم خالد',
    phone: '01122334455',
    address: 'الجيزة - المهندسين',
    total: 2400,
    itemsCount: 1,
    stageIndex: 3,
    createdAt: 'أمس 02:15 مساءً',
  },
];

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
  const [query, setQuery] = useState(initialCode || 'GNW-2026-4812');
  const [foundOrder, setFoundOrder] = useState<PlacedOrder | null>(null);
  const [notFound, setNotFound] = useState(false);

  const allOrders = [...orders, ...DEMO_ORDERS];

  useEffect(() => {
    if (isOpen) {
      const codeToSearch = initialCode || 'GNW-2026-4812';
      setQuery(codeToSearch);
      const match = [...orders, ...DEMO_ORDERS].find(
        (o) => o.code.toLowerCase() === codeToSearch.toLowerCase()
      );
      setFoundOrder(match || null);
      setNotFound(!match);
    }
  }, [isOpen, initialCode, orders]);

  if (!isOpen) return null;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toLowerCase();
    const match = allOrders.find(
      (o) => o.code.toLowerCase() === cleaned || o.phone === cleaned
    );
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
              placeholder="GNW-2026-4812"
              className="flex-1 text-right rounded-full border border-[#E0D4CB] bg-white px-4 py-2.5 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>بحث</span>
            </button>
          </form>

          <div className="flex flex-wrap gap-2 text-xs text-[#6E5A5E]">
            <span>أرقام تجريبية:</span>
            {allOrders.slice(0, 2).map((o) => (
              <button
                key={o.code}
                type="button"
                onClick={() => {
                  setQuery(o.code);
                  setFoundOrder(o);
                  setNotFound(false);
                }}
                className="text-[#7A1C32] font-semibold underline cursor-pointer"
                dir="ltr"
              >
                {o.code}
              </button>
            ))}
          </div>

          {notFound && (
            <div className="bg-white rounded-2xl p-4 border border-[#EFE8E2] text-center text-sm text-[#6E5A5E]">
              لم يتم العثور على طلب بهذا الرقم. يرجى التأكد من كود التتبع أو رقم الهاتف.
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
                    {formatArabicPrice(foundOrder.total)}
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

              <div className="space-y-3 pt-1">
                {TRACKING_STAGES.map((label, idx) => {
                  const active = idx <= foundOrder.stageIndex;
                  return (
                    <div key={label} className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          active
                            ? 'bg-[#7A1C32] text-white'
                            : 'bg-[#F2EAE4] text-[#9E8B8E]'
                        }`}
                      >
                        {active ? '✓' : idx + 1}
                      </div>
                      <span
                        className={`text-sm ${
                          active ? 'font-bold text-[#2B1216]' : 'text-[#8E7B7E]'
                        }`}
                      >
                        {label}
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
   4. Support Modal (دعم)
   ========================================================= */
interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SupportMsg {
  sender: 'bot' | 'user';
  text: string;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<SupportMsg[]>([
    {
      sender: 'bot',
      text: 'أهلاً بكِ في خدمة عملاء Genawn! كيف يمكننا مساعدتكِ اليوم؟',
    },
  ]);
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const quickReplies: Record<string, string> = {
    'مواعيد العمل': 'مواعيد العمل لدينا من 10 صباحاً حتى 4 مساءً، والجمعة والسبت إجازة أسبوعية.',
    'الشحن والتوصيل': 'يتم التوصيل لجميع المحافظات خلال 2-4 أيام عمل، والشحن مجاني للطلبات فوق ١٬٥٠٠ ج.م.',
    'أصلية المنتجات': 'جميع منتجات Genawn فرنسية المنشأ 100% ومصنعة وفق أعلى معايير المختبرات الفرنسية.',
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply =
      quickReplies[trimmed] ||
      'تم استلام استفساركِ! سيتواصل معكِ فريق الدعم على البريد contact@genawn.fr أو خلال ساعات العمل الرسمية.';
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'bot', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#EFE8E2] flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between px-5 py-4 bg-[#2B0C11] text-white">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#0B6EFD] flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white" />
            </span>
            <div>
              <h3 className="text-sm font-bold">دعم عملاء Genawn</h3>
              <p className="text-[11px] text-[#E0BA74]">contact@genawn.fr</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            aria-label="إغلاق الدعم"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#7A1C32] text-white rounded-bl-sm'
                    : 'bg-white text-[#2B1216] border border-[#EFE8E2] rounded-br-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap gap-1.5 pt-2">
            {Object.keys(quickReplies).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="text-xs px-3 py-1.5 rounded-full bg-white border border-[#E0D4CB] text-[#7A1C32] font-semibold hover:bg-[#FAF0F2] transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3 bg-white border-t border-[#EFE8E2] flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتبي رسالتكِ هنا..."
            className="flex-1 rounded-full border border-[#E0D4CB] bg-[#FAF7F2] px-4 py-2 text-sm text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
          />
          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-[#0B6EFD] hover:bg-[#095AD3] text-white flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="إرسال"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
