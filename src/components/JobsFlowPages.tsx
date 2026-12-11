import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Headphones,
  ImagePlus,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
  Upload,
  UserCheck,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import type { PlacedOrder } from './CartDrawer';

/* =========================================================
   1. SIM / Line Delivery Method Selection Page
      (صفحة طريقة بدء الشغل واستلام الخط)
   ========================================================= */
interface LineDeliveryMethodPageProps {
  selectedShift: string;
  onBackToDetails: () => void;
  onChooseCompanyPickup: () => void;
  onChooseCourier: (shippingSpeed: 'standard' | 'express') => void;
}

export const LineDeliveryMethodPage: React.FC<LineDeliveryMethodPageProps> = ({
  selectedShift,
  onBackToDetails,
  onChooseCompanyPickup,
  onChooseCourier,
}) => {
  const [shippingSpeed, setShippingSpeed] = useState<'express' | 'standard'>('express');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-6">
      <button
        type="button"
        onClick={onBackToDetails}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>العودة إلى تفاصيل الوظيفة</span>
      </button>

      {/* Hero / Page Intro Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#3A1219] via-[#2B0C11] to-[#22080C] text-white p-6 sm:p-8 shadow-[0_12px_32px_rgba(43,18,22,0.14)] space-y-3 text-right">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#E0BA74] text-xs font-bold">
          <Headphones className="w-3.5 h-3.5 shrink-0" />
          <span>الخطوة التالية للتقديم · {selectedShift}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white text-balance leading-snug">
          طريقة بدء الشغل واستلام الخط
        </h1>
        <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
          عندك طريقتين لاستلام خط العمل — اختار الطريقة المناسبة ليك براحتك.
        </p>
      </section>

      {/* Two Delivery Method Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {/* METHOD 1: Company HQ Pickup (Free) */}
        <article className="bg-white rounded-3xl border border-[#EFE8E2] p-6 shadow-[0_4px_20px_rgba(43,18,22,0.05)] flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF0F2] text-[#7A1C32] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold text-[#C69948]">الطريقة الأولى</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-extrabold text-[#2B1216]">
                استلام الخط من مقر الشركة
              </h2>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF9F2] border border-[#B7E4CA] text-[#0E7443] text-xs font-extrabold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>مجانًا تمامًا</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1 text-sm text-[#4F3B3F]">
              <div className="flex items-start gap-2.5 rounded-2xl bg-[#F8F5F1] p-3.5">
                <CheckCircle2 className="w-4 h-4 text-[#7A1C32] shrink-0 mt-0.5" />
                <span>استلام الخط من مقر الشركة مجانًا تمامًا بدون أي مصاريف.</span>
              </div>
              <div className="flex items-start gap-2.5 rounded-2xl bg-[#F8F5F1] p-3.5">
                <UserCheck className="w-4 h-4 text-[#7A1C32] shrink-0 mt-0.5" />
                <span>يشترط الحضور الشخصي لاستلام الخط بنفسك في مواعيد العمل.</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onChooseCompanyPickup}
            className="w-full py-3.5 px-6 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>قدّم الآن من مقر الشركة</span>
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </button>
        </article>

        {/* METHOD 2: Courier Delivery (Paid shipping) */}
        <article className="bg-white rounded-3xl border-2 border-[#E0BA74] p-6 shadow-[0_6px_24px_rgba(43,18,22,0.08)] flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold text-[#C69948]">الطريقة الثانية</span>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xl font-extrabold text-[#2B1216]">
                استلام الخط عن طريق مندوب شركة شحن
              </h2>
              <p className="text-xs sm:text-sm text-[#6E5A5E] font-medium">
                بتدفع أنت مصاريف الشحن مسبقًا لإتمام الطلب (لا يوجد دفع عند الاستلام).
              </p>
            </div>

            {/* Shipping Speed Options */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShippingSpeed('standard')}
                className={`w-full rounded-2xl border p-3.5 text-right transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  shippingSpeed === 'standard'
                    ? 'bg-[#FAF0F2] border-[#7A1C32]'
                    : 'bg-[#F8F5F1] border-[#EAE0D7] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="text-sm font-extrabold text-[#2B1216] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#7A1C32]" />
                    <span>توصيل عادي</span>
                  </div>
                  <div className="text-xs text-[#5C494C] tabular-nums">
                    مدة التوصيل خلال 4 أيام
                  </div>
                </div>
                <span className="text-xs font-bold text-[#7A1C32] shrink-0">
                  شحن عادي
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShippingSpeed('express')}
                className={`w-full rounded-2xl border p-3.5 text-right transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  shippingSpeed === 'express'
                    ? 'bg-[#FAF0F2] border-[#7A1C32]'
                    : 'bg-[#F8F5F1] border-[#EAE0D7] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="text-sm font-extrabold text-[#2B1216] flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-[#C69948]" />
                    <span>توصيل سريع</span>
                  </div>
                  <div className="text-xs text-[#5C494C] tabular-nums">
                    مدة التوصيل خلال 24 ساعة
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#7A1C32] tabular-nums shrink-0">
                  165 جنيه
                </span>
              </button>
            </div>
          </div>

          {/* Animated Eye-Catching Courier CTA Button */}
          <div className="relative w-full">
            <span
              aria-hidden="true"
              className="cta-halo pointer-events-none absolute inset-0 rounded-full border-2 border-[#E0BA74]"
            />
            <button
              type="button"
              onClick={() => onChooseCourier(shippingSpeed)}
              className="cta-breathe relative overflow-hidden w-full py-3.5 px-6 rounded-full bg-gradient-to-l from-[#EED08B] via-[#DFB96E] to-[#CFA252] hover:brightness-105 text-[#231013] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(224,186,116,0.4)] transition-all cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              />
              <span className="relative z-10">قدّم الآن على مندوب</span>
              <ArrowLeft className="cta-arrow-nudge relative z-10 w-4 h-4 shrink-0" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};

/* =========================================================
   2. Company HQ Pickup Page
      (صفحة الاستلام من مقر الشركة)
   ========================================================= */
interface CompanyPickupPageProps {
  selectedShift: string;
  onBack: () => void;
  onSwitchToCourier: () => void;
}

export const CompanyPickupPage: React.FC<CompanyPickupPageProps> = ({
  selectedShift,
  onBack,
  onSwitchToCourier,
}) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>العودة لاختيار طريقة الاستلام</span>
      </button>

      <section className="bg-white rounded-3xl border border-[#EFE8E2] overflow-hidden shadow-[0_8px_28px_rgba(43,18,22,0.06)]">
        <div className="bg-gradient-to-br from-[#3A1219] via-[#2B0C11] to-[#22080C] text-white p-6 sm:p-8 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#194E35]/80 border border-[#52D18F]/35 text-[#8CF0B8] text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>استلام مجاني تمامًا بدون أي رسوم</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            استلام الخط من مقر الشركة
          </h1>
          <p className="text-sm text-white/80">
            الشيفت المختار: <span className="text-[#E0BA74] font-bold">{selectedShift}</span>
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-5 text-right">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-[#2B1216]">عناوين فروع الشركة ومواعيد العمل</h2>
            <p className="text-xs sm:text-sm text-[#6E5A5E]">
              يمكنك التوجه إلى أقرب فرع لك خلال مواعيد العمل الرسمية لاستلام الخط مجانًا.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Alexandria Branch */}
            <div className="rounded-2xl bg-[#FAF7F2] border border-[#EFE8E2] p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                  فرع الإسكندرية
                </h3>
              </div>
              <p className="text-sm font-semibold text-[#2B1216] leading-relaxed">
                117 شارع الكورنيش، بالقرب من شارع ليلى عباس، الإسكندرية.
              </p>
              <div className="space-y-1 pt-1 border-t border-[#EAE0D7] text-xs sm:text-sm text-[#5C494C] tabular-nums">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C69948] shrink-0" />
                  <span>مواعيد العمل: من 10 صباحًا إلى 4 مساءً.</span>
                </div>
                <div className="font-semibold text-[#7A1C32]">
                  الإجازة: الجمعة والسبت.
                </div>
              </div>
            </div>

            {/* Beni Suef Branch */}
            <div className="rounded-2xl bg-[#FAF7F2] border border-[#EFE8E2] p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                  فرع بني سويف
                </h3>
              </div>
              <p className="text-sm font-semibold text-[#2B1216] leading-relaxed">
                79 شارع علي شاهين الرئيسي، بالقرب من شارع ممدوح عمر، بني سويف.
              </p>
              <div className="space-y-1 pt-1 border-t border-[#EAE0D7] text-xs sm:text-sm text-[#5C494C] tabular-nums">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C69948] shrink-0" />
                  <span>مواعيد العمل: من 10 صباحًا إلى 3 مساءً.</span>
                </div>
                <div className="font-semibold text-[#7A1C32]">
                  الإجازة: الجمعة والسبت.
                </div>
              </div>
            </div>
          </div>

          {/* Personal Attendance Condition */}
          <div className="rounded-2xl bg-[#F8F3EA] border border-[#E6D4AA] p-5 flex items-start gap-3.5">
            <UserCheck className="w-6 h-6 text-[#7A1C32] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="text-base font-extrabold text-[#2B1216]">
                شرط مهم للاستلام من مقر الشركة
              </h2>
              <p className="text-sm sm:text-base text-[#3B2629] leading-relaxed">
                يشترط أنك أنت اللي تستلم الخط بنفسك فقط{' '}
                <strong className="font-extrabold text-[#7A1C32]">(حضور شخصي)</strong>، ويمكنك الحضور في أي وقت خلال مواعيد العمل الموضحة أعلاه لاستلام الخط مجانًا والبدء فورًا.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-3.5 px-6 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              الرجوع لطرق الاستلام
            </button>
            <button
              type="button"
              onClick={onSwitchToCourier}
              className="flex-1 py-3.5 px-6 rounded-full border border-[#7A1C32] text-[#7A1C32] hover:bg-[#FAF0F2] font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              أو قدّم عبر مندوب شركة شحن
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* =========================================================
   3. Online Call Center Courier Application Page
      (صفحة تقديم على شغل كول سنتر أونلاين)
   ========================================================= */
export interface CourierApplicationDraft {
  name: string;
  phone: string;
  governorate: string;
  address: string;
  maritalStatus: string;
  workedBefore: 'نعم' | 'لا' | '';
  shippingSpeed: 'standard' | 'express';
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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>العودة لطرق استلام الخط</span>
      </button>

      <section className="bg-white rounded-3xl border border-[#EFE8E2] overflow-hidden shadow-[0_8px_28px_rgba(43,18,22,0.06)]">
        <div className="bg-gradient-to-br from-[#3A1219] via-[#2B0C11] to-[#22080C] text-white p-6 sm:p-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#E0BA74] text-xs font-bold">
            <Truck className="w-3.5 h-3.5 shrink-0" />
            <span>استلام الخط عبر مندوب شركة الشحن</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            تقديم على شغل كول سنتر أونلاين
          </h1>
          <p className="text-xs sm:text-sm text-white/80">
            أدخل بياناتك واختر طريقة التوصيل ثم انتقل إلى صفحة الدفع وتأكيد التحويل.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 text-right">
          {/* Shipping Speed Selector */}
          <div className="space-y-2">
            <label className="block text-sm font-extrabold text-[#2B1216]">
              اختر طريقة التوصيل
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => updateField('shippingSpeed', 'standard')}
                className={`rounded-2xl border p-3.5 text-right transition-all cursor-pointer ${
                  draft.shippingSpeed === 'standard'
                    ? 'bg-[#FAF0F2] border-[#7A1C32] shadow-sm'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="text-sm font-extrabold text-[#2B1216]">توصيل عادي</div>
                <div className="text-xs text-[#5C494C] mt-0.5 tabular-nums">
                  مدة التوصيل خلال 4 أيام
                </div>
              </button>

              <button
                type="button"
                onClick={() => updateField('shippingSpeed', 'express')}
                className={`rounded-2xl border p-3.5 text-right transition-all cursor-pointer ${
                  draft.shippingSpeed === 'express'
                    ? 'bg-[#FAF0F2] border-[#7A1C32] shadow-sm'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#2B1216]">توصيل سريع</span>
                  <span className="text-xs font-extrabold text-[#7A1C32] tabular-nums">
                    165 جنيه
                  </span>
                </div>
                <div className="text-xs text-[#5C494C] mt-0.5 tabular-nums">
                  مدة التوصيل خلال 24 ساعة
                </div>
              </button>
            </div>
          </div>

          {/* 1. الاسم */}
          <div>
            <label htmlFor="job-name" className="block text-sm font-bold text-[#2B1216] mb-1.5">
              الاسم
            </label>
            <input
              id="job-name"
              required
              type="text"
              value={draft.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="اكتب اسمك بالكامل"
              className="w-full rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 text-sm sm:text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32]"
            />
          </div>

          {/* 2. رقم للتواصل & 3. المحافظة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="job-phone" className="block text-sm font-bold text-[#2B1216] mb-1.5">
                رقم للتواصل
              </label>
              <div className="relative">
                <input
                  id="job-phone"
                  required
                  type="tel"
                  dir="ltr"
                  value={draft.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="01012345678"
                  className="w-full text-right rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 pl-10 text-sm sm:text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32] tabular-nums"
                />
                <Phone className="w-4 h-4 text-[#9E8B8E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label htmlFor="job-gov" className="block text-sm font-bold text-[#2B1216] mb-1.5">
                المحافظة
              </label>
              <select
                id="job-gov"
                required
                value={draft.governorate}
                onChange={(e) => updateField('governorate', e.target.value)}
                className="w-full rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 text-sm sm:text-base text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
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
            <label htmlFor="job-address" className="block text-sm font-bold text-[#2B1216] mb-1.5">
              العنوان اللي هتستلم فيه الخط
            </label>
            <textarea
              id="job-address"
              required
              rows={2}
              value={draft.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="المركز / الحي، اسم الشارع، رقم العمارة أو علامة مميزة"
              className="w-full rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 text-sm sm:text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32]"
            />
          </div>

          {/* 5. الحالة الاجتماعية */}
          <div className="space-y-2">
            <span className="block text-sm font-bold text-[#2B1216]">
              الحالة الاجتماعية
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MARITAL_STATUS_OPTIONS.map((status) => {
                const active = draft.maritalStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateField('maritalStatus', status)}
                    className={`py-3 px-4 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#7A1C32] border-[#7A1C32] text-white shadow-sm'
                        : 'bg-[#FAF7F2] border-[#E5DBD3] text-[#2B1216] hover:border-[#7A1C32]/50'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. اشتغلت قبل كدا ولا */}
          <div className="space-y-2">
            <span className="block text-sm font-bold text-[#2B1216]">
              اشتغلت قبل كدا ولا لأ؟
            </span>
            <div className="grid grid-cols-2 gap-3">
              {(['نعم', 'لا'] as const).map((choice) => {
                const active = draft.workedBefore === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => updateField('workedBefore', choice)}
                    className={`py-3 px-4 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#7A1C32] border-[#7A1C32] text-white shadow-sm'
                        : 'bg-[#FAF7F2] border-[#E5DBD3] text-[#2B1216] hover:border-[#7A1C32]/50'
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-2xl bg-[#FCEEF0] border border-[#F1C5CC] px-4 py-3 text-xs sm:text-sm font-bold text-[#7A1C32] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 7. زر تأكيد */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 px-8 rounded-full bg-gradient-to-l from-[#EED08B] via-[#DFB96E] to-[#CFA252] hover:brightness-105 text-[#231013] font-extrabold text-base sm:text-lg shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              تأكيد
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

/* =========================================================
   4. Payment & Transfer Confirmation Page
      (صفحة الدفع وتأكيد التحويل – Genawn)
   ========================================================= */
interface PaymentConfirmationPageProps {
  selectedShift: string;
  draft: CourierApplicationDraft;
  onChangeShippingSpeed: (speed: 'standard' | 'express') => void;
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
  const [copiedKey, setCopiedKey] = useState<PaymentMethodKey | null>(null);
  const [isChangingDelivery, setIsChangingDelivery] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCopy = async (numberText: string, key: PaymentMethodKey) => {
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
    if (!file.type.startsWith('image/')) {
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
      : 'توصيل عادي (خلال 4 أيام)';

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
    const trackingCode = `GNW-${Math.floor(1000 + Math.random() * 9000)}`;
    const shippingFee = draft.shippingSpeed === 'express' ? 165 : 0;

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
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-14">
        <div className="bg-white rounded-3xl border border-[#EFE8E2] p-6 sm:p-9 text-center shadow-[0_8px_28px_rgba(43,18,22,0.06)] space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#EDF9F2] text-[#0E7443] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B1216]">
              طلبك قيد المراجعة.
            </h1>
            <p className="text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              تم استلام بيانات التحويل وصورة الإيصال بنجاح، وسيقوم فريق Genawn بمراجعة عملية الدفع والتواصل معك بعد التأكد من التحويل.
            </p>
            <p className="text-sm font-extrabold text-[#7A1C32]">
              شكرًا لثقتك في Genawn.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#EFE8E2] p-4 sm:p-5 text-right space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-[#EAE0D7] pb-2">
              <span className="text-[#6E5A5E]">كود متابعة الطلب</span>
              <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums">
                {submittedCode}
              </span>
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
              className="flex-1 py-3.5 px-6 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Truck className="w-4 h-4 shrink-0" />
              <span>متابعة حالة الطلب</span>
            </button>
            <button
              type="button"
              onClick={onReturnHome}
              className="flex-1 py-3.5 px-6 rounded-full border border-[#E5DBD3] hover:bg-[#FAF7F2] text-[#2B1216] font-bold text-sm transition-colors cursor-pointer"
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-5 text-right">
      <button
        type="button"
        onClick={onBackToForm}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>العودة لتعديل البيانات</span>
      </button>

      {/* Header Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#3A1219] via-[#2B0C11] to-[#22080C] text-white p-6 sm:p-8 shadow-[0_12px_32px_rgba(43,18,22,0.14)] space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#E0BA74] text-xs font-bold">
          <Wallet className="w-3.5 h-3.5 shrink-0" />
          <span>الخطوة الأخيرة لتأكيد الطلب</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white text-balance">
          صفحة الدفع وتأكيد التحويل – Genawn
        </h1>
        <div className="rounded-2xl bg-white/10 border border-[#E0BA74]/50 px-4 py-3">
          <p className="text-base sm:text-xl font-extrabold text-[#F5D68E] leading-relaxed">
            أكمل خطوة تحويل مصاريف الشحن لإكمال الطلب
          </p>
        </div>
        <p className="text-sm sm:text-base text-white/85 leading-relaxed">
          اختر وسيلة الدفع المناسبة لك، ثم قم بتحويل مصاريف الشحن وإرسال صورة إيصال التحويل لتأكيد عملية الدفع.
        </p>
      </section>

      {/* Clear No-COD & Mandatory Transfer Notice */}
      <div
        role="note"
        className="rounded-2xl bg-[#FCEEF0] border border-[#E6B8BF] p-4 sm:p-5 flex items-start gap-3 shadow-sm"
      >
        <AlertCircle className="w-5 h-5 text-[#7A1C32] shrink-0 mt-0.5" />
        <div className="space-y-1 text-sm sm:text-base text-[#2B1216] leading-relaxed">
          <div className="font-extrabold text-[#7A1C32]">
            تنبيه هام: لا يوجد دفع عند الاستلام نهائيًا
          </div>
          <p className="font-semibold">
            برجاء تحويل مصاريف التوصيل لإتمام وإكمال الطلب. في حال عدم رفع صورة التحويل يُعتبر الطلب ملغيًا.
          </p>
        </div>
      </div>

      {/* Selected Delivery Method Display + Change Delivery Method Option */}
      <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF0F2] text-[#7A1C32] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#C69948]">طريقة التوصيل المختارة</div>
              <div className="text-sm sm:text-base font-extrabold text-[#2B1216] tabular-nums">
                {deliveryLabel}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsChangingDelivery((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#7A1C32] text-[#7A1C32] hover:bg-[#FAF0F2] text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{isChangingDelivery ? 'إغلاق التعديل' : 'تغيير طريقة التوصيل'}</span>
          </button>
        </div>

        {isChangingDelivery && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EFE8E2]">
            <button
              type="button"
              onClick={() => onChangeShippingSpeed('standard')}
              className={`rounded-2xl border p-3.5 text-right transition-all cursor-pointer ${
                draft.shippingSpeed === 'standard'
                  ? 'bg-[#FAF0F2] border-[#7A1C32]'
                  : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
              }`}
            >
              <div className="text-sm font-extrabold text-[#2B1216]">توصيل عادي</div>
              <div className="text-xs text-[#5C494C] mt-0.5 tabular-nums">
                مدة التوصيل خلال 4 أيام
              </div>
            </button>

            <button
              type="button"
              onClick={() => onChangeShippingSpeed('express')}
              className={`rounded-2xl border p-3.5 text-right transition-all cursor-pointer ${
                draft.shippingSpeed === 'express'
                  ? 'bg-[#FAF0F2] border-[#7A1C32]'
                  : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-[#2B1216]">توصيل سريع</span>
                <span className="text-xs font-extrabold text-[#7A1C32] tabular-nums">
                  165 جنيه
                </span>
              </div>
              <div className="text-xs text-[#5C494C] mt-0.5 tabular-nums">
                مدة التوصيل خلال 24 ساعة
              </div>
            </button>
          </div>
        )}

        <div className="rounded-2xl bg-[#F8F5F1] px-4 py-3 text-xs sm:text-sm text-[#5C494C] flex flex-wrap gap-x-4 gap-y-1">
          <span>
            المتقدم: <strong className="text-[#2B1216]">{draft.name}</strong>
          </span>
          <span>·</span>
          <span>
            المحافظة: <strong className="text-[#2B1216]">{draft.governorate}</strong>
          </span>
          <span>·</span>
          <span>
            الشيفت: <strong className="text-[#2B1216]">{selectedShift}</strong>
          </span>
        </div>
      </section>

      {/* Payment Methods: Orange Cash & InstaPay */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* أولًا: الدفع عبر Orange Cash */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setPaymentMethod('orange_cash')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setPaymentMethod('orange_cash');
          }}
          className={`rounded-3xl border p-5 sm:p-6 transition-all cursor-pointer space-y-4 ${
            paymentMethod === 'orange_cash'
              ? 'bg-white border-2 border-[#7A1C32] shadow-[0_6px_20px_rgba(122,28,50,0.1)]'
              : 'bg-white border-[#EFE8E2] hover:border-[#7A1C32]/40'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">أولًا</div>
              <h2 className="text-lg font-extrabold text-[#2B1216]">
                الدفع عبر Orange Cash
              </h2>
            </div>
            <span
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                paymentMethod === 'orange_cash'
                  ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                  : 'border-[#D5C9C0]'
              }`}
            >
              {paymentMethod === 'orange_cash' && <Check className="w-3.5 h-3.5" />}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#EFE8E2] p-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#6E5A5E]">رقم المحفظة:</span>
              <div className="flex items-center gap-2">
                <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums text-base">
                  01221237546
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy('01221237546', 'orange_cash');
                  }}
                  className="p-1.5 rounded-lg bg-white border border-[#E5DBD3] text-[#5C494C] hover:text-[#7A1C32] cursor-pointer"
                  aria-label="نسخ رقم Orange Cash"
                >
                  {copiedKey === 'orange_cash' ? (
                    <Check className="w-3.5 h-3.5 text-[#0E7443]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#6E5A5E]">اسم صاحب المحفظة:</span>
              <span className="font-extrabold text-[#2B1216]">هوايدة</span>
            </div>
          </div>
        </div>

        {/* ثانيًا: الدفع عبر InstaPay */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setPaymentMethod('instapay')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setPaymentMethod('instapay');
          }}
          className={`rounded-3xl border p-5 sm:p-6 transition-all cursor-pointer space-y-4 ${
            paymentMethod === 'instapay'
              ? 'bg-white border-2 border-[#7A1C32] shadow-[0_6px_20px_rgba(122,28,50,0.1)]'
              : 'bg-white border-[#EFE8E2] hover:border-[#7A1C32]/40'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">ثانيًا</div>
              <h2 className="text-lg font-extrabold text-[#2B1216]">
                الدفع عبر InstaPay
              </h2>
            </div>
            <span
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                paymentMethod === 'instapay'
                  ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                  : 'border-[#D5C9C0]'
              }`}
            >
              {paymentMethod === 'instapay' && <Check className="w-3.5 h-3.5" />}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#EFE8E2] p-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#6E5A5E]">رقم التحويل:</span>
              <div className="flex items-center gap-2">
                <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums text-base">
                  01120598763
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy('01120598763', 'instapay');
                  }}
                  className="p-1.5 rounded-lg bg-white border border-[#E5DBD3] text-[#5C494C] hover:text-[#7A1C32] cursor-pointer"
                  aria-label="نسخ رقم InstaPay"
                >
                  {copiedKey === 'instapay' ? (
                    <Check className="w-3.5 h-3.5 text-[#0E7443]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#6E5A5E]">اسم صاحب الحساب:</span>
              <span className="font-extrabold text-[#2B1216]">إيمان</span>
            </div>
          </div>
        </div>
      </div>

      {/* ثالثًا: تأكيد عملية الدفع */}
      <section className="bg-white rounded-3xl border border-[#EFE8E2] p-6 sm:p-8 shadow-[0_6px_22px_rgba(43,18,22,0.05)] space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-extrabold text-[#C69948]">ثالثًا</div>
          <h2 className="text-xl font-extrabold text-[#2B1216]">
            تأكيد عملية الدفع
          </h2>
          <p className="text-sm text-[#5C494C]">
            يرجى إدخال البيانات التالية بعد إتمام التحويل عبر{' '}
            <strong className="text-[#7A1C32]">{paymentMethodLabel}</strong>:
          </p>
        </div>

        <form onSubmit={handleConfirmTransfer} className="space-y-5">
          {/* 1. رقم الهاتف الذي تم التحويل منه */}
          <div>
            <label
              htmlFor="sender-phone"
              className="block text-sm font-bold text-[#2B1216] mb-1.5"
            >
              1. رقم الهاتف الذي تم التحويل منه
            </label>
            <div className="relative">
              <input
                id="sender-phone"
                required
                type="tel"
                dir="ltr"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                placeholder="01012345678"
                className="w-full text-right rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 pl-10 text-sm sm:text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32] tabular-nums"
              />
              <Phone className="w-4 h-4 text-[#9E8B8E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 2. رفع صورة إيصال التحويل */}
          <div className="space-y-2.5">
            <label
              htmlFor="receipt-upload"
              className="block text-sm font-bold text-[#2B1216]"
            >
              2. رفع صورة إيصال التحويل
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
              className={`rounded-3xl border-2 border-dashed transition-all ${
                isDragging
                  ? 'border-[#7A1C32] bg-[#FAF0F2] scale-[1.01]'
                  : receiptPreview
                  ? 'border-[#0E7443]/40 bg-[#F3FBF6]'
                  : 'border-[#C99E9A] hover:border-[#7A1C32] bg-[#FAF7F2] hover:bg-[#FAF0F2]/50'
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
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <img
                      src={receiptPreview}
                      alt="معاينة صورة إيصال التحويل"
                      className="w-28 h-28 object-cover rounded-2xl border-2 border-white shadow-md shrink-0"
                    />
                    <div className="space-y-1.5 text-center sm:text-right">
                      <div className="text-sm sm:text-base font-extrabold text-[#0E7443] flex items-center justify-center sm:justify-start gap-1.5">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span>تم رفع صورة الإيصال بنجاح</span>
                      </div>
                      <div className="text-xs text-[#5C494C] break-all max-w-xs">
                        {receiptFileName}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#7A1C32] hover:bg-[#5E1425] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Upload className="w-4 h-4 shrink-0" />
                      <span>تغيير الصورة</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearReceipt}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#E5DBD3] hover:border-[#7A1C32] text-[#5C494C] hover:text-[#7A1C32] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <X className="w-4 h-4 shrink-0" />
                      <span>حذف</span>
                    </button>
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="receipt-upload"
                  className="block p-6 sm:p-8 text-center cursor-pointer select-none space-y-3.5"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center mx-auto shadow-[0_6px_18px_rgba(122,28,50,0.22)]">
                    <ImagePlus className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
                      دوس هنا عشان ترفع الصورة
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C494C]">
                      اضغط في أي مكان داخل الخانة لاختيار صورة الإيصال من الهاتف
                    </p>
                  </div>
                  <div className="pt-1">
                    <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7A1C32] text-white font-extrabold text-sm shadow-sm">
                      <Upload className="w-4 h-4 shrink-0" />
                      <span>اختيار صورة من الهاتف</span>
                    </span>
                  </div>
                  <div className="text-[11px] text-[#6E5A5E]">
                    يدعم جميع أنواع الصور (PNG, JPG, JPEG, WEBP)
                  </div>
                </label>
              )}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-2xl bg-[#FCEEF0] border border-[#F1C5CC] px-4 py-3 text-xs sm:text-sm font-bold text-[#7A1C32] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 3. زر تأكيد التحويل */}
          <div className="pt-1 space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-[#7A1C32] text-center">
              لا يوجد دفع عند الاستلام نهائيًا · في حال عدم رفع صورة إيصال التحويل يُعتبر الطلب ملغيًا.
            </p>
            <button
              type="submit"
              className="w-full py-4 px-8 rounded-full bg-gradient-to-l from-[#EED08B] via-[#DFB96E] to-[#CFA252] hover:brightness-105 text-[#231013] font-extrabold text-base sm:text-lg shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              تأكيد التحويل
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

