import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Menu,
  ShoppingBag,
  Search,
  Briefcase,
  Truck,
  Mail,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import {
  ALL_PRODUCTS,
  CATEGORIES,
  FLAGSHIP_PRODUCTS,
  HERO_SLIDES,
  IMAGES,
  type CategoryKey,
  type Product,
} from './data/products';
import { BrandLogo } from './components/BrandLogo';
import { ProductCard } from './components/ProductCard';
import { CartDrawer, type CartItem, type PlacedOrder } from './components/CartDrawer';
import {
  DelegateTrackerModal,
  JobApplicationModal,
  ProductDetailModal,
  SupportModal,
  WhatsAppIcon,
} from './components/Modals';
import { CallCenterJobCard, JobsPage, SHIFT_OPTIONS } from './components/JobsPage';
import {
  CompanyPickupPage,
  CourierApplicationPage,
  LineDeliveryMethodPage,
  PaymentConfirmationPage,
  type CourierApplicationDraft,
} from './components/JobsFlowPages';
import { PolicyPage } from './components/PolicyPage';
import { GlobalPresenceSection } from './components/GlobalPresenceSection';
import {
  JobExplainerVideoModal,
  JobExplainerVideoSection,
} from './components/JobExplainerVideoModal';

type ActiveView =
  | 'home'
  | 'products'
  | 'about'
  | 'policy'
  | 'jobs'
  | 'jobs-method'
  | 'jobs-hq'
  | 'jobs-apply'
  | 'jobs-payment';
type SpecialFilter = 'none' | 'offers' | 'new';

const FrenchFlag: React.FC = () => (
  <svg
    viewBox="0 0 18 12"
    className="inline-block w-5 h-3.5 rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
    aria-label="فرنسا"
  >
    <rect width="6" height="12" x="0" fill="#002395" />
    <rect width="6" height="12" x="6" fill="#FFFFFF" />
    <rect width="6" height="12" x="12" fill="#ED2939" />
  </svg>
);

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [specialFilter, setSpecialFilter] = useState<SpecialFilter>('none');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [heroIndex, setHeroIndex] = useState(0);
  const heroTouchStartX = useRef<number | null>(null);

  // Drawers & Modals
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [trackerCode, setTrackerCode] = useState<string | undefined>(undefined);
  const [isJobsOpen, setIsJobsOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState(SHIFT_OPTIONS[0].fullLabel);
  const [courierDraft, setCourierDraft] = useState<CourierApplicationDraft>({
    name: '',
    phone: '',
    governorate: '',
    address: '',
    maritalStatus: '',
    workedBefore: '',
    shippingSpeed: '',
  });
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isExplainerVideoOpen, setIsExplainerVideoOpen] = useState(false);
  const [policySection, setPolicySection] = useState<'return' | 'shipping'>('return');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Orders state (persisted in localStorage for convenience)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('genawn_cart');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [placedOrders, setPlacedOrders] = useState<PlacedOrder[]>(() => {
    try {
      const saved = localStorage.getItem('genawn_orders');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('genawn_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('genawn_orders', JSON.stringify(placedOrders));
    } catch {
      // ignore storage quota issues
    }
  }, [placedOrders]);

  // Smooth hero auto-advance across all 9 slides
  useEffect(() => {
    if (activeView !== 'home') return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activeView, heroIndex]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 2600);
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`تمت إضافة "${product.name}" إلى السلة`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const navigateToProducts = (
    category: CategoryKey = 'all',
    filter: SpecialFilter = 'none'
  ) => {
    setSelectedCategory(category);
    setSpecialFilter(filter);
    setVisibleCount(24);
    setActiveView('products');
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    setActiveView('home');
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateAbout = () => {
    setActiveView('about');
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigatePolicy = (section: 'return' | 'shipping' = 'return') => {
    setPolicySection(section);
    setActiveView('policy');
    setIsMenuOpen(false);
    if (section === 'return') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTimeout(() => {
        document
          .getElementById('shipping-policy')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  };

  const navigateJobsView = (
    view: 'jobs' | 'jobs-method' | 'jobs-hq' | 'jobs-apply' | 'jobs-payment'
  ) => {
    setActiveView(view);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateJobs = () => navigateJobsView('jobs');

  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (specialFilter === 'offers' && !p.discountPercent) return false;
      if (specialFilter === 'new' && !p.isNew) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, specialFilter, searchQuery]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProducts.length - displayedProducts.length);
  const totalCartItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const currentSlide = HERO_SLIDES[heroIndex] || HERO_SLIDES[0];

  const pageHeading =
    specialFilter === 'offers'
      ? 'العروض والخصومات'
      : specialFilter === 'new'
      ? 'أحدث المنتجات'
      : 'المنتجات الفرنسية';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2B1216]">
      {/* =========================================================
          Sticky Top Navigation Bar (Matches exact screenshot header)
         ========================================================= */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EFE8E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          {/* Right Zone (Start in RTL): Menu Icon + Desktop Nav Links */}
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#2B1216] hover:bg-[#EFE8E2]/60 transition-colors cursor-pointer lg:hidden"
              aria-label="فتح القائمة"
            >
              <Menu className="w-6 h-6" />
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#4F3B3F]">
              <button
                type="button"
                onClick={navigateHome}
                className={`whitespace-nowrap transition-colors cursor-pointer hover:text-[#7A1C32] ${
                  activeView === 'home' ? 'text-[#7A1C32]' : ''
                }`}
              >
                الرئيسية
              </button>
              <button
                type="button"
                onClick={() => navigateToProducts('all', 'none')}
                className={`whitespace-nowrap transition-colors cursor-pointer hover:text-[#7A1C32] ${
                  activeView === 'products' && specialFilter === 'none'
                    ? 'text-[#7A1C32]'
                    : ''
                }`}
              >
                المنتجات
              </button>
              <button
                type="button"
                onClick={() => navigateToProducts('all', 'new')}
                className={`whitespace-nowrap transition-colors cursor-pointer hover:text-[#7A1C32] ${
                  activeView === 'products' && specialFilter === 'new'
                    ? 'text-[#7A1C32]'
                    : ''
                }`}
              >
                أحدث المنتجات
              </button>
              <button
                type="button"
                onClick={() => navigateToProducts('all', 'offers')}
                className={`whitespace-nowrap transition-colors cursor-pointer hover:text-[#7A1C32] ${
                  activeView === 'products' && specialFilter === 'offers'
                    ? 'text-[#7A1C32]'
                    : ''
                }`}
              >
                العروض
              </button>
              <button
                type="button"
                onClick={navigateJobs}
                className={`whitespace-nowrap transition-colors cursor-pointer hover:text-[#7A1C32] ${
                  activeView.startsWith('jobs') ? 'text-[#7A1C32]' : ''
                }`}
              >
                وظائف
              </button>
              <button
                type="button"
                onClick={navigateAbout}
                className={`whitespace-nowrap transition-colors cursor-pointer hover:text-[#7A1C32] ${
                  activeView === 'about' ? 'text-[#7A1C32]' : ''
                }`}
              >
                من نحن
              </button>
            </nav>
          </div>

          {/* Center Zone: GENAWN Brand Logo */}
          <div className="flex items-center justify-center">
            <BrandLogo variant="header" onClick={navigateHome} />
          </div>

          {/* Left Zone (End in RTL): Shopping Bag Button */}
          <div className="flex items-center justify-end gap-3 shrink-0 lg:min-w-[160px]">
            <button
              type="button"
              onClick={() => {
                setTrackerCode(undefined);
                setIsTrackerOpen(true);
              }}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C494C] hover:text-[#7A1C32] whitespace-nowrap transition-colors cursor-pointer"
            >
              <Truck className="w-4 h-4" />
              <span>متابعة طلب</span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#2B1216] hover:bg-[#EFE8E2]/60 transition-colors cursor-pointer"
              aria-label="سلة التسوق"
            >
              <ShoppingBag className="w-6 h-6 stroke-[1.75]" />
              {totalCartItems > 0 && (
                <span className="absolute -top-0.5 -left-0.5 min-w-[20px] h-5 px-1 rounded-full bg-[#7A1C32] text-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================
          Slide-out Mobile Menu Drawer
         ========================================================= */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setIsMenuOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-[#FAF7F2] h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#EFE8E2]">
              <BrandLogo variant="header" onClick={navigateHome} />
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C494C] hover:bg-[#FAF7F2] cursor-pointer"
                aria-label="إغلاق القائمة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-5 space-y-1.5 text-base font-bold text-[#2B1216]">
              <button
                type="button"
                onClick={navigateHome}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <span>الرئيسية</span>
                <ChevronLeft className="w-4 h-4 text-[#9E8B8E]" />
              </button>
              <button
                type="button"
                onClick={() => navigateToProducts('all', 'none')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <span>المنتجات الفرنسية</span>
                <ChevronLeft className="w-4 h-4 text-[#9E8B8E]" />
              </button>
              <button
                type="button"
                onClick={() => navigateToProducts('all', 'new')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <span>أحدث المنتجات</span>
                <ChevronLeft className="w-4 h-4 text-[#9E8B8E]" />
              </button>
              <button
                type="button"
                onClick={() => navigateToProducts('all', 'offers')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <span>العروض</span>
                <ChevronLeft className="w-4 h-4 text-[#9E8B8E]" />
              </button>
              <button
                type="button"
                onClick={navigateAbout}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <span>من نحن</span>
                <ChevronLeft className="w-4 h-4 text-[#9E8B8E]" />
              </button>
              <button
                type="button"
                onClick={() => navigatePolicy('return')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <span>سياسة الاسترجاع والاستبدال</span>
                <ChevronLeft className="w-4 h-4 text-[#9E8B8E]" />
              </button>
              <button
                type="button"
                onClick={() => navigatePolicy('shipping')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <span>سياسة الشحن والتوصيل</span>
                <ChevronLeft className="w-4 h-4 text-[#9E8B8E]" />
              </button>

              <div className="my-3 border-t border-[#EFE8E2]" />

              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setTrackerCode(undefined);
                  setIsTrackerOpen(true);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[#EFE8E2] text-[#7A1C32] cursor-pointer"
              >
                <Truck className="w-5 h-5" />
                <span>متابعة طلب مندوب</span>
              </button>

              <button
                type="button"
                onClick={navigateJobs}
                className="relative overflow-hidden w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] text-white font-extrabold border border-[#E3B75E]/70 shadow-[0_10px_22px_rgba(122,28,50,0.28)] cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Briefcase className="w-5 h-5 text-[#F7DF9C]" />
                  <span>قدّم على وظيفة الآن</span>
                </span>
                <span className="cta-arrow-nudge w-6 h-6 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shrink-0">
                  <ArrowLeft className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSupportOpen(true);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                <span>تواصل معنا عبر واتساب</span>
              </button>
            </nav>
          </aside>
        </div>
      )}

      {/* =========================================================
          MAIN CONTENT
         ========================================================= */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            {/* 1. HERO SECTION (Exact match to Screenshot 8) */}
            <section className="max-w-7xl mx-auto sm:px-6 lg:px-8 sm:pt-4">
              <div
                onTouchStart={(e) => {
                  heroTouchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (heroTouchStartX.current === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? heroTouchStartX.current;
                  const diff = endX - heroTouchStartX.current;
                  heroTouchStartX.current = null;
                  if (Math.abs(diff) < 40) return;
                  if (diff > 0) {
                    setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
                  } else {
                    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
                  }
                }}
                className="relative overflow-hidden sm:rounded-[28px] min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] flex flex-col justify-end shadow-[0_12px_36px_rgba(43,18,22,0.12)] bg-[#22090D]"
              >
                {/* Smooth Crossfade + Gentle Motion Layer Stack for all 9 Hijabi Model Slides */}
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroIndex;
                  return (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      style={{
                        objectPosition: slide.objectPosition || '50% 18%',
                        transitionDuration: isActive ? '4500ms, 900ms' : '900ms, 900ms',
                        transitionProperty: 'transform, opacity',
                        transitionTimingFunction: 'ease-out, ease-in-out',
                      }}
                      className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${
                        isActive ? 'opacity-100 scale-[1.05]' : 'opacity-0 scale-100'
                      }`}
                    />
                  );
                })}
                {/* Scrim ensuring crisp text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15 pointer-events-none" />

                {/* Previous / Next Slide Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="الصورة السابقة"
                  className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 text-white backdrop-blur-sm border border-white/25 items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="الصورة التالية"
                  className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 text-white backdrop-blur-sm border border-white/25 items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="relative z-10 px-5 sm:px-12 pb-8 pt-20 max-w-2xl mx-auto sm:mx-0 text-center sm:text-right flex flex-col items-center sm:items-start">
                  {/* GENAWN / FRENCH BEAUTY & CARE lockup */}
                  <div className="mb-5">
                    <BrandLogo variant="hero" />
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-[1.25] tracking-tight drop-shadow-sm text-balance">
                    {currentSlide.title}
                  </h1>
                  <p className="mt-2.5 text-sm sm:text-lg text-white/90 font-medium">
                    {currentSlide.subtitle}
                  </p>

                  {/* Primary Gold CTA button: تسوقي الآن */}
                  <div className="mt-6 w-full max-w-md space-y-3">
                    <button
                      type="button"
                      onClick={() =>
                        navigateToProducts(currentSlide.targetCategory || 'all', 'none')
                      }
                      className="w-full py-3.5 px-6 rounded-full bg-gradient-to-l from-[#E8C57B] via-[#DFB96E] to-[#CFA252] hover:brightness-105 text-[#231013] font-extrabold text-base shadow-lg transition-all cursor-pointer"
                    >
                      {currentSlide.ctaLabel}
                    </button>

                    {/* Secondary 2-button row: قدّم على وظيفة الآن + شوفي العروض */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <span
                          aria-hidden="true"
                          className="cta-halo pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#E3B75E]"
                        />
                        <button
                          type="button"
                          onClick={navigateJobs}
                          className="cta-breathe relative overflow-hidden w-full h-full py-3 px-3 rounded-2xl bg-gradient-to-l from-[#8F203A] via-[#7A1C32] to-[#4E0F1E] hover:brightness-110 active:scale-[0.98] text-white font-extrabold text-xs sm:text-sm border border-[#E3B75E]/75 shadow-[0_12px_26px_rgba(122,28,50,0.34)] flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                        >
                          <span
                            aria-hidden="true"
                            className="cta-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F7DF9C]/45 to-transparent"
                          />
                          <span className="relative z-10">قدّم على وظيفة الآن</span>
                          <span className="cta-arrow-nudge relative z-10 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#F7DF9C] to-[#C99438] text-[#2B1216] flex items-center justify-center shadow-sm shrink-0">
                            <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigateToProducts('all', 'offers')}
                        className="py-3 px-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/60 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        شوفي العروض
                      </button>
                    </div>
                  </div>

                  {/* 9-bar Carousel Indicators */}
                  <div
                    className="mt-7 flex items-center justify-center sm:justify-start gap-2 w-full"
                    role="tablist"
                    aria-label="شرائح العرض"
                  >
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === heroIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setHeroIndex(idx)}
                          aria-label={`عرض الشريحة ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'w-7 bg-[#E0BA74]'
                              : 'w-2.5 bg-white/45 hover:bg-white/75'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Strip below Hero: متابعة طلب مندوب */}
              <div className="py-6 px-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setTrackerCode(undefined);
                    setIsTrackerOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-white border border-[#E5DBD3] hover:border-[#7A1C32] text-[#7A1C32] font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <Truck className="w-4 h-4 shrink-0" />
                  <span>متابعة طلب مندوب</span>
                </button>
              </div>
            </section>

            {/* Compact Global Presence Section under متابعة طلب مندوب */}
            <GlobalPresenceSection />

            {/* 2. DISCOVER GENAWN SECTION: اكتشفي عالم Genawn */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B1216] text-center mb-6 sm:mb-8">
                اكتشفي عالم Genawn
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    title: 'اكتشفي العناية بالبشرة',
                    image: IMAGES.heroPeony,
                    category: 'skincare' as CategoryKey,
                  },
                  {
                    title: 'اكتشفي العناية بالشعر',
                    image: IMAGES.hairCare,
                    category: 'haircare' as CategoryKey,
                  },
                  {
                    title: 'اكتشفي العناية بالجسم',
                    image: IMAGES.bodyCare,
                    category: 'bodycare' as CategoryKey,
                  },
                ].map((card) => (
                  <div
                    key={card.category}
                    onClick={() => navigateToProducts(card.category, 'none')}
                    className="group relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-[0_6px_22px_rgba(43,18,22,0.08)] cursor-pointer"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col items-end text-right">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white drop-shadow-sm">
                        {card.title}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateToProducts(card.category, 'none');
                        }}
                        className="mt-3 px-7 py-2.5 rounded-full bg-gradient-to-l from-[#E8C57B] to-[#D6AA56] text-[#231013] font-extrabold text-sm shadow-md hover:brightness-105 transition-all cursor-pointer"
                      >
                        تسوقي الآن
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. BEST SELLERS SECTION: منتجات مختارة لكِ (Screenshots 2, 4, 5) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
              <div className="text-center mb-8">
                <div className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#C69948] uppercase">
                  BEST SELLERS
                </div>
                <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold text-[#2B1216]">
                  منتجات مختارة لكِ
                </h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
                {FLAGSHIP_PRODUCTS.slice(0, 8).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onSelectProduct={setSelectedProduct}
                  />
                ))}
              </div>

              <div className="mt-9 text-center">
                <button
                  type="button"
                  onClick={() => navigateToProducts('all', 'none')}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-[#7A1C32] text-[#7A1C32] hover:bg-[#7A1C32] hover:text-white font-extrabold text-sm transition-colors cursor-pointer"
                >
                  عرض المزيد ({ALL_PRODUCTS.length - 8} منتج)
                </button>
                <p className="mt-4 text-xs text-[#7D6B6F]">
                  الأسعار المعروضة والصور توضيحية، وقد تختلف عند تأكيد الطلب.
                </p>
              </div>
            </section>

            {/* 4. CALL CENTER JOB CARD (تحت خانة المنتجات) */}
            <CallCenterJobCard
              onApply={navigateJobs}
              onOpenVideo={() => {
                document
                  .getElementById('job-explainer-video')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            />

            {/* 5. INLINE EGYPTIAN EXPLAINER VIDEO DIRECTLY ON HOME PAGE */}
            <JobExplainerVideoSection onStartApply={navigateJobs} />
          </>
        )}

        {/* =========================================================
            PRODUCTS CATALOG VIEW (/products/) - Screenshots 1, 3, 7, 9, 11
           ========================================================= */}
        {activeView === 'products' && (
          <>
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="text-right space-y-1.5">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#2B1216]">
                {pageHeading}
              </h1>
              <div className="flex items-center gap-2 text-sm sm:text-base text-[#6E5A5E]">
                <FrenchFlag />
                <span>جميع المنتجات فرنسية المنشأ</span>
              </div>
            </div>

            {/* Search Input */}
            <div className="mt-5 relative max-w-2xl">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(24);
                }}
                placeholder="ابحثي عن منتج أو علامة تجارية..."
                className="w-full rounded-full bg-white border border-[#EAE0D7] px-5 py-3.5 pl-12 text-sm sm:text-base text-[#2B1216] placeholder:text-[#9E8B8E] shadow-[0_2px_10px_rgba(43,18,22,0.03)] focus:outline-none focus:border-[#7A1C32]"
              />
              <Search className="w-5 h-5 text-[#6E5A5E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Horizontal Scrollable Category Filter Tabs */}
            <div className="mt-5 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.key && specialFilter === 'none';
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.key);
                      setSpecialFilter('none');
                      setVisibleCount(24);
                    }}
                    className={`whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#7A1C32] text-white shadow-sm'
                        : 'bg-[#F2EBE4] text-[#2B1216] hover:bg-[#E7DDD4]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Product Count Bar */}
            <div className="mt-3 mb-5 flex items-center justify-between text-sm text-[#7D6B6F]">
              <div>
                {specialFilter !== 'none' && (
                  <button
                    type="button"
                    onClick={() => setSpecialFilter('none')}
                    className="text-xs font-semibold text-[#7A1C32] underline cursor-pointer"
                  >
                    عرض كل المنتجات
                  </button>
                )}
              </div>
              <div className="tabular-nums font-medium">
                {filteredProducts.length} منتج
              </div>
            </div>

            {/* Products Grid */}
            {displayedProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-[#EFE8E2] space-y-3 my-6">
                <p className="text-base font-bold text-[#2B1216]">
                  لم يتم العثور على منتجات مطابقة لبحثكِ
                </p>
                <p className="text-sm text-[#6E5A5E]">
                  جربي البحث باسم منتج آخر مثل سيروم الإشراقة أو غسول الوجه من Genawn.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSpecialFilter('none');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#7A1C32] text-white text-sm font-bold cursor-pointer"
                >
                  إعادة ضبط الفلاتر
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onSelectProduct={setSelectedProduct}
                  />
                ))}
              </div>
            )}

            {/* Load More Button + Disclaimer (Exact match to Screenshot 1) */}
            <div className="mt-10 pb-6 text-center space-y-4">
              {remainingCount > 0 && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 24)}
                  className="w-full max-w-md mx-auto py-3.5 px-6 rounded-full border-2 border-[#7A1C32] text-[#7A1C32] hover:bg-[#7A1C32] hover:text-white font-extrabold text-sm sm:text-base transition-colors cursor-pointer block"
                >
                  عرض المزيد ({remainingCount} منتج)
                </button>
              )}

              <p className="text-xs sm:text-sm text-[#7D6B6F]">
                الأسعار المعروضة والصور توضيحية، وقد تختلف عند تأكيد الطلب.
              </p>
            </div>
          </section>

          <CallCenterJobCard
            onApply={navigateJobs}
            onOpenVideo={() => setIsExplainerVideoOpen(true)}
          />
          </>
        )}

        {/* =========================================================
            ABOUT US VIEW (من نحن)
           ========================================================= */}
        {activeView === 'about' && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
            <div className="bg-white rounded-3xl overflow-hidden border border-[#EFE8E2] shadow-sm">
              <div className="aspect-[16/9] w-full relative">
                <img
                  src={IMAGES.heroPeony}
                  alt="Genawn French Beauty & Care"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="absolute bottom-6 right-6 left-6 text-white">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#E0BA74] uppercase">
                    <Sparkles className="w-4 h-4" />
                    <span>FRENCH BEAUTY &amp; CARE</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
                    من نحن — عالم Genawn
                  </h1>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5 text-right">
                <p className="text-base sm:text-lg text-[#2B1216] leading-relaxed font-medium">
                  جمال فرنسي.. عناية تستحقينها. في <span className="font-bold text-[#7A1C32]">Genawn</span> نختار لكِ بعناية فائقة أرقى منتجات العناية بالبشرة والشعر والجسم من أشهر العلامات والمختبرات الفرنسية الموثوقة.
                </p>
                <p className="text-sm sm:text-base text-[#5C494C] leading-relaxed">
                  نلتزم بتوفير أكثر من 300 منتج فرنسي أصلي من مجموعة Genawn للعناية بالبشرة والشعر والجسم مع توصيل سريع لجميع المحافظات وخدمة متابعة طلبات المندوبين.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#EFE8E2] space-y-1.5">
                    <div className="text-xs font-bold text-[#C69948]">فرع الإسكندرية</div>
                    <div className="text-sm font-semibold text-[#2B1216]">
                      117 شارع الكورنيش، بالقرب من شارع ليلى عباس، الإسكندرية.
                    </div>
                    <div className="text-xs text-[#5C494C] tabular-nums">
                      مواعيد العمل: من 10 صباحًا إلى 4 مساءً. · الإجازة: الجمعة والسبت.
                    </div>
                  </div>
                  <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#EFE8E2] space-y-1.5">
                    <div className="text-xs font-bold text-[#C69948]">فرع بني سويف</div>
                    <div className="text-sm font-semibold text-[#2B1216]">
                      79 شارع علي شاهين الرئيسي، بالقرب من شارع ممدوح عمر، بني سويف.
                    </div>
                    <div className="text-xs text-[#5C494C] tabular-nums">
                      مواعيد العمل: من 10 صباحًا إلى 3 مساءً. · الإجازة: الجمعة والسبت.
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF7F2] border border-[#E6D4AA] px-4 py-3 flex items-center gap-2.5 text-sm text-[#2B1216]">
                  <ShieldCheck className="w-4 h-4 text-[#7A1C32] shrink-0" />
                  <span>
                    <strong className="font-extrabold text-[#7A1C32]">رقم ترخيص الاستيراد:</strong>{' '}
                    <span dir="ltr" className="font-extrabold tabular-nums">8379/028800</span>
                  </span>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigateToProducts('all', 'none')}
                    className="px-7 py-3 rounded-full bg-[#7A1C32] hover:bg-[#621527] text-white font-bold text-sm cursor-pointer"
                  >
                    استكشفي المنتجات الفرنسية
                  </button>
                  <button
                    type="button"
                    onClick={navigateJobs}
                    className="px-7 py-3 rounded-full border border-[#7A1C32] text-[#7A1C32] hover:bg-[#FAF0F2] font-bold text-sm cursor-pointer"
                  >
                    انضمي لفريقنا
                  </button>
                  <button
                    type="button"
                    onClick={() => navigatePolicy('return')}
                    className="px-7 py-3 rounded-full border border-[#E5DBD3] text-[#4F3B3F] hover:bg-[#FAF7F2] font-bold text-sm cursor-pointer"
                  >
                    سياسة الاسترجاع والاستبدال
                  </button>
                  <button
                    type="button"
                    onClick={() => navigatePolicy('shipping')}
                    className="px-7 py-3 rounded-full border border-[#E5DBD3] text-[#4F3B3F] hover:bg-[#FAF7F2] font-bold text-sm cursor-pointer"
                  >
                    سياسة الشحن والتوصيل
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================
            RETURN & REFUND POLICY VIEW (سياسة الاسترجاع والاستبدال والشحن)
           ========================================================= */}
        {activeView === 'policy' && (
          <PolicyPage
            initialSection={policySection}
            onBackHome={navigateHome}
            onBrowseProducts={() => navigateToProducts('all', 'none')}
          />
        )}

        {/* =========================================================
            JOBS DETAILS & MULTI-STEP APPLICATION FLOW
           ========================================================= */}
        {activeView === 'jobs' && (
          <JobsPage
            selectedShift={selectedShift}
            onSelectShift={setSelectedShift}
            onApply={() => navigateJobsView('jobs-method')}
          />
        )}

        {activeView === 'jobs-method' && (
          <LineDeliveryMethodPage
            selectedShift={selectedShift}
            onBackToDetails={() => navigateJobsView('jobs')}
            onChooseCompanyPickup={() => navigateJobsView('jobs-hq')}
            onChooseCourier={(speed) => {
              setCourierDraft((prev) => ({ ...prev, shippingSpeed: speed }));
              navigateJobsView('jobs-apply');
            }}
          />
        )}

        {activeView === 'jobs-hq' && (
          <CompanyPickupPage
            selectedShift={selectedShift}
            onBack={() => navigateJobsView('jobs-method')}
            onSwitchToCourier={() => navigateJobsView('jobs-apply')}
          />
        )}

        {activeView === 'jobs-apply' && (
          <CourierApplicationPage
            draft={courierDraft}
            onChangeDraft={setCourierDraft}
            onBack={() => navigateJobsView('jobs-method')}
            onProceedToPayment={() => navigateJobsView('jobs-payment')}
          />
        )}

        {activeView === 'jobs-payment' && (
          <PaymentConfirmationPage
            selectedShift={selectedShift}
            draft={courierDraft}
            onChangeShippingSpeed={(speed) =>
              setCourierDraft((prev) => ({ ...prev, shippingSpeed: speed }))
            }
            onBackToForm={() => navigateJobsView('jobs-apply')}
            onReturnHome={navigateHome}
            onOrderRegistered={(order) => setPlacedOrders((prev) => [order, ...prev])}
            onOpenTracker={(code) => {
              setTrackerCode(code);
              setIsTrackerOpen(true);
            }}
          />
        )}
      </main>

      {/* =========================================================
          FOOTER (Exact match to Screenshots 1 & 10, hidden on Jobs flow)
         ========================================================= */}
      {!activeView.startsWith('jobs') && (
      <footer className="bg-[#2B0C11] text-white mt-auto">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand Summary */}
            <div className="space-y-4">
              <BrandLogo variant="footer" />
              <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-sm">
                جمال فرنسي.. عناية تستحقينها. نختار لكِ منتجات العناية بالبشرة والشعر والجسم من أشهر العلامات الفرنسية.
              </p>
            </div>

            {/* Sections (الأقسام) */}
            <div>
              <h3 className="text-lg font-extrabold text-[#D8B064] mb-4">الأقسام</h3>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm text-white/85">
                <button
                  type="button"
                  onClick={navigateHome}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  الرئيسية
                </button>
                <button
                  type="button"
                  onClick={() => navigateToProducts('all', 'none')}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  المنتجات
                </button>
                <button
                  type="button"
                  onClick={() => navigateToProducts('all', 'new')}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  أحدث المنتجات
                </button>
                <button
                  type="button"
                  onClick={() => navigateToProducts('all', 'offers')}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  العروض
                </button>
                <button
                  type="button"
                  onClick={navigateAbout}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  من نحن
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTrackerCode(undefined);
                    setIsTrackerOpen(true);
                  }}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  متابعة طلب مندوب
                </button>
                <button
                  type="button"
                  onClick={navigateJobs}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  وظائف
                </button>
                <button
                  type="button"
                  onClick={() => setIsSupportOpen(true)}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer"
                >
                  تواصل معنا
                </button>
                <button
                  type="button"
                  onClick={() => navigatePolicy('return')}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer col-span-2"
                >
                  سياسة الاسترجاع والاستبدال واسترداد الأموال
                </button>
                <button
                  type="button"
                  onClick={() => navigatePolicy('shipping')}
                  className="text-right hover:text-[#E0BA74] transition-colors cursor-pointer col-span-2"
                >
                  سياسة الشحن والتوصيل – Genawn
                </button>
              </div>
            </div>

            {/* Contact Us (تواصل معنا) */}
            <div>
              <h3 className="text-lg font-extrabold text-[#D8B064] mb-4">تواصل معنا</h3>
              <ul className="space-y-3.5 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#D8B064] shrink-0 mt-1" />
                  <a
                    href="mailto:contact@genawn.fr"
                    dir="ltr"
                    className="hover:text-[#E0BA74] transition-colors"
                  >
                    contact@genawn.fr
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D8B064] shrink-0 mt-1" />
                  <div className="leading-relaxed space-y-1">
                    <div>
                      <strong className="text-[#E0BA74]">فرع الإسكندرية:</strong>{' '}
                      117 شارع الكورنيش، بالقرب من شارع ليلى عباس، الإسكندرية.
                    </div>
                    <div className="text-xs text-white/70 tabular-nums">
                      مواعيد العمل: من 10 صباحًا إلى 4 مساءً · الإجازة: الجمعة والسبت.
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D8B064] shrink-0 mt-1" />
                  <div className="leading-relaxed space-y-1">
                    <div>
                      <strong className="text-[#E0BA74]">فرع بني سويف:</strong>{' '}
                      79 شارع علي شاهين الرئيسي، بالقرب من شارع ممدوح عمر، بني سويف.
                    </div>
                    <div className="text-xs text-white/70 tabular-nums">
                      مواعيد العمل: من 10 صباحًا إلى 3 مساءً · الإجازة: الجمعة والسبت.
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D8B064] shrink-0 mt-1" />
                  <div className="leading-relaxed">
                    <strong className="text-[#E0BA74]">رقم ترخيص الاستيراد:</strong>{' '}
                    <span dir="ltr" className="font-bold text-white tabular-nums">
                      8379/028800
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* WhatsApp Contact Bar */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-4">
            <span className="text-sm font-bold text-white/90">تواصل معنا عبر واتساب</span>
            <button
              type="button"
              onClick={() => setIsSupportOpen(true)}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-[0.98] text-white font-extrabold text-sm shadow-[0_8px_22px_rgba(37,211,102,0.32)] transition-all cursor-pointer"
              aria-label="واتساب"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>واتساب</span>
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#23080D] py-4 px-4 text-center text-xs sm:text-sm text-white/60">
          Genawn - French Beauty &amp; Care 2026 ©
        </div>
      </footer>
      )}

      {/* Toast feedback */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#2B0C11] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full shadow-xl border border-[#D8B064]/40 flex items-center gap-2 whitespace-nowrap"
        >
          <ShoppingBag className="w-4 h-4 text-[#E0BA74]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderPlaced={(order) => setPlacedOrders((prev) => [order, ...prev])}
        onOpenTracker={(code) => {
          setTrackerCode(code);
          setIsTrackerOpen(true);
        }}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <DelegateTrackerModal
        isOpen={isTrackerOpen}
        initialCode={trackerCode}
        orders={placedOrders}
        onClose={() => setIsTrackerOpen(false)}
      />

      <JobApplicationModal
        isOpen={isJobsOpen}
        selectedShift={selectedShift}
        onClose={() => setIsJobsOpen(false)}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      <JobExplainerVideoModal
        isOpen={isExplainerVideoOpen}
        onClose={() => setIsExplainerVideoOpen(false)}
        onStartApply={() => {
          if (activeView === 'jobs') {
            navigateJobsView('jobs-method');
          } else {
            navigateJobs();
          }
        }}
      />
    </div>
  );
}
