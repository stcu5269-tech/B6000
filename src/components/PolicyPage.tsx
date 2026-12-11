import React, { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  CalendarClock,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  PackageCheck,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Truck,
  Wallet,
} from 'lucide-react';

interface PolicyPageProps {
  initialSection?: 'return' | 'shipping';
  onBackHome: () => void;
  onBrowseProducts: () => void;
}

const RETURN_CONDITIONS = [
  'يجب أن يكون المنتج غير مستخدم وغير مفتوح.',
  'يجب الاحتفاظ بالعبوة الأصلية وجميع الملحقات.',
  'يجب تقديم رقم الطلب أو إثبات الشراء.',
  'لا تُقبل المنتجات المفتوحة أو المستخدمة، مع مراعاة الحالات التي يقرر فيها القانون خلاف ذلك.',
  'في حالة وصول منتج تالف أو منتج غير مطابق للطلب، يجب التواصل مع خدمة العملاء لمعالجة المشكلة.',
];

const REQUEST_REQUIREMENTS = [
  'الاسم.',
  'رقم الطلب.',
  'سبب الاسترجاع.',
  'صور المنتج في حالة وجود تلف أو مشكلة.',
];

export const PolicyPage: React.FC<PolicyPageProps> = ({
  initialSection = 'return',
  onBackHome,
  onBrowseProducts,
}) => {
  useEffect(() => {
    if (initialSection === 'shipping') {
      const el = document.getElementById('shipping-policy');
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [initialSection]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6 text-right">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى الرئيسية</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSection('return-policy')}
            className="px-4 py-1.5 rounded-full bg-white border border-[#E5DBD3] hover:border-[#7A1C32] text-xs font-bold text-[#2B1216] transition-colors cursor-pointer whitespace-nowrap"
          >
            سياسة الاسترجاع والاستبدال
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('shipping-policy')}
            className="px-4 py-1.5 rounded-full bg-[#7A1C32] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            سياسة الشحن والتوصيل
          </button>
        </div>
      </div>

      {/* =========================================================
          PART 1: سياسة الاسترجاع والاستبدال واسترداد الأموال
         ========================================================= */}
      <div id="return-policy" className="scroll-mt-24 space-y-6">
        {/* Hero Header */}
        <section className="rounded-3xl bg-gradient-to-br from-[#3A1219] via-[#2B0C11] to-[#22080C] text-white p-6 sm:p-9 shadow-[0_12px_32px_rgba(43,18,22,0.14)] space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#E0BA74] text-xs font-bold">
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>حماية المستهلك · Genawn</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white text-balance leading-snug">
            سياسة الاسترجاع والاستبدال واسترداد الأموال – Genawn
          </h1>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
            تلتزم Genawn بحماية حقوق العملاء وتطبيق القوانين واللوائح المنظمة لحماية المستهلك في جمهورية مصر العربية.
          </p>
        </section>

        {/* 1. مدة الاسترجاع والاستبدال */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <CalendarClock className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
              مدة الاسترجاع والاستبدال
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
            تتيح Genawn للعملاء إمكانية طلب استرجاع أو استبدال المنتجات خلال{' '}
            <strong className="font-extrabold text-[#7A1C32] tabular-nums">14 يومًا</strong>{' '}
            من تاريخ استلام الطلب، بشرط أن يكون المنتج بحالته الأصلية وغير مستخدم وغير مفتوح وبكامل العبوة والتغليف.
          </p>
        </section>

        {/* 2. شروط الاسترجاع */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
              شروط الاسترجاع
            </h2>
          </div>

          <div className="space-y-2.5">
            {RETURN_CONDITIONS.map((condition, index) => (
              <div
                key={condition}
                className="flex items-start gap-3 rounded-2xl bg-[#F8F5F1] px-4 py-3.5"
              >
                <span className="w-6 h-6 rounded-full bg-[#7A1C32] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {index + 1}
                </span>
                <span className="text-sm sm:text-base text-[#2B1216] leading-relaxed">
                  {condition}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. سياسة استرداد الأموال */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
              سياسة استرداد الأموال
            </h2>
          </div>
          <div className="space-y-2 text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
            <p>
              بعد استلام المنتج المرتجع وفحصه والتأكد من استيفاء شروط الاسترجاع، يتم البدء في إجراءات استرداد المبلغ.
            </p>
            <p>
              يتم رد المبلغ من خلال وسيلة الدفع الأصلية قدر الإمكان، أو من خلال وسيلة أخرى يتم الاتفاق عليها مع العميل.
            </p>
            <p>يتم إخطار العميل بحالة طلب استرداد الأموال.</p>
          </div>
        </section>

        {/* 4. سياسة مصاريف الشحن & 5. سياسة إلغاء الطلب */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2B1216]">
                سياسة مصاريف الشحن
              </h2>
            </div>
            <div className="space-y-2.5 text-sm text-[#4F3B3F] leading-relaxed">
              <p>
                مصاريف الشحن والتوصيل الخاصة بالمندوب غير قابلة للاسترداد في حالة إلغاء الطلب بعد خروج الشحنة للتوصيل أو وصول المندوب إلى عنوان العميل، مع مراعاة الحالات التي يوجب فيها القانون رد المصاريف.
              </p>
              <p>
                في حالة وجود خطأ من Genawn أو وصول منتج تالف أو غير مطابق، تتحمل الشركة تكاليف معالجة المشكلة وفقًا للقانون.
              </p>
            </div>
          </section>

          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <Ban className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2B1216]">
                سياسة إلغاء الطلب
              </h2>
            </div>
            <div className="space-y-2.5 text-sm text-[#4F3B3F] leading-relaxed">
              <p>يمكن للعميل طلب إلغاء الطلب قبل تجهيزه أو تسليمه لشركة الشحن.</p>
              <p>بعد خروج الشحنة للتوصيل، قد يتعذر إيقاف عملية الشحن.</p>
              <p>
                في حالة رفض استلام الطلب، يتم التعامل مع مصاريف الشحن وفقًا للشروط القانونية المعمول بها.
              </p>
            </div>
          </section>
        </div>

        {/* 6. طريقة تقديم طلب الاسترجاع */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
              طريقة تقديم طلب الاسترجاع
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4F3B3F]">
            يتم التواصل مع خدمة عملاء Genawn عبر البريد الإلكتروني وإرسال:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {REQUEST_REQUIREMENTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-2xl bg-[#F8F5F1] px-4 py-3 text-sm font-semibold text-[#2B1216]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#7A1C32] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* =========================================================
          PART 2: سياسة الشحن والتوصيل – Genawn (أسفل الصفحة)
         ========================================================= */}
      <div id="shipping-policy" className="scroll-mt-24 pt-6 space-y-6 border-t border-[#E6DCD4]">
        <section className="rounded-3xl bg-gradient-to-br from-[#3A1219] via-[#2B0C11] to-[#22080C] text-white p-6 sm:p-9 shadow-[0_12px_32px_rgba(43,18,22,0.14)] space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#E0BA74] text-xs font-bold">
            <Truck className="w-3.5 h-3.5 shrink-0" />
            <span>الشحن والتوصيل · Genawn</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white text-balance leading-snug">
            سياسة الشحن والتوصيل – Genawn
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
            تحرص Genawn على توصيل جميع الطلبات للعملاء بأفضل طريقة ممكنة، مع توفير تجربة تسوق سهلة وآمنة.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. مناطق التوصيل */}
          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                1. مناطق التوصيل
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              نوفر خدمة الشحن والتوصيل إلى جميع محافظات جمهورية مصر العربية.
            </p>
          </section>

          {/* 2. مدة التوصيل */}
          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                2. مدة التوصيل
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              تختلف مدة التوصيل حسب المحافظة وموقع العميل وتوافر المنتجات، ويتم إبلاغ العميل بالمدة التقديرية عند تأكيد الطلب.
            </p>
          </section>

          {/* 3. مصاريف الشحن */}
          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                3. مصاريف الشحن
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              يتم تحديد مصاريف الشحن وفقًا للمحافظة ومكان التوصيل، ويتم توضيح التكلفة للعميل قبل تأكيد الطلب.
            </p>
          </section>

          {/* 4. متابعة الطلب */}
          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                4. متابعة الطلب
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              يمكن للعميل التواصل مع خدمة العملاء للاستفسار عن حالة الطلب وموعد وصوله.
            </p>
          </section>

          {/* 5. استلام الطلب */}
          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <PackageCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                5. استلام الطلب
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              يرجى التأكد من سلامة المنتجات والعبوات عند الاستلام، وفي حالة وجود تلف أو اختلاف في الطلب يرجى التواصل معنا فورًا.
            </p>
          </section>

          {/* 6. تأخير الشحن */}
          <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                6. تأخير الشحن
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              قد تحدث بعض التأخيرات نتيجة ظروف النقل أو الظروف الخارجة عن إرادتنا، وسيتم إبلاغ العميل عند توفر معلومات عن التأخير.
            </p>
          </section>
        </div>

        {/* 7. إلغاء الطلب ومصاريف الشحن */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Ban className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
              7. إلغاء الطلب ومصاريف الشحن
            </h3>
          </div>
          <div className="space-y-2 text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
            <p>يمكن إلغاء الطلب قبل تسليمه لشركة الشحن.</p>
            <p>
              في حالة خروج الطلب للتوصيل أو وصول المندوب إلى عنوان العميل، يتم التعامل مع مصاريف الشحن وفقًا لسياسة الإلغاء والاسترجاع والقوانين المعمول بها.
            </p>
          </div>
        </section>

        {/* 8. التواصل معنا */}
        <section className="rounded-3xl bg-[#F8F3EA] border border-[#E6D4AA] p-5 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-[#2B1216]">
                8. التواصل معنا
              </h3>
              <p className="text-sm text-[#4F3B3F]">
                للاستفسارات المتعلقة بالشحن والتوصيل أو طلبات الاسترجاع والاستبدال:
              </p>
            </div>

            <a
              href="mailto:contact@genikaen.com"
              dir="ltr"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-bold text-sm shadow-sm transition-colors shrink-0"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>contact@genikaen.com</span>
            </a>
          </div>

          <div className="pt-3 border-t border-[#E6D4AA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[#3B2629] font-medium leading-relaxed">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#0E7443] shrink-0 mt-0.5" />
              <span>
                تلتزم Genawn بحماية حقوق العملاء وتطبيق القوانين واللوائح المنظمة لحماية المستهلك في جمهورية مصر العربية.
              </span>
            </div>
            <span className="font-extrabold text-[#7A1C32] shrink-0">
              Genawn – نسعى دائمًا لتقديم تجربة تسوق مميزة.
            </span>
          </div>
        </section>
      </div>

      <div className="text-center pt-2">
        <button
          type="button"
          onClick={onBrowseProducts}
          className="px-8 py-3.5 rounded-full border-2 border-[#7A1C32] text-[#7A1C32] hover:bg-[#7A1C32] hover:text-white font-extrabold text-sm transition-colors cursor-pointer"
        >
          تصفحي المنتجات الفرنسية
        </button>
      </div>
    </div>
  );
};
