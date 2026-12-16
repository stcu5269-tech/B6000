import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Home,
  ImagePlus,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Upload,
  User,
  UserCheck,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import type { PlacedOrder } from './CartDrawer';

/* =========================================================
   1. SIM / Line Delivery Method Selection Page
      (الخطوة 1: طريقة بدء الشغل واستلام الخط)
   ========================================================= */
interface LineDeliveryMethodPageProps {
  selectedShift: string;
  onBackToDetails: () => void;
  onChooseCompanyPickup: () => void;
  onChooseCourier: (shippingSpeed: 'standard' | 'express' | '') => void;
}

export const LineDeliveryMethodPage: React.FC<LineDeliveryMethodPageProps> = ({
  onBackToDetails,
  onChooseCompanyPickup,
  onChooseCourier,
}) => {
  const [shippingSpeed, setShippingSpeed] = useState<'express' | 'standard' | ''>('');

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-190px)] flex flex-col items-center justify-center py-6 text-right">
      <header className="w-full text-center mb-6 space-y-2.5">
        <h1 className="text-lg sm:text-2xl font-extrabold text-[#2B1216] tracking-tight leading-snug text-balance">
          اختار طريقة استلام الخط الشركة المناسب ليك
        </h1>
        <div className="mx-auto w-20 h-[2px] rounded-full bg-gradient-to-l from-[#CFA252] via-[#7A1C32] to-[#CFA252]" />
      </header>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {/* خانة 1: استلام من فرع */}
        <article className="bg-white rounded-3xl border border-[#E6DCD4] p-5 sm:p-6 shadow-[0_8px_26px_rgba(43,18,22,0.05)] flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FAF0F2] border border-[#F0DCE2] text-[#7A1C32] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
                استلام من فرع
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0E7443] py-2 border-y border-[#F1EAE4]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>مجاني تمامًا — بدون أي مصاريف</span>
            </div>

            <ul className="space-y-2.5 text-sm text-[#3B2629]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7A1C32] shrink-0 mt-0.5" />
                <span>تستلم الخط بنفسك مجانًا من أقرب فرع للشركة.</span>
              </li>
              <li className="flex items-start gap-2">
                <UserCheck className="w-4 h-4 text-[#7A1C32] shrink-0 mt-0.5" />
                <span>الفروع المتاحة: الإسكندرية وبني سويف (حضور شخصي).</span>
              </li>
            </ul>

            <div className="rounded-xl bg-[#F3FBF7] border border-[#B7E4CA] px-3.5 py-2.5 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#0E7443] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-bold text-[#0C5230] leading-relaxed">
                ملاحظة: في طريقة الاستلام من الفرع بتيجي على طول بدون تسجيل على الموقع، بتروح على العنوان وتسأل على وظيفة كول سنتر بس كده، وهيتابعوا معاك الخطوات واستلام الخط من الفرع بالحضور بنفسك.
              </p>
            </div>
          </div>

          <div className="relative pt-1">
            <span
              aria-hidden="true"
              className="cta-halo pointer-events-none absolute inset-0 top-1 rounded-2xl border-2 border-[#E3B75E]"
            />
            <button
              type="button"
              onClick={onChooseCompanyPickup}
              className="cta-breathe relative overflow-hidden w-full min-h-[54px] py-3.5 px-6 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] hover:brightness-110 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base border border-[#E3B75E]/70 shadow-[0_14px_30px_rgba(122,28,50,0.34)] flex items-center justify-center gap-3 transition-all cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F7DF9C]/45 to-transparent"
              />
              <span className="relative z-10 tracking-wide">اختيار الاستلام من فرع</span>
              <span className="cta-arrow-nudge relative z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shadow-sm shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>
        </article>

        {/* خانة 2: استلام عن طريق مندوب */}
        <article className="bg-gradient-to-b from-white to-[#FDF9F2] rounded-3xl border border-[#DFB96E]/65 p-5 sm:p-6 shadow-[0_8px_26px_rgba(43,18,22,0.06)] flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7A1C32] to-[#561121] text-[#F5DFA8] flex items-center justify-center shrink-0 shadow-sm">
                <Truck className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
                استلام عن طريق مندوب
              </h2>
            </div>

            <div className="space-y-2.5 py-2.5 border-y border-[#F1EAE4]">
              <p className="text-xs sm:text-sm text-[#4F3B3F] leading-relaxed">
                المندوب يوصلك الخط لحد باب البيت في جميع المحافظات. اختار سرعة التوصيل براحتك (اختياري):
              </p>
              <div className="rounded-xl bg-[#FDF2F4] border border-[#7A1C32]/25 px-3.5 py-2.5 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#7A1C32] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-extrabold text-[#7A1C32] leading-relaxed">
                  ملاحظة هامة: أنت اللي بتدفع تمن توصيل المندوب دفع مسبق وليس عند الاستلام.
                </p>
              </div>
            </div>

            <div className="space-y-2" role="radiogroup" aria-label="اختر سرعة التوصيل">
              <button
                type="button"
                role="radio"
                aria-checked={shippingSpeed === 'standard'}
                onClick={() =>
                  setShippingSpeed((prev) => (prev === 'standard' ? '' : 'standard'))
                }
                className={`w-full min-h-[48px] rounded-2xl border px-3.5 py-2.5 text-right transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  shippingSpeed === 'standard'
                    ? 'bg-[#FAF0F2] border-[#7A1C32]'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      shippingSpeed === 'standard'
                        ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                        : 'border-[#C8B9B0] bg-white'
                    }`}
                  >
                    {shippingSpeed === 'standard' && <Check className="w-2.5 h-2.5" />}
                  </span>
                  <div className="text-xs sm:text-sm font-extrabold text-[#2B1216] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#7A1C32]" />
                    <span>توصيل عادي (خلال 4 أيام)</span>
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#7A1C32] tabular-nums shrink-0">
                  90 جنيه
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={shippingSpeed === 'express'}
                onClick={() =>
                  setShippingSpeed((prev) => (prev === 'express' ? '' : 'express'))
                }
                className={`w-full min-h-[48px] rounded-2xl border px-3.5 py-2.5 text-right transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  shippingSpeed === 'express'
                    ? 'bg-[#FAF0F2] border-[#7A1C32]'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      shippingSpeed === 'express'
                        ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                        : 'border-[#C8B9B0] bg-white'
                    }`}
                  >
                    {shippingSpeed === 'express' && <Check className="w-2.5 h-2.5" />}
                  </span>
                  <div className="text-xs sm:text-sm font-extrabold text-[#2B1216] flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-[#C69948]" />
                    <span>توصيل سريع (خلال 24 ساعة)</span>
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#7A1C32] tabular-nums shrink-0">
                  165 جنيه
                </span>
              </button>
            </div>

            <p className="text-[11px] sm:text-xs text-[#6E5A5E]">
              مصاريف الشحن تُدفع بالتحويل مسبقًا لإتمام الطلب (لا يوجد دفع عند الاستلام).
            </p>
          </div>

          <div className="relative pt-1">
            <span
              aria-hidden="true"
              className="cta-halo pointer-events-none absolute inset-0 top-1 rounded-2xl border-2 border-[#E3B75E]"
            />
            <button
              type="button"
              onClick={() => onChooseCourier(shippingSpeed)}
              className="cta-breathe relative overflow-hidden w-full min-h-[54px] py-3.5 px-6 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] hover:brightness-110 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base border border-[#E3B75E]/70 shadow-[0_14px_30px_rgba(122,28,50,0.34)] flex items-center justify-center gap-3 transition-all cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F7DF9C]/45 to-transparent"
              />
              <span className="relative z-10 tracking-wide">كمّل التقديم عبر المندوب</span>
              <span className="cta-arrow-nudge relative z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shadow-sm shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>
        </article>
      </div>

      <button
        type="button"
        onClick={onBackToDetails}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#8C797C] hover:text-[#7A1C32] transition-colors cursor-pointer py-1 px-2"
      >
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        <span>رجوع</span>
      </button>
    </div>
  );
};

/* =========================================================
   2. Company HQ Pickup Page (مسار أ: الاستلام من مقر الشركة)
   ========================================================= */
interface CompanyPickupPageProps {
  selectedShift: string;
  onBack: () => void;
  onSwitchToCourier: () => void;
}

export const CompanyPickupPage: React.FC<CompanyPickupPageProps> = ({
  onBack,
}) => {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-190px)] flex flex-col items-center justify-center py-8 text-right">
      <section className="w-full bg-white rounded-3xl border border-[#E6DCD4] p-5 sm:p-7 shadow-[0_12px_34px_rgba(43,18,22,0.06)] space-y-5">
        {/* Clean Header */}
        <header className="space-y-1.5 pb-4 border-b border-[#EFE7DF]">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#0E7443]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>استلام مجاني تمامًا بدون أي رسوم</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#2B1216] text-balance">
            عناوين فروع الشركة لاستلام الخط
          </h1>
          <p className="text-xs sm:text-sm text-[#5C494C] leading-relaxed">
            توجّه مباشرة لأقرب فرع ليك في المواعيد الرسمية لاستلام الخط والبدء فورًا:
          </p>
        </header>

        {/* Direct Walk-In Notice (No Website Registration Needed) */}
        <div className="rounded-2xl bg-[#EDF9F2] border border-[#B7E4CA] p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#0E7443] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-extrabold text-[#0C5230]">
              ملاحظة للاستلام من الفرع
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#0C5230] leading-relaxed">
              في طريقة الاستلام من الفرع بتيجي على طول بدون تسجيل على الموقع، بتروح على العنوان وتسأل على وظيفة كول سنتر بس كده، وهيتابعوا معاك الخطوات واستلام الخط من الفرع بالحضور بنفسك.
            </p>
          </div>
        </div>

        {/* Two Clean Branch Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Alexandria Branch */}
          <article className="bg-[#FCF9F6] rounded-2xl border border-[#EAE0D7] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7A1C32] to-[#561121] text-[#F5DFA8] flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                فرع الإسكندرية
              </h2>
            </div>

            <p className="text-xs sm:text-sm font-bold text-[#2B1216] leading-relaxed">
              117 شارع الكورنيش، بالقرب من شارع ليلى عباس، الإسكندرية.
            </p>

            <div className="space-y-1 pt-2.5 border-t border-[#ECE2D9] text-xs sm:text-sm text-[#5C494C] tabular-nums">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C69948] shrink-0" />
                <span>مواعيد العمل: من 10 صباحًا إلى 4 مساءً</span>
              </div>
              <div className="font-bold text-[#7A1C32]">الإجازة: الجمعة والسبت</div>
            </div>
          </article>

          {/* Beni Suef Branch */}
          <article className="bg-[#FCF9F6] rounded-2xl border border-[#EAE0D7] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7A1C32] to-[#561121] text-[#F5DFA8] flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                فرع بني سويف
              </h2>
            </div>

            <p className="text-xs sm:text-sm font-bold text-[#2B1216] leading-relaxed">
              79 شارع علي شاهين الرئيسي، بالقرب من شارع ممدوح عمر، بني سويف.
            </p>

            <div className="space-y-1 pt-2.5 border-t border-[#ECE2D9] text-xs sm:text-sm text-[#5C494C] tabular-nums">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C69948] shrink-0" />
                <span>مواعيد العمل: من 10 صباحًا إلى 3 مساءً</span>
              </div>
              <div className="font-bold text-[#7A1C32]">الإجازة: الجمعة والسبت</div>
            </div>
          </article>
        </div>

        {/* Personal Attendance Condition */}
        <div className="rounded-2xl bg-gradient-to-l from-[#FBF6EE] to-[#FAF3E6] border border-[#E6D4AA] p-4 flex items-start gap-3">
          <UserCheck className="w-5 h-5 text-[#7A1C32] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-extrabold text-[#2B1216]">
              شرط مهم للاستلام من مقر الشركة
            </h2>
            <p className="text-xs sm:text-sm text-[#3B2629] leading-relaxed">
              يشترط أنك أنت اللي تستلم الخط بنفسك فقط{' '}
              <strong className="font-extrabold text-[#7A1C32]">(حضور شخصي)</strong>، ويمكنك الحضور في أي وقت خلال مواعيد العمل الموضحة أعلاه لاستلام الخط مجانًا والبدء فورًا.
            </p>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={onBack}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#8C797C] hover:text-[#7A1C32] transition-colors cursor-pointer py-1 px-2"
      >
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        <span>رجوع</span>
      </button>
    </div>
  );
};

/* =========================================================
   3. Online Call Center Courier Application Page
      (الخطوة 2: كتابة بيانات التوصيل عبر المندوب)
   ========================================================= */
export interface CourierApplicationDraft {
  name: string;
  phone: string;
  governorate: string;
  address: string;
  maritalStatus: string;
  workedBefore: 'نعم' | 'لا' | '';
  shippingSpeed: 'standard' | 'express' | '';
}

interface CourierApplicationPageProps {
  draft: CourierApplicationDraft;
  onChangeDraft: (updated: CourierApplicationDraft) => void;
  onBack: () => void;
  onProceedToPayment: () => void;
}

const GOVERNORATES = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'القليوبية',
  'الدقهلية',
  'الشرقية',
  'الغربية',
  'المنوفية',
  'البحيرة',
  'كفر الشيخ',
  'دمياط',
  'بورسعيد',
  'الإسماعيلية',
  'السويس',
  'الفيوم',
  'بني سويف',
  'المنيا',
  'أسيوط',
  'سوهاج',
  'قنا',
  'الأقصر',
  'أسوان',
  'البحر الأحمر',
  'مطروح',
  'شمال سيناء',
  'جنوب سيناء',
  'الوادي الجديد',
];

const MARITAL_STATUS_OPTIONS = ['أعزب', 'متزوج', 'أرمل', 'منفصل'] as const;

export const CourierApplicationPage: React.FC<CourierApplicationPageProps> = ({
  draft,
  onChangeDraft,
  onBack,
  onProceedToPayment,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateField = <K extends keyof CourierApplicationDraft>(
    key: K,
    value: CourierApplicationDraft[K]
  ) => {
    onChangeDraft({ ...draft, [key]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !draft.name.trim() ||
      !draft.phone.trim() ||
      !draft.governorate ||
      !draft.address.trim() ||
      !draft.maritalStatus ||
      !draft.workedBefore
    ) {
      setErrorMsg('يرجى استكمال جميع البيانات المطلوبة قبل الانتقال لصفحة الدفع.');
      return;
    }

    setErrorMsg(null);
    onProceedToPayment();
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-190px)] flex flex-col items-center justify-center py-8 text-right">
      {/* Luxury Two-Tone Courier Card */}
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-[28px] overflow-hidden border border-[#DFB96E]/60 bg-gradient-to-b from-white to-[#FDFBF7] shadow-[0_20px_50px_rgba(74,17,31,0.10)]"
      >
        {/* Elegant Burgundy & Gold Header Strip */}
        <div className="bg-gradient-to-l from-[#7A1C32] via-[#661428] to-[#4A0D1B] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#F5DFA8]/30 text-[#F5DFA8] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                استلام عن طريق مندوب
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#F5DFA8] mt-0.5 leading-snug">
                دخل بياناتك علشان نعملك طلب توصيل الخط لحد البيت
              </p>
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-[#EED08B] shadow-[0_0_10px_rgba(238,208,139,0.8)] shrink-0" />
        </div>
        <div className="h-[2px] bg-gradient-to-l from-[#CFA252] via-[#F5DFA8] to-[#CFA252]" />

        <div className="p-5 sm:p-7 space-y-5">
          {/* 1. الاسم */}
          <div>
            <label
              htmlFor="job-name"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216] mb-1.5"
            >
              <User className="w-3.5 h-3.5 text-[#7A1C32]" />
              <span>الاسم بالكامل</span>
            </label>
            <input
              id="job-name"
              required
              type="text"
              value={draft.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="اكتب اسمك بالكامل"
              className="w-full min-h-[46px] rounded-xl border border-[#E5DBD3] bg-white px-4 py-2.5 text-sm sm:text-base text-[#2B1216] placeholder:text-[#A39194] shadow-[inset_0_1px_2px_rgba(43,18,22,0.03)] focus:outline-none focus:border-[#7A1C32] focus:ring-4 focus:ring-[#7A1C32]/10 transition-all"
            />
          </div>

          {/* 2. رقم للتواصل & 3. المحافظة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="job-phone"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216] mb-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#7A1C32]" />
                <span>رقم للتواصل</span>
              </label>
              <input
                id="job-phone"
                required
                type="tel"
                dir="ltr"
                value={draft.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="01012345678"
                className="w-full min-h-[46px] text-right rounded-xl border border-[#E5DBD3] bg-white px-4 py-2.5 text-sm sm:text-base text-[#2B1216] placeholder:text-[#A39194] shadow-[inset_0_1px_2px_rgba(43,18,22,0.03)] focus:outline-none focus:border-[#7A1C32] focus:ring-4 focus:ring-[#7A1C32]/10 transition-all tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="job-gov"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216] mb-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-[#7A1C32]" />
                <span>المحافظة</span>
              </label>
              <select
                id="job-gov"
                required
                value={draft.governorate}
                onChange={(e) => updateField('governorate', e.target.value)}
                className="w-full min-h-[46px] rounded-xl border border-[#E5DBD3] bg-white px-4 py-2.5 text-sm sm:text-base text-[#2B1216] shadow-[inset_0_1px_2px_rgba(43,18,22,0.03)] focus:outline-none focus:border-[#7A1C32] focus:ring-4 focus:ring-[#7A1C32]/10 transition-all"
              >
                <option value="">اختر المحافظة</option>
                {GOVERNORATES.map((gov) => (
                  <option key={gov} value={gov}>
                    {gov}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 4. العنوان اللي هتستلم فيه الخط */}
          <div>
            <label
              htmlFor="job-address"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216] mb-1.5"
            >
              <Home className="w-3.5 h-3.5 text-[#7A1C32]" />
              <span>العنوان اللي هتستلم فيه الخط</span>
            </label>
            <textarea
              id="job-address"
              required
              rows={2}
              value={draft.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="المركز / الحي، اسم الشارع، رقم العمارة أو علامة مميزة"
              className="w-full rounded-xl border border-[#E5DBD3] bg-white px-4 py-2.5 text-sm sm:text-base text-[#2B1216] placeholder:text-[#A39194] shadow-[inset_0_1px_2px_rgba(43,18,22,0.03)] focus:outline-none focus:border-[#7A1C32] focus:ring-4 focus:ring-[#7A1C32]/10 transition-all resize-none"
            />
          </div>

          {/* Divider */}
          <div className="h-px bg-[#EFE6DD]" />

          {/* 5. الحالة الاجتماعية */}
          <div className="space-y-2">
            <span className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216]">
              <UserCheck className="w-3.5 h-3.5 text-[#7A1C32]" />
              <span>الحالة الاجتماعية</span>
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MARITAL_STATUS_OPTIONS.map((status) => {
                const active = draft.maritalStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateField('maritalStatus', status)}
                    className={`min-h-[44px] py-2 px-3 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-br from-[#7A1C32] to-[#561121] border-[#7A1C32] text-white shadow-[0_6px_14px_rgba(122,28,50,0.22)]'
                        : 'bg-[#FAF6F1] border-[#E6DCD3] text-[#2B1216] hover:border-[#C69948] hover:bg-white'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 text-[#F5DFA8] shrink-0" />}
                    <span>{status}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. اشتغلت قبل كدا ولا لأ */}
          <div className="space-y-2">
            <span className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216]">
              <Briefcase className="w-3.5 h-3.5 text-[#7A1C32]" />
              <span>اشتغلت قبل كدا ولا لأ؟</span>
            </span>
            <div className="grid grid-cols-2 gap-3">
              {(['نعم', 'لا'] as const).map((choice) => {
                const active = draft.workedBefore === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => updateField('workedBefore', choice)}
                    className={`min-h-[44px] py-2 px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-br from-[#7A1C32] to-[#561121] border-[#7A1C32] text-white shadow-[0_6px_14px_rgba(122,28,50,0.22)]'
                        : 'bg-[#FAF6F1] border-[#E6DCD3] text-[#2B1216] hover:border-[#C69948] hover:bg-white'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 text-[#F5DFA8] shrink-0" />}
                    <span>{choice}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl bg-[#FCEEF0] border border-[#F1C5CC] px-4 py-3 text-xs sm:text-sm font-bold text-[#7A1C32] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 7. زر تأكيد بيانات التالي */}
          <div className="relative pt-2">
            <span
              aria-hidden="true"
              className="cta-halo pointer-events-none absolute inset-0 top-2 rounded-2xl border-2 border-[#E3B75E]"
            />
            <button
              type="submit"
              className="cta-breathe relative overflow-hidden w-full min-h-[54px] py-3.5 px-6 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] hover:brightness-110 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base border border-[#E3B75E]/70 shadow-[0_14px_30px_rgba(122,28,50,0.34)] flex items-center justify-center gap-3 transition-all cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F7DF9C]/45 to-transparent"
              />
              <span className="relative z-10 tracking-wide">تأكيد بيانات التالي</span>
              <span className="cta-arrow-nudge relative z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shadow-sm shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </form>

      <button
        type="button"
        onClick={onBack}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#8C797C] hover:text-[#7A1C32] transition-colors cursor-pointer py-1 px-2"
      >
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        <span>رجوع</span>
      </button>
    </div>
  );
};

/* =========================================================
   4. Payment & Transfer Confirmation Page
      (الخطوة 3: صفحة الدفع وتأكيد التحويل – Genawn)
   ========================================================= */
interface PaymentConfirmationPageProps {
  selectedShift: string;
  draft: CourierApplicationDraft;
  onChangeShippingSpeed: (speed: 'standard' | 'express' | '') => void;
  onBackToForm: () => void;
  onReturnHome: () => void;
  onOrderRegistered: (order: PlacedOrder) => void;
  onOpenTracker: (code: string) => void;
}

type PaymentMethodKey = 'orange_cash' | 'instapay';

export const PaymentConfirmationPage: React.FC<PaymentConfirmationPageProps> = ({
  selectedShift,
  draft,
  onChangeShippingSpeed,
  onBackToForm,
  onReturnHome,
  onOrderRegistered,
  onOpenTracker,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodKey>('orange_cash');
  const [senderPhone, setSenderPhone] = useState('');
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [receiptFileName, setReceiptFileName] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<PaymentMethodKey | 'code' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCopy = async (numberText: string, key: PaymentMethodKey | 'code') => {
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(numberText);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = numberText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2000);
    }
  };

  const processReceiptFile = (file: File | undefined) => {
    if (!file) return;
    const isImage =
      file.type.startsWith('image/') ||
      /\.(png|jpe?g|webp|gif|bmp|heic|heif)$/i.test(file.name);
    if (!isImage) {
      setErrorMsg('يرجى اختيار ملف صورة فقط (مثل JPG أو PNG).');
      return;
    }
    setReceiptFileName(file.name);
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReceiptPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReceiptChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processReceiptFile(file);
    e.target.value = '';
  };

  const handleClearReceipt = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setReceiptPreview(null);
    setReceiptFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const deliveryLabel =
    draft.shippingSpeed === 'express'
      ? 'توصيل سريع (خلال 24 ساعة) – مصاريف الشحن 165 جنيه'
      : draft.shippingSpeed === 'standard'
      ? 'توصيل عادي (خلال 4 أيام) – مصاريف الشحن 90 جنيه'
      : 'لم يتم تحديد سرعة التوصيل (اختياري)';

  const paymentMethodLabel =
    paymentMethod === 'orange_cash' ? 'Orange Cash' : 'InstaPay';

  const handleConfirmTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderPhone.trim()) {
      setErrorMsg('يرجى إدخال رقم الهاتف الذي تم التحويل منه.');
      return;
    }
    if (!receiptPreview) {
      setErrorMsg('يرجى رفع صورة إيصال التحويل من الهاتف لتأكيد العملية.');
      return;
    }

    setErrorMsg(null);
    const trackingCode = `GNW-${Math.floor(100000 + Math.random() * 900000)}`;
    const shippingFee =
      draft.shippingSpeed === 'express'
        ? 165
        : draft.shippingSpeed === 'standard'
        ? 90
        : 0;

    // Persist submission for admin dashboard review
    try {
      const existingRaw = localStorage.getItem('genawn_admin_transfers');
      const parsed = existingRaw ? JSON.parse(existingRaw) : [];
      const existing = Array.isArray(parsed) ? parsed : [];
      const record = {
        code: trackingCode,
        applicantName: draft.name,
        contactPhone: draft.phone,
        governorate: draft.governorate,
        address: draft.address,
        maritalStatus: draft.maritalStatus,
        workedBefore: draft.workedBefore,
        shift: selectedShift,
        shippingSpeed: draft.shippingSpeed,
        paymentMethod: paymentMethodLabel,
        senderPhone: senderPhone.trim(),
        receiptFileName,
        receiptPreview,
        status: 'قيد المراجعة',
        submittedAt: new Date().toISOString(),
      };
      localStorage.setItem(
        'genawn_admin_transfers',
        JSON.stringify([record, ...existing])
      );
    } catch {
      // ignore storage quota overflow for large images
    }

    onOrderRegistered({
      code: trackingCode,
      customerName: draft.name.trim(),
      phone: draft.phone.trim(),
      address: `${draft.governorate} - ${draft.address.trim()}`,
      total: shippingFee,
      itemsCount: 1,
      stageIndex: 0,
      createdAt: 'الآن (قيد مراجعة التحويل)',
    });

    setSubmittedCode(trackingCode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedCode) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-14 text-right">
        <div className="bg-white rounded-3xl border border-[#E6DCD4] p-6 sm:p-9 text-center shadow-[0_6px_24px_rgba(43,18,22,0.05)] space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#FBF5EA] border border-[#DFB96E] text-[#7A1C32] flex items-center justify-center mx-auto">
            <Clock className="w-8 h-8 text-[#C69948]" />
          </div>

          <div className="space-y-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
              طلبك قيد المراجعة برجاء الانتظار
            </h1>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              تم استلام صورة إيصال التحويل بنجاح. يتم تأكيد طلبك حاليًا وسيتم الرد عليك في خلال{' '}
              <strong className="font-extrabold text-[#7A1C32]">48 ساعة</strong>.
            </p>
            <p className="text-sm font-extrabold text-[#7A1C32]">
              شكرًا لثقتك في Genawn.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#EAE0D7] p-4 sm:p-5 text-right space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-[#EAE0D7] pb-2.5">
              <span className="text-[#6E5A5E] font-bold">رقم الطلب</span>
              <div className="flex items-center gap-2">
                <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums text-base sm:text-lg">
                  {submittedCode}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(submittedCode, 'code')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E5DBD3] text-xs font-bold text-[#5C494C] hover:text-[#7A1C32] cursor-pointer"
                >
                  {copiedKey === 'code' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0E7443]" />
                      <span className="text-[#0E7443]">تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6E5A5E]">الاسم</span>
              <span className="font-bold text-[#2B1216]">{draft.name}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#6E5A5E]">طريقة التوصيل</span>
              <span className="font-bold text-[#2B1216] text-left tabular-nums">
                {deliveryLabel}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6E5A5E]">وسيلة الدفع</span>
              <span className="font-bold text-[#7A1C32]">{paymentMethodLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6E5A5E]">رقم الهاتف المحول منه</span>
              <span dir="ltr" className="font-bold text-[#2B1216] tabular-nums">
                {senderPhone}
              </span>
            </div>
            {receiptPreview && (
              <div className="pt-2 border-t border-[#EAE0D7]">
                <div className="text-xs text-[#6E5A5E] mb-2">صورة إيصال التحويل المرسلة:</div>
                <img
                  src={receiptPreview}
                  alt="صورة إيصال التحويل"
                  className="w-28 h-28 object-cover rounded-xl border border-[#E5DBD3]"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenTracker(submittedCode)}
              className="flex-1 min-h-[48px] py-3.5 px-6 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Truck className="w-4 h-4 shrink-0" />
              <span>متابعة حالة الطلب</span>
            </button>
            <button
              type="button"
              onClick={onReturnHome}
              className="flex-1 min-h-[48px] py-3.5 px-6 rounded-full border border-[#E5DBD3] hover:bg-[#FAF7F2] text-[#2B1216] font-bold text-sm transition-colors cursor-pointer"
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  const paymentAccounts = [
    {
      key: 'orange_cash' as const,
      label: 'Orange Cash',
      numberLabel: 'رقم المحفظة',
      number: '01221237546',
      ownerLabel: 'اسم صاحب المحفظة',
      owner: 'هوايدة',
    },
    {
      key: 'instapay' as const,
      label: 'InstaPay',
      numberLabel: 'رقم التحويل',
      number: '01120598763',
      ownerLabel: 'اسم صاحب الحساب',
      owner: 'إيمان',
    },
  ];

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-190px)] flex flex-col items-center justify-center py-8 text-right">
      <div className="w-full rounded-[28px] overflow-hidden border border-[#DFB96E]/60 bg-gradient-to-b from-white to-[#FDFBF7] shadow-[0_20px_50px_rgba(74,17,31,0.10)]">
        {/* Luxury Burgundy & Gold Banner */}
        <div className="bg-gradient-to-l from-[#7A1C32] via-[#661428] to-[#4A0D1B] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#F5DFA8]/30 text-[#F5DFA8] flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5" />
            </div>
            <p className="text-sm sm:text-base font-extrabold text-[#F5DFA8] leading-snug">
              أكمل خطوة الاخيرة تحويل مصاريف الشحن لإكمال الطلب التوصيل
            </p>
          </div>
          <span className="shrink-0 px-3 py-1 rounded-lg bg-white/10 border border-[#F5DFA8]/25 text-xs font-extrabold text-white tabular-nums">
            {draft.shippingSpeed === 'express'
              ? '165 جنيه'
              : draft.shippingSpeed === 'standard'
              ? '90 جنيه'
              : 'اختياري'}
          </span>
        </div>
        <div className="h-[2px] bg-gradient-to-l from-[#CFA252] via-[#F5DFA8] to-[#CFA252]" />

        <form
          onSubmit={handleConfirmTransfer}
          dir="rtl"
          className="p-5 sm:p-7 space-y-5 text-right"
        >
          {/* Concise No-COD Notice */}
          <div
            role="note"
            className="rounded-xl bg-[#FCEEF0] border border-[#EBC0C7] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#7A1C32] leading-relaxed text-right"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="text-right">
              لا يوجد دفع عند الاستلام نهائيًا — التحويل مسبقًا لإتمام الطلب. وفي حال عدم رفع صورة تحويل مصاريف الشحن سيتم رفض طلبك تلقائيًا.
            </span>
          </div>

          {/* Optional Delivery Speed Selector (90 EGP first, 165 EGP second) */}
          <div className="space-y-2 text-right" role="radiogroup" aria-label="اختار سرعة التوصيل">
            <div className="text-xs sm:text-sm font-extrabold text-[#2B1216] text-right">
              اختار سرعة التوصيل براحتك (اختياري):
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                role="radio"
                aria-checked={draft.shippingSpeed === 'standard'}
                onClick={() =>
                  onChangeShippingSpeed(
                    draft.shippingSpeed === 'standard' ? '' : 'standard'
                  )
                }
                className={`rounded-xl border px-3.5 py-3 text-right transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                  draft.shippingSpeed === 'standard'
                    ? 'bg-[#FAF0F2] border-[#7A1C32] shadow-sm'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#C69948]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      draft.shippingSpeed === 'standard'
                        ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                        : 'border-[#B9A79E] bg-white'
                    }`}
                  >
                    {draft.shippingSpeed === 'standard' && <Check className="w-3 h-3" />}
                  </span>
                  <div className="text-right">
                    <div className="text-xs sm:text-sm font-extrabold text-[#2B1216] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#7A1C32]" />
                      <span>توصيل عادي</span>
                    </div>
                    <div className="text-[11px] text-[#5C494C] tabular-nums">خلال 4 أيام</div>
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#7A1C32] tabular-nums shrink-0">
                  90 جنيه
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={draft.shippingSpeed === 'express'}
                onClick={() =>
                  onChangeShippingSpeed(
                    draft.shippingSpeed === 'express' ? '' : 'express'
                  )
                }
                className={`rounded-xl border px-3.5 py-3 text-right transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                  draft.shippingSpeed === 'express'
                    ? 'bg-[#FAF0F2] border-[#7A1C32] shadow-sm'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#C69948]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      draft.shippingSpeed === 'express'
                        ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                        : 'border-[#B9A79E] bg-white'
                    }`}
                  >
                    {draft.shippingSpeed === 'express' && <Check className="w-3 h-3" />}
                  </span>
                  <div className="text-right">
                    <div className="text-xs sm:text-sm font-extrabold text-[#2B1216] flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-[#C69948]" />
                      <span>توصيل سريع</span>
                    </div>
                    <div className="text-[11px] text-[#5C494C] tabular-nums">خلال 24 ساعة</div>
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#7A1C32] tabular-nums shrink-0">
                  165 جنيه
                </span>
              </button>
            </div>
          </div>

          {/* Transfer Instructions & Numbers Notice above أرقام التحويل المتاحة */}
          <div className="rounded-2xl bg-[#FAF7F2] border border-[#E5DBD3] p-4 space-y-2.5 text-right">
            <p className="text-xs sm:text-sm font-bold text-[#2B1216] leading-relaxed">
              اختار نوع التوصيل براحتك سواء ٩٠ جنيه أو ١٦٥ جنيه، وحوّل مصاريف الشحن من أي محفظة كاش على الأرقام دي، وارفع صورة التحويل ودوس على زر تأكيد التحويل علشان نكملك طلب التوصيل.
            </p>
            <div className="rounded-xl bg-[#FDF2F4] border border-[#7A1C32]/20 px-3 py-2 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#7A1C32] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-extrabold text-[#7A1C32] leading-relaxed">
                ملاحظة هامة: أرقام التحويل لاستقبال مصاريف الشحن بس وليست أرقام اتصال أو خدمة عملاء.
              </p>
            </div>
          </div>

          {/* 1. Stacked Transfer Numbers (Orange Cash & InstaPay always visible under each other) */}
          <div className="space-y-3">
            <div className="text-xs sm:text-sm font-extrabold text-[#2B1216]">
              أرقام التحويل المتاحة:
            </div>

            {paymentAccounts.map((acc) => {
              const isSelected = paymentMethod === acc.key;
              return (
                <div
                  key={acc.key}
                  onClick={() => setPaymentMethod(acc.key)}
                  className={`rounded-2xl border p-4 space-y-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FCF9F4] border-[#7A1C32] shadow-sm'
                      : 'bg-[#FCF9F4] border-[#DFB96E]/60 hover:border-[#C69948]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EFE6DD]">
                    <span className="text-sm sm:text-base font-extrabold text-[#7A1C32]">
                      {acc.label}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${
                        isSelected
                          ? 'bg-[#7A1C32] text-white'
                          : 'bg-[#EFE8E1] text-[#5C494C]'
                      }`}
                    >
                      {isSelected ? 'وسيلة التحويل المختارة' : 'اضغط للاختيار'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-[#6E5A5E] font-semibold">
                      {acc.numberLabel}:
                    </span>
                    <span dir="ltr" className="text-lg font-extrabold text-[#7A1C32] tabular-nums">
                      {acc.number}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-[#6E5A5E] font-semibold">
                      {acc.ownerLabel}:
                    </span>
                    <span className="font-extrabold text-[#2B1216]">{acc.owner}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPaymentMethod(acc.key);
                      handleCopy(acc.number, acc.key);
                    }}
                    className="w-full min-h-[42px] rounded-xl bg-white hover:bg-[#FAF0F2] border border-[#E0D4CA] text-xs sm:text-sm font-extrabold text-[#2B1216] flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                  >
                    {copiedKey === acc.key ? (
                      <>
                        <Check className="w-4 h-4 text-[#0E7443]" />
                        <span className="text-[#0E7443]">تم نسخ رقم {acc.label} بنجاح</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#7A1C32]" />
                        <span>نسخ رقم {acc.label}</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="h-px bg-[#EFE6DD]" />

          {/* 2. Sender Phone */}
          <div>
            <label
              htmlFor="sender-phone"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216] mb-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#7A1C32]" />
              <span>رقم الهاتف المحول منه</span>
            </label>
            <input
              id="sender-phone"
              required
              type="tel"
              dir="ltr"
              value={senderPhone}
              onChange={(e) => setSenderPhone(e.target.value)}
              placeholder="01012345678"
              className="w-full min-h-[46px] text-right rounded-xl border border-[#E5DBD3] bg-white px-4 py-2.5 text-sm sm:text-base text-[#2B1216] placeholder:text-[#A39194] shadow-[inset_0_1px_2px_rgba(43,18,22,0.03)] focus:outline-none focus:border-[#7A1C32] focus:ring-4 focus:ring-[#7A1C32]/10 transition-all tabular-nums"
            />
          </div>

          {/* 3. Receipt Upload */}
          <div className="space-y-1.5">
            <label
              htmlFor="receipt-upload"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2B1216]"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#7A1C32]" />
              <span>صورة إيصال التحويل</span>
            </label>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                processReceiptFile(e.dataTransfer.files?.[0]);
              }}
              className={`rounded-2xl border-2 border-dashed transition-all ${
                isDragging
                  ? 'border-[#7A1C32] bg-[#FAF0F2] scale-[1.01]'
                  : receiptPreview
                  ? 'border-[#0E7443]/45 bg-[#F3FBF6]'
                  : 'border-[#D5B5AF] hover:border-[#7A1C32] bg-[#FAF7F2] hover:bg-[#FAF0F2]/50'
              }`}
            >
              <input
                ref={fileInputRef}
                id="receipt-upload"
                type="file"
                accept="image/*"
                onChange={handleReceiptChange}
                className="sr-only"
              />

              {receiptPreview ? (
                <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={receiptPreview}
                      alt="معاينة صورة إيصال التحويل"
                      className="w-16 h-16 object-cover rounded-xl border-2 border-white shadow-sm shrink-0"
                    />
                    <div className="space-y-0.5 text-right">
                      <div className="text-xs sm:text-sm font-extrabold text-[#0E7443] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>تم رفع الإيصال بنجاح</span>
                      </div>
                      <div className="text-[11px] text-[#5C494C] truncate max-w-[180px]">
                        {receiptFileName}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7A1C32] hover:bg-[#5E1425] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>تغيير</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearReceipt}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-[#E5DBD3] hover:border-[#7A1C32] text-[#5C494C] hover:text-[#7A1C32] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>حذف</span>
                    </button>
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="receipt-upload"
                  className="block p-5 text-center cursor-pointer select-none space-y-2.5"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7A1C32] to-[#561121] text-[#F5DFA8] flex items-center justify-center mx-auto shadow-sm">
                    <ImagePlus className="w-6 h-6" />
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                    دوس هنا عشان ترفع صورة الإيصال
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7A1C32] text-white font-bold text-xs shadow-xs">
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span>اختيار صورة من الهاتف</span>
                  </div>
                </label>
              )}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl bg-[#FCEEF0] border border-[#F1C5CC] px-4 py-3 text-xs sm:text-sm font-bold text-[#7A1C32] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Animated Submit Button */}
          <div className="relative pt-1">
            <span
              aria-hidden="true"
              className="cta-halo pointer-events-none absolute inset-0 top-1 rounded-2xl border-2 border-[#E3B75E]"
            />
            <button
              type="submit"
              className="cta-breathe relative overflow-hidden w-full min-h-[54px] py-3.5 px-6 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] hover:brightness-110 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base border border-[#E3B75E]/70 shadow-[0_14px_30px_rgba(122,28,50,0.34)] flex items-center justify-center gap-3 transition-all cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F7DF9C]/45 to-transparent"
              />
              <span className="relative z-10 tracking-wide">تأكيد التحويل</span>
              <span className="cta-arrow-nudge relative z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shadow-sm shrink-0">
                <Check className="w-4 h-4" />
              </span>
            </button>
          </div>

          <p className="rounded-xl bg-[#FDF2F4] border border-[#7A1C32]/20 px-3.5 py-2.5 text-center text-xs sm:text-sm font-extrabold text-[#7A1C32] leading-relaxed flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>في حال عدم رفع صورة تحويل مصاريف الشحن سيتم رفض طلبك تلقائيًا</span>
          </p>
        </form>
      </div>

      <button
        type="button"
        onClick={onBackToForm}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#8C797C] hover:text-[#7A1C32] transition-colors cursor-pointer py-1 px-2"
      >
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        <span>رجوع</span>
      </button>
    </div>
  );
};
