import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  Gift,
  GraduationCap,
  Headphones,
  Home,
  IdCard,
  Info,
  ListChecks,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';

export interface ShiftOption {
  id: string;
  label: string;
  time: string;
  fullLabel: string;
}

export const SHIFT_OPTIONS: ShiftOption[] = [
  {
    id: 'morning',
    label: 'الشيفت الصباحي',
    time: '9:00 ص – 1:00 م',
    fullLabel: 'الشيفت الصباحي (9:00 ص – 1:00 م)',
  },
  {
    id: 'evening-1',
    label: 'الشيفت المسائي الأول',
    time: '3:00 م – 6:00 م',
    fullLabel: 'الشيفت المسائي الأول (3:00 م – 6:00 م)',
  },
  {
    id: 'evening-2',
    label: 'الشيفت المسائي الثاني',
    time: '7:00 م – 11:00 م',
    fullLabel: 'الشيفت المسائي الثاني (7:00 م – 11:00 م)',
  },
];

interface JobsPageProps {
  selectedShift: string;
  onSelectShift: (shiftFullLabel: string) => void;
  onApply: () => void;
}

const JOBS_HERO_IMAGE = '/src/assets/images/jobs_callcenter_hero_1796956870032.jpg';

const ANCHOR_TABS = [
  { id: 'job-conditions', label: 'الشروط' },
  { id: 'job-nature', label: 'طبيعة العمل' },
  { id: 'job-training', label: 'التدريب' },
  { id: 'job-salary', label: 'الراتب' },
] as const;

const CONDITIONS_LIST = [
  'الوظيفة متاحة للبنات والسيدات والشباب',
  'العمل من المنزل بالكامل',
  'لا يشترط وجود خبرة سابقة',
  'لا يشترط مؤهل دراسي معين',
  'لا يشترط محافظة معينة',
  'لا يشترط خبرة في مجال الكول سنتر',
  'الالتزام بمواعيد الشيفت المختار وحسن التعامل مع العملاء',
];

const DAILY_TASKS = [
  'يتم إرسال قائمة يومية بأرقام العملاء على جروب العمل',
  'تستلم يوميًا من 28 إلى 35 رقم عميل',
  'تتواصل مع العملاء هاتفيًا للاطمئنان على استلام المنتجات',
  'تسأل العميل عن رأيه في المنتج وجودة الخدمة وسرعة التوصيل',
  'تسجّل أي شكوى أو ملاحظة وترسلها على جروب واتساب الخاص بالشركة',
];

const TRAINING_STEPS = [
  'تتم إضافتك إلى جروب العمل الرسمي',
  'تكون معك مديرة فريق العمل لمتابعتك',
  'يتم شرح طبيعة العمل وطريقة التواصل مع العملاء',
  'تتم متابعتك يوميًا والإجابة عن استفساراتك ومساعدتك في أي خطوة',
];

const PAYOUT_METHODS = [
  'فودافون كاش',
  'اتصالات كاش',
  'InstaPay',
  'منفذ أو سنترال يدعم المحافظ الإلكترونية',
];

const GENERAL_GUIDELINES = [
  'الالتزام بالاحترام والذوق في التعامل مع العملاء',
  'الحفاظ على سرية بيانات العملاء ومعلومات الشركة',
  'الالتزام بتعليمات العمل وإرسال الملاحظات في مكانها المخصص',
];

export const JobsPage: React.FC<JobsPageProps> = ({
  selectedShift,
  onSelectShift,
  onApply,
}) => {
  const [activeAnchor, setActiveAnchor] = useState<string>('job-conditions');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const scrollToSection = (id: string) => {
    setActiveAnchor(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pb-12">
      {/* =========================================================
          1. COMPACT ROYAL BURGUNDY & GOLD HERO BANNER
         ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-l from-[#3E0F1B] via-[#2B0A13] to-[#1D060C] text-white border-b border-[#D8B268]/40">
        {!heroImgFailed && (
          <img
            src={JOBS_HERO_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="hidden sm:block absolute inset-y-0 left-0 w-1/2 h-full object-cover object-[50%_20%] opacity-25 pointer-events-none"
          />
        )}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#2B0A13]/80 to-[#2B0A13] pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-7">
          {/* Top Compact Header Row: Framed Portrait + Title & Copy */}
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-[#E0BA74]/80 bg-[#3A1219] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.4)] shrink-0 mt-0.5 sm:mt-0">
              {!heroImgFailed ? (
                <img
                  src={JOBS_HERO_IMAGE}
                  alt="موظفة كول سنتر تعمل من المنزل"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-[50%_18%]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Headphones className="w-7 h-7 text-[#E0BA74]" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0 text-right space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-bold">
                <span className="text-[#6EE7B7]">التقديم متاح الآن</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#E0BA74]">متابعة خدمة العملاء</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white/75">جميع المحافظات</span>
              </div>

              <h1 className="text-xl sm:text-3xl font-extrabold leading-tight text-white text-balance">
                مطلوب موظفين{' '}
                <span className="text-[#F2CE82]">كول سنتر</span>{' '}
                من المنزل
              </h1>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
                التواصل هاتفيًا مع عملاء الشركة للاطمئنان على استلام المنتجات بدون تسويق أو مبيعات — متاح للبنات والسيدات والشباب.
              </p>
            </div>
          </div>

          {/* Unified Compact 4-Metric Architectural Strip */}
          <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:grid-cols-4 rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-[#E0BA74]/25 overflow-hidden">
            <div className="px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 border-b sm:border-b-0 border-l border-white/10">
              <Wallet className="w-4 h-4 text-[#F2CE82] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] sm:text-[11px] text-white/65 font-medium">راتب ثابت</div>
                <div className="text-xs sm:text-sm font-extrabold text-[#F5DFA8] tabular-nums">٧٬٩٠٠ ج.م</div>
              </div>
            </div>

            <div className="px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 border-b sm:border-b-0 sm:border-l border-white/10">
              <Home className="w-4 h-4 text-[#E0BA74] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] sm:text-[11px] text-white/65 font-medium">مكان العمل</div>
                <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums">من البيت 100%</div>
              </div>
            </div>

            <div className="px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 border-l border-white/10">
              <Clock className="w-4 h-4 text-[#E0BA74] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] sm:text-[11px] text-white/65 font-medium">ساعات العمل</div>
                <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums">3 - 4 ساعات</div>
              </div>
            </div>

            <div className="px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#E0BA74] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] sm:text-[11px] text-white/65 font-medium">الخبرة</div>
                <div className="text-xs sm:text-sm font-extrabold text-white">غير مطلوبة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. STICKY SECTION ANCHOR BAR
         ========================================================= */}
      <div className="sticky top-[68px] z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EFE8E2]">
        <div className="max-w-4xl mx-auto px-4 py-2 flex items-center justify-center sm:justify-start gap-1.5 overflow-x-auto no-scrollbar">
          {ANCHOR_TABS.map((tab) => {
            const isActive = activeAnchor === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.id)}
                className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#7A1C32] text-white shadow-sm'
                    : 'bg-[#EFE8E1] text-[#2B1216] hover:bg-[#E4D9CE]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================
          3. MAIN DETAILS CARDS STACK
         ========================================================= */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 space-y-5">
        {/* Free Recruitment Security Notice */}
        <div className="rounded-2xl bg-[#EDF9F2] border border-[#B7E4CA] p-4 sm:p-5 flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-[#0E7443] shrink-0 mt-0.5" />
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#0C5230]">
            <strong className="font-extrabold">التوظيف مجاني تمامًا.</strong>{' '}
            لا توجد أي رسوم للتقديم أو مصاريف شحن أو تحويلات مالية في أي مرحلة. لو حد طلب منك فلوس باسمنا، متدفعش وبلّغنا.
          </p>
        </div>

        {/* SECTION 1: شروط التقديم */}
        <section
          id="job-conditions"
          className="scroll-mt-32 bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)]"
        >
          <div className="flex items-center gap-3.5 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <ListChecks className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">أولاً</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
                شروط التقديم
              </h2>
            </div>
          </div>

          <div className="space-y-2.5">
            {CONDITIONS_LIST.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl bg-[#F8F5F1] px-4 py-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#7A1C32] shrink-0" />
                <span className="text-sm sm:text-base font-medium text-[#2B1216] leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: تفاصيل الوظيفة وطبيعة العمل */}
        <section
          id="job-nature"
          className="scroll-mt-32 bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-5"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">ثانياً</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
                تفاصيل الوظيفة وطبيعة العمل
              </h2>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs text-[#7D6B6F] font-semibold">المسمى الوظيفي</div>
            <div className="text-lg sm:text-xl font-extrabold text-[#2B1216]">
              موظف متابعة خدمة العملاء - كول سنتر
            </div>
            <p className="text-sm sm:text-base text-[#5C494C] leading-relaxed pt-1">
              طبيعة العمل بسيطة، وتعتمد على التواصل مع العملاء بعد استلامهم المنتجات، للتأكد من رضاهم عن المنتج ومستوى الخدمة والتوصيل. العملاء هم أشخاص اشتروا بالفعل منتجات الشركة.
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#2B1216] mb-4">
              المطلوب منك يوميًا
            </h3>
            <div className="relative space-y-4">
              {DAILY_TASKS.map((task, idx) => (
                <div key={task} className="relative flex items-start gap-3.5">
                  <div className="relative flex flex-col items-center shrink-0">
                    <span className="w-7 h-7 rounded-full bg-[#7A1C32] text-white text-xs font-bold flex items-center justify-center tabular-nums z-10">
                      {idx + 1}
                    </span>
                    {idx < DAILY_TASKS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="w-0.5 h-7 border-r-2 border-dashed border-[#D8C5C0] mt-1"
                      />
                    )}
                  </div>
                  <p className="text-sm sm:text-base text-[#2B1216] leading-relaxed pt-0.5">
                    {task}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pink Call & Duration Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div className="rounded-2xl bg-[#FCEEF0] p-4 sm:p-5 text-center space-y-1.5">
              <Phone className="w-5 h-5 text-[#7A1C32] mx-auto" />
              <div className="text-xs text-[#7D6B6F] font-semibold">مدة المكالمة</div>
              <div className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                حوالي دقيقة لكل عميل
              </div>
            </div>

            <div className="rounded-2xl bg-[#FCEEF0] p-4 sm:p-5 text-center space-y-1.5">
              <Clock className="w-5 h-5 text-[#7A1C32] mx-auto" />
              <div className="text-xs text-[#7D6B6F] font-semibold">وقت إنجاز القائمة</div>
              <div className="text-sm sm:text-base font-extrabold text-[#2B1216] tabular-nums">
                من 3 إلى 4 ساعات تقريبًا
              </div>
            </div>
          </div>

          {/* Warm Cream Important Callout */}
          <div className="rounded-2xl bg-[#F8F3EA] border border-[#E6D4AA] p-4 sm:p-5 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#C69948] shrink-0 mt-0.5" />
            <p className="text-sm sm:text-[15px] text-[#3B2629] leading-relaxed">
              <strong className="font-extrabold text-[#2B1216]">مهم جدًا:</strong>{' '}
              أنت غير مطالب بالإعلانات أو التسويق أو بيع المنتجات أو البحث عن عملاء جدد. مهمتك الأساسية هي متابعة العملاء اللي اشتروا بالفعل، والتأكد من رضاهم عن تجربتهم مع الشركة. وبمجرد الانتهاء من الأرقام المطلوبة تكون أنهيت مهام يومك.
            </p>
          </div>
        </section>

        {/* SECTION 3: التدريب والمتابعة اليومية */}
        <section
          id="job-training"
          className="scroll-mt-32 bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-5"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">ثالثاً</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
                التدريب والمتابعة اليومية
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#5C494C] leading-relaxed">
            نحرص على توفير الدعم اللازم لكل موظف جديد حتى يبدأ العمل بسهولة. بعد قبولك:
          </p>

          <div className="space-y-4">
            {TRAINING_STEPS.map((step, idx) => (
              <div key={step} className="flex items-start gap-3.5">
                <div className="flex flex-col items-center shrink-0">
                  <span className="w-7 h-7 rounded-full bg-[#7A1C32] text-white text-xs font-bold flex items-center justify-center tabular-nums">
                    {idx + 1}
                  </span>
                  {idx < TRAINING_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="w-0.5 h-6 border-r-2 border-dashed border-[#D8C5C0] mt-1"
                    />
                  )}
                </div>
                <p className="text-sm sm:text-base text-[#2B1216] leading-relaxed pt-0.5">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#F8F5F1] p-4 text-sm text-[#5C494C] leading-relaxed">
            لن تكون مطالبًا بالعمل دون معرفة المطلوب منك، فهناك متابعة وتوجيه مستمر أثناء العمل.
          </div>
        </section>

        {/* SECTION 4: الراتب وطريقة القبض */}
        <section
          id="job-salary"
          className="scroll-mt-32 bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-5"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">رابعاً</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
                الراتب وطريقة القبض
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-[#7A1C32] text-white p-4 sm:p-6 text-center space-y-1.5 shadow-sm">
              <div className="text-xs sm:text-sm text-white/85 font-semibold">
                راتب شهري ثابت
              </div>
              <div className="text-xl sm:text-3xl font-extrabold tabular-nums">
                ٧٬٩٠٠ ج.م
              </div>
            </div>

            <div className="rounded-2xl bg-[#FCEEF0] text-[#7A1C32] p-4 sm:p-6 text-center space-y-1.5 border border-[#F5D8DC]">
              <div className="text-xs sm:text-sm text-[#7D6B6F] font-semibold">
                أو قبض أسبوعي
              </div>
              <div className="text-xl sm:text-3xl font-extrabold tabular-nums">
                ١٬٩٥٠ ج.م
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-[#2B1216] pt-1">
            <CalendarClock className="w-5 h-5 text-[#7A1C32] shrink-0" />
            <span>موعد صرف المرتبات: يوم الخميس</span>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-[#2B1216]">
              طرق استلام الراتب
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {PAYOUT_METHODS.map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center rounded-xl bg-[#FAF7F2] border border-[#E8DED6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#2B1216]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: مميزات العمل معنا */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">خامساً</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
                مميزات العمل معنا
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-[#FCFBF9] border border-[#EFE8E2] p-4 sm:p-5 space-y-2">
              <FileText className="w-5 h-5 text-[#7A1C32]" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                عقد عمل مختوم
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5A5E] leading-relaxed">
                عقد موضح به طبيعة الوظيفة والراتب المتفق عليه.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FCFBF9] border border-[#EFE8E2] p-4 sm:p-5 space-y-2">
              <IdCard className="w-5 h-5 text-[#7A1C32]" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                كارنيه وظيفي
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5A5E] leading-relaxed">
                كارنيه خاص بالعمل بالشركة.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FCFBF9] border border-[#EFE8E2] p-4 sm:p-5 space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#7A1C32]" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                التأمين
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5A5E] leading-relaxed">
                بعد الاستمرار في العمل أكثر من 6 أشهر، وفقًا لشروط التأمين والتعاقد.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FCFBF9] border border-[#EFE8E2] p-4 sm:p-5 space-y-2">
              <Gift className="w-5 h-5 text-[#7A1C32]" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                حوافز ومكافآت
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5A5E] leading-relaxed">
                إمكانية الحصول على حوافز ومكافآت وفقًا لنظام الشركة.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FCFBF9] border border-[#EFE8E2] p-4 sm:p-5 space-y-2">
              <BadgeCheck className="w-5 h-5 text-[#7A1C32]" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                بدون رسوم توظيف
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5A5E] leading-relaxed">
                لا توجد أي رسوم للتقديم أو في أي مرحلة من مراحل التوظيف.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FCFBF9] border border-[#EFE8E2] p-4 sm:p-5 space-y-2">
              <CalendarCheck className="w-5 h-5 text-[#7A1C32]" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#2B1216]">
                مرونة في الشيفت
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5A5E] leading-relaxed">
                اختر مواعيد العمل المناسبة لظروفك.
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#6E5A5E] leading-relaxed pt-1">
            العمل اختياري، ويمكنك إنهاء العمل في أي وقت وفقًا لإجراءات إنهاء التعاقد وتسوية المستحقات.
          </p>
        </section>

        {/* SECTION 6: مواعيد العمل والشيفتات */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">سادساً</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
                مواعيد العمل والشيفتات
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#5C494C]">
            اختار الشيفت الأنسب لك:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SHIFT_OPTIONS.map((shift) => {
              const active = selectedShift === shift.fullLabel;
              return (
                <button
                  key={shift.id}
                  type="button"
                  onClick={() => onSelectShift(shift.fullLabel)}
                  className={`w-full rounded-2xl border p-4 sm:p-5 text-center space-y-1.5 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FAF0F2] border-[#7A1C32] shadow-sm'
                      : 'bg-[#FAF7F2] border-[#E6DCD4] hover:border-[#7A1C32]/50'
                  }`}
                >
                  <div className="text-base sm:text-lg font-extrabold text-[#2B1216]">
                    {shift.label}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[#7A1C32] tabular-nums">
                    {shift.time}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 7: تعليمات خاصة بالعمل */}
        <section className="bg-white rounded-3xl border border-[#EFE8E2] p-5 sm:p-7 shadow-[0_4px_18px_rgba(43,18,22,0.04)] space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1C32] text-white flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#C69948]">سابعاً</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1216]">
                تعليمات خاصة بالعمل
              </h2>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-[#2B1216]">لجميع الموظفين</h3>
            <div className="space-y-2.5">
              {GENERAL_GUIDELINES.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-[#F8F5F1] px-4 py-3.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#7A1C32] shrink-0" />
                  <span className="text-sm sm:text-base font-medium text-[#2B1216] leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <h3 className="text-base font-extrabold text-[#2B1216]">بالنسبة للشباب</h3>
            <div className="rounded-2xl bg-[#F8F5F1] p-4 sm:p-5 text-sm sm:text-base text-[#4F3B3F] leading-relaxed">
              يشترط الالتزام التام بآداب التعامل والاحترام المتبادل، ومراعاة خصوصية العملاء، والالتزام بأسلوب مهني ومحترم أثناء المكالمات.
            </div>
          </div>
        </section>

        {/* BOTTOM DARK BURGUNDY CTA BANNER */}
        <section className="rounded-3xl bg-gradient-to-br from-[#3A1219] via-[#2B0C11] to-[#22080C] text-white p-6 sm:p-10 text-center shadow-[0_12px_32px_rgba(43,18,22,0.16)] space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white text-balance">
              نتمنى التوفيق والنجاح لجميع المتقدمين
            </h2>
            <p className="text-sm text-white/75">
              التوظيف مجاني تمامًا ولا توجد أي رسوم.
            </p>
          </div>

          <div className="relative w-full max-w-md mx-auto">
            <span
              aria-hidden="true"
              className="cta-halo pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#E3B75E]"
            />
            <button
              type="button"
              onClick={onApply}
              className="cta-breathe relative overflow-hidden w-full min-h-[54px] py-3.5 px-6 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] hover:brightness-110 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base border border-[#E3B75E]/80 shadow-[0_14px_30px_rgba(227,183,94,0.24)] flex items-center justify-center gap-3 transition-all cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F7DF9C]/45 to-transparent"
              />
              <span className="relative z-10 tracking-wide">تقديم التالي</span>
              <span className="cta-arrow-nudge relative z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shadow-sm shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

/* =========================================================
   Storefront Promo Card (تحت خانة المنتجات):
   Photo on top + Job description, salary, short details & Apply button below
   ========================================================= */
interface CallCenterJobCardProps {
  onApply: () => void;
}

export const CallCenterJobCard: React.FC<CallCenterJobCardProps> = ({ onApply }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const quickHighlights = [
    { icon: CheckCircle2, label: 'بدون خبرة سابقة' },
    { icon: Users, label: 'للبنات والسيدات والشباب' },
    { icon: MapPin, label: 'متاح لجميع المحافظات' },
    { icon: CalendarCheck, label: 'صرف المرتبات يوم الخميس' },
  ];

  return (
    <section
      aria-label="فرصة عمل كول سنتر من المنزل"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14"
    >
      <div className="max-w-5xl mx-auto rounded-[28px] overflow-hidden border border-[#DFB96E]/65 bg-gradient-to-b from-white via-[#FFFDF9] to-[#FBF6EE] shadow-[0_20px_54px_rgba(74,17,31,0.10)] grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Panel: Smiling Arab hijabi specialist working from home */}
        <button
          type="button"
          onClick={onApply}
          className="lg:col-span-5 relative block w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[220px] bg-[#2B0C11] overflow-hidden cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7A1C32]"
          aria-label="عرض تفاصيل وظيفة كول سنتر من البيت"
        >
          {!imgFailed ? (
            <img
              src={JOBS_HERO_IMAGE}
              alt="موظفة كول سنتر محجبة تعمل من المنزل"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3A1219] to-[#22080C] text-white p-6">
              <Headphones className="w-11 h-11 text-[#E0BA74] mb-2" />
              <span className="text-base font-extrabold">مطلوب كول سنتر من البيت</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#22080C]/85 via-[#22080C]/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-3.5 right-4 left-4 flex items-center justify-between text-xs font-bold pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#22080C]/70 backdrop-blur-xs border border-white/15 text-white">
              <Home className="w-3.5 h-3.5 text-[#F5DFA8]" />
              <span>العمل من المنزل 100%</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#F5DFA8]">
              <span className="w-2 h-2 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399]" />
              <span>التقديم متاح الآن</span>
            </span>
          </div>
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-l from-[#CFA252] via-[#F5DFA8] to-[#CFA252]" />
        </button>

        {/* Details & CTA Panel */}
        <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 text-right flex flex-col justify-between gap-5">
          <div className="space-y-4">
            {/* Eyebrow & Heading */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold text-[#9C7631]">
                <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#7A1C32] to-[#561121] text-[#F5DFA8] flex items-center justify-center shrink-0">
                  <Headphones className="w-3.5 h-3.5" />
                </span>
                <span>وظائف Genawn · متابعة خدمة العملاء</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#2B1216] text-balance leading-snug">
                مطلوب كول سنتر من البيت
              </h2>
              <p className="text-xs sm:text-sm text-[#5C494C] leading-relaxed">
                التواصل هاتفيًا مع عملاء الشركة للاطمئنان على استلام المنتجات، بدون تسويق أو مبيعات.
              </p>
            </div>

            {/* Elevated Metric Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white border border-[#DFB96E]/60 p-3.5 sm:p-4 shadow-[0_4px_14px_rgba(43,18,22,0.04)] space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#7D6B6F]">
                  <Wallet className="w-3.5 h-3.5 text-[#C69948]" />
                  <span>الراتب الثابت</span>
                </div>
                <div className="text-lg sm:text-2xl font-extrabold text-[#7A1C32] tabular-nums leading-tight">
                  ٧٬٩٠٠ ج.م
                </div>
                <div className="text-[11px] font-semibold text-[#5C494C] tabular-nums">
                  أو ١٬٩٥٠ ج.م أسبوعيًا
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#EAE0D7] p-3.5 sm:p-4 shadow-[0_4px_14px_rgba(43,18,22,0.04)] space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#7D6B6F]">
                  <Clock className="w-3.5 h-3.5 text-[#C69948]" />
                  <span>ساعات العمل</span>
                </div>
                <div className="text-base sm:text-xl font-extrabold text-[#2B1216] tabular-nums leading-tight pt-0.5">
                  3 – 4 ساعات
                </div>
                <div className="text-[11px] font-semibold text-[#5C494C]">
                  شيفتات مرنة يوميًا
                </div>
              </div>
            </div>

            {/* 4 Clean Highlight Tiles */}
            <div className="grid grid-cols-2 gap-2">
              {quickHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl bg-[#FAF6F0] border border-[#EDE3D8] px-3 py-2 flex items-center gap-2 text-[11px] sm:text-xs font-bold text-[#3B2629]"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#7A1C32] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Animated Royal Burgundy & Gold CTA Button */}
          <div className="relative w-full pt-1">
            <span
              aria-hidden="true"
              className="cta-halo pointer-events-none absolute inset-0 top-1 rounded-2xl border-2 border-[#E3B75E]"
            />
            <button
              type="button"
              onClick={onApply}
              className="cta-breathe relative overflow-hidden w-full min-h-[54px] py-3.5 px-6 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] hover:brightness-110 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base border border-[#E3B75E]/70 shadow-[0_14px_30px_rgba(122,28,50,0.34)] flex items-center justify-center gap-3 transition-all cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F7DF9C]/45 to-transparent"
              />
              <span className="relative z-10 tracking-wide">قدّم الآن على الوظيفة</span>
              <span className="cta-arrow-nudge relative z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shadow-sm shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

