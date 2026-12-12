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
   Shared Simple Step Progress Bar (للمسار بعد زر التالي)
   ========================================================= */
interface StepProgressProps {
  currentStep: 1 | 2 | 3;
}

const JobFlowSteps: React.FC<StepProgressProps> = ({ currentStep }) => {
  const steps = [
    { num: 1, label: 'طريقة الاستلام' },
    { num: 2, label: 'بياناتك' },
    { num: 3, label: 'الدفع والتأكيد' },
  ] as const;

  return (
    <nav aria-label="خطوات التقديم" className="w-full py-1">
      <ol className="flex items-center justify-between gap-2">
        {steps.map((step, index) => {
          const isDone = currentStep > step.num;
          const isActive = currentStep === step.num;
          return (
            <React.Fragment key={step.num}>
              <li className="flex items-center gap-2 shrink-0">
                <span
                  className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center tabular-nums transition-colors ${
                    isDone
                      ? 'bg-[#0E7443] text-white'
                      : isActive
                      ? 'bg-[#7A1C32] text-white shadow-sm'
                      : 'bg-[#EDE5DE] text-[#7D6B6F]'
                  }`}
                >
                  {isDone ? <Check className="w-4 h-4" /> : step.num}
                </span>
                <span
                  className={`text-xs sm:text-sm font-bold whitespace-nowrap ${
                    isActive
                      ? 'text-[#2B1216]'
                      : isDone
                      ? 'text-[#0E7443]'
                      : 'text-[#8C797C]'
                  }`}
                >
                  {step.label}
                </span>
              </li>
              {index < steps.length - 1 && (
                <li
                  aria-hidden="true"
                  className={`flex-1 h-0.5 rounded-full min-w-[16px] ${
                    currentStep > step.num ? 'bg-[#0E7443]/50' : 'bg-[#E5DBD3]'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

/* =========================================================
   1. SIM / Line Delivery Method Selection Page
      (الخطوة 1: طريقة بدء الشغل واستلام الخط)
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-6 text-right">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDetails}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer py-1"
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>العودة لتفاصيل الوظيفة</span>
        </button>

        <span className="text-xs font-semibold text-[#6E5A5E]">
          الشيفت المختار: <strong className="text-[#2B1216]">{selectedShift}</strong>
        </span>
      </div>

      <JobFlowSteps currentStep={1} />

      {/* Clean Header */}
      <header className="space-y-1.5 pb-4 border-b border-[#EAE0D7]">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B1216] text-balance leading-snug">
          اختار طريقة استلام الخط وبدء الشغل
        </h1>
        <p className="text-sm sm:text-base text-[#5C494C] leading-relaxed">
          عندك طريقتين سهلين لاستلام خط العمل — اضغط على الطريقة المناسبة ليك عشان تكمل التقديم:
        </p>
      </header>

      {/* Two Clear Choice Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {/* METHOD 1: Company HQ Pickup (Free) */}
        <article className="bg-white rounded-3xl border border-[#E6DCD4] p-6 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF0F2] text-[#7A1C32] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#9C7631]">الاختيار الأول</div>
                <h2 className="text-xl font-extrabold text-[#2B1216]">
                  استلام من مقر الشركة
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm font-extrabold text-[#0E7443] py-2.5 border-y border-[#F1EAE4]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>مجاني تمامًا — بدون أي مصاريف</span>
            </div>

            <ul className="space-y-3 text-sm sm:text-[15px] text-[#3B2629]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7A1C32] shrink-0 mt-1" />
                <span>تستلم الخط بنفسك مجانًا من أقرب فرع للشركة.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <UserCheck className="w-4 h-4 text-[#7A1C32] shrink-0 mt-1" />
                <span>الفروع المتاحة: الإسكندرية وبني سويف (حضور شخصي).</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onChooseCompanyPickup}
            className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[#7A1C32] hover:bg-[#621527] active:scale-[0.99] text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <span>اختيار الاستلام من المقر</span>
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </button>
        </article>

        {/* METHOD 2: Courier Delivery */}
        <article className="bg-white rounded-3xl border-2 border-[#7A1C32]/25 p-6 sm:p-7 shadow-[0_6px_22px_rgba(43,18,22,0.06)] flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#9C7631]">الاختيار الثاني</div>
                <h2 className="text-xl font-extrabold text-[#2B1216]">
                  توصيل الخط بمندوب لبيتك
                </h2>
              </div>
            </div>

            <p className="text-sm text-[#4F3B3F] leading-relaxed py-2.5 border-y border-[#F1EAE4]">
              المندوب يوصلك الخط لحد باب البيت في جميع المحافظات. اختر سرعة التوصيل:
            </p>

            <div className="space-y-2.5" role="radiogroup" aria-label="اختر سرعة التوصيل">
              <button
                type="button"
                role="radio"
                aria-checked={shippingSpeed === 'express'}
                onClick={() => setShippingSpeed('express')}
                className={`w-full min-h-[54px] rounded-2xl border px-4 py-3 text-right transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  shippingSpeed === 'express'
                    ? 'bg-[#FAF0F2] border-[#7A1C32]'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      shippingSpeed === 'express'
                        ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                        : 'border-[#C8B9B0] bg-white'
                    }`}
                  >
                    {shippingSpeed === 'express' && <Check className="w-3 h-3" />}
                  </span>
                  <div className="text-sm font-extrabold text-[#2B1216] flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-[#C69948]" />
                    <span>توصيل سريع (خلال 24 ساعة)</span>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#7A1C32] tabular-nums shrink-0">
                  165 جنيه
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={shippingSpeed === 'standard'}
                onClick={() => setShippingSpeed('standard')}
                className={`w-full min-h-[54px] rounded-2xl border px-4 py-3 text-right transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  shippingSpeed === 'standard'
                    ? 'bg-[#FAF0F2] border-[#7A1C32]'
                    : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      shippingSpeed === 'standard'
                        ? 'border-[#7A1C32] bg-[#7A1C32] text-white'
                        : 'border-[#C8B9B0] bg-white'
                    }`}
                  >
                    {shippingSpeed === 'standard' && <Check className="w-3 h-3" />}
                  </span>
                  <div className="text-sm font-extrabold text-[#2B1216] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#7A1C32]" />
                    <span>توصيل عادي (خلال 4 أيام)</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#6E5A5E] shrink-0">
                  شحن عادي
                </span>
              </button>
            </div>

            <p className="text-xs text-[#6E5A5E]">
              مصاريف الشحن تُدفع بالتحويل مسبقًا لإتمام الطلب (لا يوجد دفع عند الاستلام).
            </p>
          </div>

          <button
            type="button"
            onClick={() => onChooseCourier(shippingSpeed)}
            className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-gradient-to-l from-[#EED08B] via-[#DFB96E] to-[#CFA252] hover:brightness-105 active:scale-[0.99] text-[#231013] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(207,162,82,0.32)] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>كمّل التقديم عبر المندوب</span>
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </button>
        </article>
      </div>

      <p className="text-center text-xs sm:text-sm text-[#6E5A5E]">
        تقدر ترجع وتغير اختيارك أو تعدّل بياناتك في أي وقت قبل تأكيد الطلب.
      </p>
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
  selectedShift,
  onBack,
  onSwitchToCourier,
}) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-6 text-right">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer py-1"
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>العودة لاختيار طريقة الاستلام</span>
        </button>

        <span className="text-xs font-semibold text-[#6E5A5E]">
          الشيفت المختار: <strong className="text-[#2B1216]">{selectedShift}</strong>
        </span>
      </div>

      {/* Clean Header */}
      <header className="space-y-2 pb-4 border-b border-[#EAE0D7]">
        <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0E7443]">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>استلام مجاني تمامًا بدون أي رسوم</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B1216] text-balance">
          عناوين فروع الشركة لاستلام الخط
        </h1>
        <p className="text-sm sm:text-base text-[#5C494C] leading-relaxed">
          توجّه مباشرة لأقرب فرع ليك في المواعيد الرسمية لاستلام الخط والبدء فورًا:
        </p>
      </header>

      {/* Two Clean Branch Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Alexandria Branch */}
        <article className="bg-white rounded-3xl border border-[#E6DCD4] p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#2B1216]">فرع الإسكندرية</h2>
          </div>

          <p className="text-sm sm:text-base font-bold text-[#2B1216] leading-relaxed">
            117 شارع الكورنيش، بالقرب من شارع ليلى عباس، الإسكندرية.
          </p>

          <div className="space-y-1.5 pt-3 border-t border-[#F1EAE4] text-sm text-[#5C494C] tabular-nums">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C69948] shrink-0" />
              <span>مواعيد العمل: من 10 صباحًا إلى 4 مساءً</span>
            </div>
            <div className="font-bold text-[#7A1C32]">الإجازة: الجمعة والسبت</div>
          </div>
        </article>

        {/* Beni Suef Branch */}
        <article className="bg-white rounded-3xl border border-[#E6DCD4] p-6 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#2B1216]">فرع بني سويف</h2>
          </div>

          <p className="text-sm sm:text-base font-bold text-[#2B1216] leading-relaxed">
            79 شارع علي شاهين الرئيسي، بالقرب من شارع ممدوح عمر، بني سويف.
          </p>

          <div className="space-y-1.5 pt-3 border-t border-[#F1EAE4] text-sm text-[#5C494C] tabular-nums">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C69948] shrink-0" />
              <span>مواعيد العمل: من 10 صباحًا إلى 3 مساءً</span>
            </div>
            <div className="font-bold text-[#7A1C32]">الإجازة: الجمعة والسبت</div>
          </div>
        </article>
      </div>

      {/* Personal Attendance Condition */}
      <div className="rounded-3xl bg-[#FBF6EE] border border-[#E6D4AA] p-5 flex items-start gap-3.5">
        <UserCheck className="w-6 h-6 text-[#7A1C32] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-[#2B1216]">
            شرط مهم للاستلام من مقر الشركة
          </h2>
          <p className="text-sm sm:text-base text-[#3B2629] leading-relaxed">
            يشترط أنك أنت اللي تستلم الخط بنفسك فقط{' '}
            <strong className="font-extrabold text-[#7A1C32]">(حضور شخصي)</strong>، ويمكنك الحضور في أي وقت خلال مواعيد العمل الموضحة أعلاه لاستلام الخط مجانًا والبدء فورًا.
          </p>
        </div>
      </div>

      {/* Simple Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 min-h-[48px] py-3.5 px-6 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-extrabold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
        >
          الرجوع لطرق الاستلام
        </button>
        <button
          type="button"
          onClick={onSwitchToCourier}
          className="flex-1 min-h-[48px] py-3.5 px-6 rounded-full bg-white border border-[#7A1C32] text-[#7A1C32] hover:bg-[#FAF0F2] font-extrabold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
        >
          أو اطلب التوصيل بمندوب لبيتك
        </button>
      </div>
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
  const [showSpeedPicker, setShowSpeedPicker] = useState(false);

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

  const speedSummary =
    draft.shippingSpeed === 'express'
      ? 'توصيل سريع (خلال 24 ساعة) – 165 جنيه'
      : 'توصيل عادي (خلال 4 أيام)';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-5 text-right">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer py-1"
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>العودة لطرق الاستلام</span>
        </button>

        <span className="text-xs sm:text-sm font-semibold text-[#6E5A5E] tabular-nums">
          الخطوة 2 من 3
        </span>
      </div>

      <JobFlowSteps currentStep={2} />

      {/* Clean Header */}
      <header className="space-y-1.5 pb-3 border-b border-[#EAE0D7]">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B1216]">
          اكتب بياناتك للتوصيل
        </h1>
        <p className="text-sm sm:text-base text-[#5C494C]">
          املا الخانات البسيطة دي وبعدها هتنتقل فورًا لصفحة تأكيد التحويل.
        </p>
      </header>

      {/* Compact Delivery Selection Bar (with quick edit toggle) */}
      <div className="bg-white rounded-2xl border border-[#E6DCD4] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm">
            <Truck className="w-4 h-4 text-[#7A1C32] shrink-0" />
            <span className="text-[#6E5A5E]">طريقة التوصيل:</span>
            <strong className="text-[#2B1216] tabular-nums">{speedSummary}</strong>
          </div>
          <button
            type="button"
            onClick={() => setShowSpeedPicker((prev) => !prev)}
            className="text-xs font-extrabold text-[#7A1C32] hover:underline cursor-pointer"
          >
            {showSpeedPicker ? 'إغلاق' : 'تغيير طريقة التوصيل'}
          </button>
        </div>

        {showSpeedPicker && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#F1EAE4]">
            <button
              type="button"
              onClick={() => {
                updateField('shippingSpeed', 'express');
                setShowSpeedPicker(false);
              }}
              className={`rounded-2xl border p-3 text-right transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                draft.shippingSpeed === 'express'
                  ? 'bg-[#FAF0F2] border-[#7A1C32]'
                  : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
              }`}
            >
              <div>
                <div className="text-sm font-extrabold text-[#2B1216]">توصيل سريع</div>
                <div className="text-xs text-[#5C494C] tabular-nums">خلال 24 ساعة</div>
              </div>
              <span className="text-xs font-extrabold text-[#7A1C32] tabular-nums">
                165 جنيه
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                updateField('shippingSpeed', 'standard');
                setShowSpeedPicker(false);
              }}
              className={`rounded-2xl border p-3 text-right transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                draft.shippingSpeed === 'standard'
                  ? 'bg-[#FAF0F2] border-[#7A1C32]'
                  : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
              }`}
            >
              <div>
                <div className="text-sm font-extrabold text-[#2B1216]">توصيل عادي</div>
                <div className="text-xs text-[#5C494C] tabular-nums">خلال 4 أيام</div>
              </div>
              <span className="text-xs font-bold text-[#6E5A5E]">شحن عادي</span>
            </button>
          </div>
        )}
      </div>

      {/* Simple Clean Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-[#E6DCD4] p-5 sm:p-8 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-5"
      >
        {/* 1. الاسم */}
        <div>
          <label htmlFor="job-name" className="block text-sm font-bold text-[#2B1216] mb-1.5">
            الاسم بالكامل
          </label>
          <input
            id="job-name"
            required
            type="text"
            value={draft.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="اكتب اسمك بالكامل"
            className="w-full min-h-[48px] rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32]"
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
                className="w-full min-h-[48px] text-right rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 pl-10 text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32] tabular-nums"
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
              className="w-full min-h-[48px] rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 text-base text-[#2B1216] focus:outline-none focus:border-[#7A1C32]"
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
            className="w-full rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32]"
          />
        </div>

        {/* 5. الحالة الاجتماعية */}
        <div className="space-y-2">
          <span className="block text-sm font-bold text-[#2B1216]">الحالة الاجتماعية</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {MARITAL_STATUS_OPTIONS.map((status) => {
              const active = draft.maritalStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateField('maritalStatus', status)}
                  className={`min-h-[46px] py-2.5 px-4 rounded-2xl border text-sm font-bold transition-colors cursor-pointer ${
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

        {/* 6. اشتغلت قبل كدا ولا لأ */}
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
                  className={`min-h-[46px] py-2.5 px-4 rounded-2xl border text-sm font-bold transition-colors cursor-pointer ${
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

        {/* 7. زر تأكيد والانتقال للدفع */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full min-h-[52px] py-3.5 px-8 rounded-full bg-gradient-to-l from-[#EED08B] via-[#DFB96E] to-[#CFA252] hover:brightness-105 active:scale-[0.99] text-[#231013] font-extrabold text-base sm:text-lg shadow-[0_6px_18px_rgba(207,162,82,0.32)] flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>تأكيد والانتقال لصفحة الدفع</span>
            <ArrowLeft className="w-5 h-5 shrink-0" />
          </button>
        </div>
      </form>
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
  const [copiedKey, setCopiedKey] = useState<PaymentMethodKey | 'code' | null>(null);
  const [isChangingDelivery, setIsChangingDelivery] = useState(false);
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
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-14 text-right">
        <div className="bg-white rounded-3xl border border-[#E6DCD4] p-6 sm:p-9 text-center shadow-[0_6px_24px_rgba(43,18,22,0.05)] space-y-5">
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

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#EAE0D7] p-4 sm:p-5 text-right space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-[#EAE0D7] pb-2.5">
              <span className="text-[#6E5A5E]">كود متابعة الطلب</span>
              <div className="flex items-center gap-2">
                <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums text-base">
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

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-5 text-right">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToForm}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#7A1C32] hover:text-[#5E1425] transition-colors cursor-pointer py-1"
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>العودة لتعديل البيانات</span>
        </button>

        <span className="text-xs sm:text-sm font-semibold text-[#6E5A5E] tabular-nums">
          الخطوة 3 من 3 · الخطوة الأخيرة
        </span>
      </div>

      <JobFlowSteps currentStep={3} />

      {/* Clean Header + Clear Instruction Banner */}
      <header className="space-y-3">
        <div className="flex items-center gap-2.5">
          <Wallet className="w-6 h-6 text-[#7A1C32] shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B1216] text-balance">
            صفحة الدفع وتأكيد التحويل – Genawn
          </h1>
        </div>

        <div className="rounded-2xl bg-[#3A1219] border border-[#E0BA74]/50 px-5 py-3.5 text-white shadow-sm">
          <p className="text-base sm:text-xl font-extrabold text-[#F5D68E] leading-relaxed">
            أكمل خطوة تحويل مصاريف الشحن لإكمال الطلب
          </p>
        </div>

        {/* Clear No-COD & Mandatory Transfer Notice */}
        <div
          role="note"
          className="rounded-2xl bg-[#FCEEF0] border border-[#E6B8BF] p-4 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-[#7A1C32] shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-sm text-[#2B1216] leading-relaxed">
            <div className="font-extrabold text-[#7A1C32]">
              تنبيه هام: لا يوجد دفع عند الاستلام نهائيًا
            </div>
            <p className="font-semibold">
              برجاء تحويل مصاريف التوصيل لإتمام وإكمال الطلب. في حال عدم رفع صورة التحويل يُعتبر الطلب ملغيًا.
            </p>
          </div>
        </div>
      </header>

      {/* Compact Delivery Summary + Quick Change Option */}
      <section className="bg-white rounded-2xl border border-[#E6DCD4] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-[#9C7631]">طريقة التوصيل المختارة</div>
            <div className="text-sm sm:text-base font-extrabold text-[#2B1216] tabular-nums">
              {deliveryLabel}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#F1EAE4]">
            <button
              type="button"
              onClick={() => onChangeShippingSpeed('express')}
              className={`rounded-2xl border p-3.5 text-right transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                draft.shippingSpeed === 'express'
                  ? 'bg-[#FAF0F2] border-[#7A1C32]'
                  : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
              }`}
            >
              <div>
                <div className="text-sm font-extrabold text-[#2B1216]">توصيل سريع</div>
                <div className="text-xs text-[#5C494C] tabular-nums">خلال 24 ساعة</div>
              </div>
              <span className="text-xs font-extrabold text-[#7A1C32] tabular-nums">
                165 جنيه
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeShippingSpeed('standard')}
              className={`rounded-2xl border p-3.5 text-right transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                draft.shippingSpeed === 'standard'
                  ? 'bg-[#FAF0F2] border-[#7A1C32]'
                  : 'bg-[#FAF7F2] border-[#E5DBD3] hover:border-[#7A1C32]/40'
              }`}
            >
              <div>
                <div className="text-sm font-extrabold text-[#2B1216]">توصيل عادي</div>
                <div className="text-xs text-[#5C494C] tabular-nums">خلال 4 أيام</div>
              </div>
              <span className="text-xs font-bold text-[#6E5A5E]">شحن عادي</span>
            </button>
          </div>
        )}

        <div className="pt-2 border-t border-[#F1EAE4] text-xs sm:text-sm text-[#5C494C] flex flex-wrap gap-x-3 gap-y-1">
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

      {/* Step A: Choose Wallet & Copy Number */}
      <section className="space-y-3">
        <div className="text-sm sm:text-base font-extrabold text-[#2B1216]">
          1) اختار وسيلة التحويل المناسبة لك وانسخ الرقم:
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* أولًا: الدفع عبر Orange Cash */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setPaymentMethod('orange_cash')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setPaymentMethod('orange_cash');
            }}
            className={`rounded-3xl border p-5 transition-all cursor-pointer space-y-4 ${
              paymentMethod === 'orange_cash'
                ? 'bg-white border-2 border-[#7A1C32] shadow-[0_6px_20px_rgba(122,28,50,0.08)]'
                : 'bg-white border-[#E6DCD4] hover:border-[#7A1C32]/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#9C7631]">أولًا</div>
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

            <div className="pt-3 border-t border-[#F1EAE4] space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6E5A5E]">رقم المحفظة:</span>
                <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums text-base">
                  01221237546
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6E5A5E]">اسم صاحب المحفظة:</span>
                <span className="font-extrabold text-[#2B1216]">هوايدة</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy('01221237546', 'orange_cash');
                }}
                className="w-full min-h-[42px] mt-1 rounded-xl bg-[#FAF7F2] hover:bg-[#FAF0F2] border border-[#E5DBD3] text-xs sm:text-sm font-extrabold text-[#2B1216] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copiedKey === 'orange_cash' ? (
                  <>
                    <Check className="w-4 h-4 text-[#0E7443]" />
                    <span className="text-[#0E7443]">تم نسخ الرقم بنجاح</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#7A1C32]" />
                    <span>نسخ رقم Orange Cash</span>
                  </>
                )}
              </button>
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
            className={`rounded-3xl border p-5 transition-all cursor-pointer space-y-4 ${
              paymentMethod === 'instapay'
                ? 'bg-white border-2 border-[#7A1C32] shadow-[0_6px_20px_rgba(122,28,50,0.08)]'
                : 'bg-white border-[#E6DCD4] hover:border-[#7A1C32]/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#9C7631]">ثانيًا</div>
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

            <div className="pt-3 border-t border-[#F1EAE4] space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6E5A5E]">رقم التحويل:</span>
                <span dir="ltr" className="font-extrabold text-[#7A1C32] tabular-nums text-base">
                  01120598763
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6E5A5E]">اسم صاحب الحساب:</span>
                <span className="font-extrabold text-[#2B1216]">إيمان</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy('01120598763', 'instapay');
                }}
                className="w-full min-h-[42px] mt-1 rounded-xl bg-[#FAF7F2] hover:bg-[#FAF0F2] border border-[#E5DBD3] text-xs sm:text-sm font-extrabold text-[#2B1216] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copiedKey === 'instapay' ? (
                  <>
                    <Check className="w-4 h-4 text-[#0E7443]" />
                    <span className="text-[#0E7443]">تم نسخ الرقم بنجاح</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#7A1C32]" />
                    <span>نسخ رقم InstaPay</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Step B: ثالثًا: تأكيد عملية الدفع */}
      <section className="bg-white rounded-3xl border border-[#E6DCD4] p-5 sm:p-8 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7631]">ثالثًا</div>
          <h2 className="text-xl font-extrabold text-[#2B1216]">
            تأكيد عملية الدفع
          </h2>
          <p className="text-sm text-[#5C494C]">
            بعد ما تحوّل المبلغ عبر{' '}
            <strong className="text-[#7A1C32]">{paymentMethodLabel}</strong>، اكتب رقمك وارفع صورة الإيصال:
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
                className="w-full min-h-[48px] text-right rounded-2xl border border-[#E5DBD3] bg-[#FCFBF9] px-4 py-3 pl-10 text-base text-[#2B1216] placeholder:text-[#9E8B8E] focus:outline-none focus:border-[#7A1C32] tabular-nums"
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
              className="w-full min-h-[52px] py-3.5 px-8 rounded-full bg-gradient-to-l from-[#EED08B] via-[#DFB96E] to-[#CFA252] hover:brightness-105 active:scale-[0.99] text-[#231013] font-extrabold text-base sm:text-lg shadow-[0_6px_18px_rgba(207,162,82,0.32)] transition-all cursor-pointer whitespace-nowrap"
            >
              تأكيد التحويل
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
