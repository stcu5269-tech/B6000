export type CategoryKey =
  | 'all'
  | 'skincare'
  | 'haircare'
  | 'bodycare'
  | 'sunprotection'
  | 'bathbody';

export type VisualStyle =
  | { type: 'photo'; src: string }
  | {
      type: 'studio';
      variant:
        | 'cream-jar-gold'
        | 'cream-jar-silk'
        | 'tube-travertine'
        | 'sun-fluid'
        | 'thermal-spray'
        | 'oil-elixir';
    };

export interface Product {
  id: string;
  brand: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryKey, 'all'>;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  size: string;
  description: string;
  visual: VisualStyle;
}

export const IMAGES = {
  heroPeony: '/src/assets/images/hero_genawn_v2_1796956106268.jpg',
  bodyCare: '/src/assets/images/category_body_v2_1796956106653.jpg',
  hairCare: '/src/assets/images/category_hair_v2_1796956106267.jpg',
  greenCleanser: '/src/assets/images/product_green_v2_1796956107620.jpg',
  pinkGel: '/src/assets/images/product_pink_v2_1796956107368.jpg',
  serumDropper: '/src/assets/images/product_serum_v2_1796956110191.jpg',
  jarGold: '/src/assets/images/product_jar_gold_1796956272380.jpg',
  jarSilk: '/src/assets/images/product_jar_silk_1796956274403.jpg',
  tubeTravertine: '/src/assets/images/product_tube_travertine_1796956275226.jpg',
  sunscreenGold: '/src/assets/images/product_sunscreen_gold_1796956275280.jpg',
  thermalMist: '/src/assets/images/product_thermal_mist_1796956275265.jpg',
  bathElixir: '/src/assets/images/product_bath_elixir_1796956275742.jpg',
  eyeCreamEmerald: '/src/assets/images/prod_eye_cream_emerald_1796960734143.jpg',
  hairAmpoulesBox: '/src/assets/images/prod_hair_ampoules_box_1796960734112.jpg',
  roseTonerBottle: '/src/assets/images/prod_rose_toner_bottle_1796960734372.jpg',
  bodyScrubTerracotta: '/src/assets/images/prod_body_scrub_terracotta_1796960734916.jpg',
  lipBalmTrio: '/src/assets/images/prod_lip_balm_trio_1796960735231.jpg',
  vitaminCAmber: '/src/assets/images/prod_vitamin_c_amber_1796960735263.jpg',
  arabBeautyBurgundy: '/src/assets/images/arab_beauty_burgundy_1797296577145.jpg',
  arabBeautyPearl: '/src/assets/images/arab_beauty_pearl_1797296577485.jpg',
  arabBeautyCobalt: '/src/assets/images/arab_beauty_cobalt_1797296578772.jpg',
  arabBeautyCaramel: '/src/assets/images/arab_beauty_caramel_1797296579087.jpg',
  arabBeautyPistachio: '/src/assets/images/arab_beauty_pistachio_1797296581040.jpg',
  arabBeautyNoir: '/src/assets/images/arab_beauty_noir_1797296579973.jpg',
  arabHijabNavy: '/src/assets/images/arab_hijab_navy_1796960519168.jpg',
  arabHijabOlive: '/src/assets/images/arab_hijab_olive_1796960520988.jpg',
  arabHijabTerracotta: '/src/assets/images/arab_hijab_terracotta_1796960519993.jpg',
} as const;

export const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'الكل' },
  { key: 'skincare', label: 'العناية بالبشرة (Skin Care)' },
  { key: 'haircare', label: 'العناية بالشعر (Hair Care)' },
  { key: 'bodycare', label: 'العناية بالجسم (Body Care)' },
  { key: 'sunprotection', label: 'واقيات الشمس (Sun Protection)' },
  { key: 'bathbody', label: 'منتجات الاستحمام والنظافة الشخصية (Bath & Body)' },
];

export interface HeroSlide {
  id: number;
  image: string;
  objectPosition?: string;
  scaleClass?: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetCategory?: CategoryKey;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: '/assets/aistudio/file_000000005654820a923998eb54d698e9_9a4622b9.png',
    objectPosition: '50% 50%',
    title: 'جمال عربي أصيل.. وعناية فاخرة',
    subtitle: 'مجموعة متكاملة للعناية بالبشرة والشعر تمنحكِ نضارة كل يوم',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'all',
  },
  {
    id: 2,
    image: '/assets/aistudio/file_00000000e8648210bd96720dcbe34043_1f5827c8.png',
    objectPosition: '50% 18%',
    title: 'جمال طبيعي.. بثقة أكبر',
    subtitle: 'شامبو وكريمات مغذية لقوة ولمعان طبيعي لشعركِ وبشرتكِ',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'haircare',
  },
  {
    id: 3,
    image: '/assets/aistudio/file_0000000014e4820a83c14b4643ae55b7_ba37cc1a.png',
    objectPosition: '50% 18%',
    title: 'نعومة وترطيب يدوم طوال اليوم',
    subtitle: 'لوشن الجسم والترطيب العميق لبشرة ناعمة ومشرقة',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'bodycare',
  },
  {
    id: 4,
    image: '/assets/aistudio/file_00000000c3a0820a860595ca0848d858_2c561cbc.png',
    objectPosition: '50% 22%',
    title: 'جمالكِ.. ثقة أكبر كل يوم',
    subtitle: 'اختيارات متكاملة للعناية بالشعر والجسم بتركيبات لطيفة',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'all',
  },
  {
    id: 5,
    image: '/assets/aistudio/file_0000000034108210972df0109d4220c9_6880df57.png',
    objectPosition: '50% 50%',
    title: 'نقاء طبيعي لبشرة متوازنة',
    subtitle: 'غسول الوجه وسيروم النضارة وكريمات الترطيب اليومي',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'skincare',
  },
  {
    id: 6,
    image: '/assets/aistudio/file_00000000fbd88210b00997a0f0e720e0_8fba9f0f.png',
    objectPosition: '50% 18%',
    title: 'عناية يومية تمنحكِ الثقة والجمال',
    subtitle: 'لوشن مرطب وشامبو وبلسم لجمال طبيعي يدوم طويلًا',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'bodycare',
  },
  {
    id: 7,
    image: '/assets/aistudio/file_00000000da308210b89b3c97a3753ee0_b843509c.png',
    objectPosition: '50% 30%',
    title: 'ثقة عميلاتنا سر نجاحنا',
    subtitle: 'تشكيلة واسعة من منتجات العناية بالبشرة والشعر لجميع الاحتياجات',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'all',
  },
  {
    id: 8,
    image: '/assets/aistudio/file_00000000fb24820a8bcdcbd5054e52f9_1068dbf6.png',
    objectPosition: '50% 50%',
    title: 'إشراقة متجددة كل صباح',
    subtitle: 'كريم الترطيب وسيروم مقاومة التجاعيد لبشرة أكثر شبابًا',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'skincare',
  },
  {
    id: 9,
    image: '/assets/aistudio/file_000000007570820a9a02d93a47ac0222_14a15606.png',
    objectPosition: '50% 50%',
    title: 'إصلاح وتغذية متكاملة للشعر والبشرة',
    subtitle: 'ماسك الشعر والشامبو والسيروم الفاخر لعناية صالونية في منزلكِ',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'haircare',
  },
];

export const FLAGSHIP_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    brand: 'GENAWN',
    name: 'ماء ميسيلار Genawn لتنظيف البشرة',
    subtitle: 'منتجات تنظيف البشرة · فرنسا',
    category: 'skincare',
    price: 780,
    isNew: true,
    isBestSeller: true,
    size: '500 مل',
    description:
      'ماء ميسيلار لطيف من Genawn مصمم خصيصاً للبشرة الحساسة، يزيل المكياج والشوائب بفعالية دون الحاجة للشطف مع الحفاظ على توازن البشرة الطبيعي.',
    visual: { type: 'photo', src: IMAGES.greenCleanser },
  },
  {
    id: 'prod-2',
    brand: 'GENAWN',
    name: 'جل منظف رغوي Genawn Pureté',
    subtitle: 'غسول الوجه · فرنسا',
    category: 'skincare',
    price: 950,
    originalPrice: 1150,
    discountPercent: 17,
    isBestSeller: true,
    size: '400 مل',
    description:
      'جل رغوي منقٍ من Genawn للبشرة الدهنية والمختلطة والمعرضة للشوائب، ينظف المسام بلطف ويزيل الإفرازات الزائدة بالمياه الحرارية الفرنسية.',
    visual: { type: 'photo', src: IMAGES.pinkGel },
  },
  {
    id: 'prod-3',
    brand: 'GENAWN',
    name: 'سيروم الإشراقة Genawn Éclat',
    subtitle: 'سيروم الوجه · فرنسا',
    category: 'skincare',
    price: 2400,
    isNew: true,
    isBestSeller: true,
    size: '30 مل',
    description:
      'سيروم فرنسي فاخر من Genawn لتوحيد لون البشرة وتقليل البقع الداكنة ومنحكِ إشراقة طبيعية فورية.',
    visual: { type: 'photo', src: IMAGES.serumDropper },
  },
  {
    id: 'prod-4',
    brand: 'GENAWN',
    name: 'كريم مرمم Genawn Réparateur',
    subtitle: 'منتجات البشرة الحساسة · فرنسا',
    category: 'skincare',
    price: 720,
    originalPrice: 850,
    discountPercent: 15,
    isBestSeller: true,
    size: '100 مل',
    description:
      'كريم مهدئ ومرمم متعدد الاستخدامات من Genawn للبشرة المتهيجة والحساسة، يعزز تجدد البشرة بفضل تركيبة المياه الحرارية الفرنسية.',
    visual: { type: 'photo', src: IMAGES.jarGold },
  },
  {
    id: 'prod-5',
    brand: 'GENAWN',
    name: 'كريم مرطب Genawn Hydratation',
    subtitle: 'كريمات ترطيب البشرة · فرنسا',
    category: 'skincare',
    price: 1080,
    isNew: true,
    isBestSeller: true,
    size: '50 مل',
    description:
      'كريم غني بحمض الهيالورونيك والمياه المعدنية من Genawn يمنح البشرة ترطيباً مكثفاً لمدة 48 ساعة وملمساً ناعماً حريرياً.',
    visual: { type: 'photo', src: IMAGES.jarSilk },
  },
  {
    id: 'prod-6',
    brand: 'GENAWN',
    name: 'بلسم مهدئ Genawn Apaisant',
    subtitle: 'العناية بالبشرة الحساسة · فرنسا',
    category: 'skincare',
    price: 680,
    originalPrice: 800,
    discountPercent: 15,
    isBestSeller: true,
    size: '40 مل',
    description:
      'بلسم عازل ومجدد لحاجز البشرة من Genawn بالمياه الحرارية والزنك، مثالي لحماية المناطق الجافة والمتحسسة.',
    visual: { type: 'photo', src: IMAGES.tubeTravertine },
  },
  {
    id: 'prod-7',
    brand: 'GENAWN',
    name: 'زيت التجميل الجاف Genawn Élixir',
    subtitle: 'العناية بالجسم والشعر · فرنسا',
    category: 'bodycare',
    price: 1850,
    isNew: true,
    isBestSeller: true,
    size: '100 مل',
    description:
      'الزيت الفرنسي الفاخر من Genawn بـ 7 زيوت نباتية ثمينة لتغذية وتنعيم الوجه والجسم والشعر بلمسة حريرية غير دهنية.',
    visual: { type: 'photo', src: IMAGES.bodyCare },
  },
  {
    id: 'prod-8',
    brand: 'GENAWN',
    name: 'شامبو مقوي Genawn بالكينين وفيتامين B',
    subtitle: 'العناية بالشعر · فرنسا',
    category: 'haircare',
    price: 790,
    originalPrice: 920,
    discountPercent: 14,
    isBestSeller: true,
    size: '400 مل',
    description:
      'شامبو نباتي فرنسي من Genawn يقوي بصيلات الشعر ويقلل التساقط ويمنح الشعر كثافة وحيوية طبيعية.',
    visual: { type: 'photo', src: IMAGES.hairCare },
  },
  {
    id: 'prod-9',
    brand: 'GENAWN',
    name: 'واقي شمس سائل Genawn SPF50+',
    subtitle: 'حماية من الشمس · فرنسا',
    category: 'sunprotection',
    price: 1120,
    isNew: true,
    size: '50 مل',
    description:
      'حماية فائقة SPF50+ من Genawn ضد الأشعة فوق البنفسجية الطويلة والقصيرة بقوام سائل خفيف سريع الامتصاص.',
    visual: { type: 'photo', src: IMAGES.sunscreenGold },
  },
  {
    id: 'prod-10',
    brand: 'GENAWN',
    name: 'زيت استحمام مرطب Genawn Douceur',
    subtitle: 'الاستحمام والترطيب · فرنسا',
    category: 'bathbody',
    price: 1290,
    originalPrice: 1500,
    discountPercent: 14,
    size: '1000 مل',
    description:
      'زيت استحمام مرطب ومهدئ من Genawn يدوم 24 ساعة، ينظف بلطف ويترك البشرة ناعمة دون جفاف.',
    visual: { type: 'photo', src: IMAGES.bathElixir },
  },
  {
    id: 'prod-11',
    brand: 'GENAWN',
    name: 'سيروم تكثيف وتقوية الشعر Genawn',
    subtitle: 'علاج تساقط الشعر · فرنسا',
    category: 'haircare',
    price: 2150,
    isNew: true,
    size: '8 × 5.5 مل',
    description:
      'أمبولات علاجية فرنسية مركزة من Genawn لتنشيط فروة الرأس وتحفيز نمو شعر أكثر كثافة وقوة.',
    visual: { type: 'photo', src: IMAGES.hairAmpoulesBox },
  },
  {
    id: 'prod-12',
    brand: 'GENAWN',
    name: 'واقي شمس مخملي Genawn Velours',
    subtitle: 'واقي شمس كريمي · فرنسا',
    category: 'sunprotection',
    price: 980,
    originalPrice: 1150,
    discountPercent: 15,
    size: '50 مل',
    description:
      'كريم حماية من الشمس من Genawn بملمس مخملي يوحد مظهر البشرة ويحميها بعامل SPF50+.',
    visual: { type: 'photo', src: IMAGES.thermalMist },
  },
];

const ALL_PRODUCT_IMAGES: string[] = [
  IMAGES.eyeCreamEmerald,
  IMAGES.vitaminCAmber,
  IMAGES.roseTonerBottle,
  IMAGES.bodyScrubTerracotta,
  IMAGES.lipBalmTrio,
  IMAGES.hairAmpoulesBox,
  IMAGES.jarGold,
  IMAGES.pinkGel,
  IMAGES.greenCleanser,
  IMAGES.serumDropper,
  IMAGES.jarSilk,
  IMAGES.tubeTravertine,
  IMAGES.sunscreenGold,
  IMAGES.thermalMist,
  IMAGES.bathElixir,
  IMAGES.bodyCare,
  IMAGES.hairCare,
];

const EXTRA_CATALOG_BLUEPRINTS: Array<{
  brand: string;
  items: Array<{ name: string; image: string }>;
  category: Exclude<CategoryKey, 'all'>;
  subtitle: string;
  basePrice: number;
}> = [
  {
    brand: 'GENAWN',
    items: [
      { name: 'كريم العناية بمحيط العين Genawn', image: IMAGES.eyeCreamEmerald },
      { name: 'تونر ماء الورد المنعش Genawn', image: IMAGES.roseTonerBottle },
      { name: 'سيروم فيتامين سي المركز Genawn', image: IMAGES.vitaminCAmber },
      { name: 'بلسم الشفاه المغذي Genawn', image: IMAGES.lipBalmTrio },
      { name: 'جل غسول منقٍ للمسام Genawn', image: IMAGES.greenCleanser },
    ],
    category: 'skincare',
    subtitle: 'العناية بالبشرة · فرنسا',
    basePrice: 820,
  },
  {
    brand: 'GENAWN',
    items: [
      { name: 'سيروم الهيالورونيك المكثف Genawn', image: IMAGES.serumDropper },
      { name: 'كريم مرطب يومي لطيف Genawn', image: IMAGES.jarSilk },
      { name: 'غسول كريمي للبشرة الجافة Genawn', image: IMAGES.pinkGel },
      { name: 'كريم ترطيب البشرة الحساسة Genawn', image: IMAGES.jarGold },
      { name: 'لوشن مرطب ومهدئ للوجه Genawn', image: IMAGES.tubeTravertine },
    ],
    category: 'skincare',
    subtitle: 'مختبرات فرنسية · فرنسا',
    basePrice: 1350,
  },
  {
    brand: 'GENAWN',
    items: [
      { name: 'إكسير النضارة والجمال Genawn', image: IMAGES.vitaminCAmber },
      { name: 'كريم ليلي لتجديد البشرة Genawn', image: IMAGES.jarGold },
      { name: 'مقشر الوجه اللطيف Genawn', image: IMAGES.bodyScrubTerracotta },
      { name: 'سيروم تفتيح البقع الداكنة Genawn', image: IMAGES.eyeCreamEmerald },
      { name: 'رغوة تنظيف الوجه اللطيفة Genawn', image: IMAGES.roseTonerBottle },
    ],
    category: 'skincare',
    subtitle: 'عناية نباتية فاخرة · فرنسا',
    basePrice: 1620,
  },
  {
    brand: 'GENAWN',
    items: [
      { name: 'رذاذ المياه الحرارية المنعش Genawn', image: IMAGES.thermalMist },
      { name: 'واقي شمس للبشرة الحساسة SPF50+ Genawn', image: IMAGES.sunscreenGold },
      { name: 'بخاخ حماية من الشمس خفيف Genawn', image: IMAGES.roseTonerBottle },
      { name: 'لوشن بعد التعرض للشمس Genawn', image: IMAGES.tubeTravertine },
      { name: 'كريم واقٍ مضاد للأكسدة Genawn', image: IMAGES.jarSilk },
    ],
    category: 'sunprotection',
    subtitle: 'المياه الحرارية · فرنسا',
    basePrice: 760,
  },
  {
    brand: 'GENAWN',
    items: [
      { name: 'سيروم تقوية بصيلات الشعر Genawn', image: IMAGES.hairAmpoulesBox },
      { name: 'شامبو التغذية المكثفة للشعر الجاف Genawn', image: IMAGES.hairCare },
      { name: 'بلسم الشوفان المنعم للشعر Genawn', image: IMAGES.pinkGel },
      { name: 'ماسك الزبدة النباتية للشعر Genawn', image: IMAGES.jarGold },
      { name: 'شامبو الإشراقة واللمعان Genawn', image: IMAGES.bathElixir },
    ],
    category: 'haircare',
    subtitle: 'العناية النباتية بالشعر · فرنسا',
    basePrice: 890,
  },
  {
    brand: 'GENAWN',
    items: [
      { name: 'مقشر الجسم بالسكر والزيوت Genawn', image: IMAGES.bodyScrubTerracotta },
      { name: 'زيت الجسم الذهبي المعطر Genawn', image: IMAGES.bathElixir },
      { name: 'لوشن الجسم الحريري Genawn', image: IMAGES.bodyCare },
      { name: 'كريم الجسم المرطب بالعسل Genawn', image: IMAGES.lipBalmTrio },
      { name: 'زبدة الجسم المغذية الفاخرة Genawn', image: IMAGES.jarSilk },
    ],
    category: 'bodycare',
    subtitle: 'رفاهية العناية بالجسم · فرنسا',
    basePrice: 1180,
  },
  {
    brand: 'GENAWN',
    items: [
      { name: 'زيت التنظيف والاستحمام Genawn', image: IMAGES.bathElixir },
      { name: 'مقشر الاستحمام بالعسل Genawn', image: IMAGES.bodyScrubTerracotta },
      { name: 'مزيل عرق لطيف خالٍ من الكحول Genawn', image: IMAGES.tubeTravertine },
      { name: 'جل استحمام منعش بزهور البرتقال Genawn', image: IMAGES.greenCleanser },
      { name: 'كريم اليدين المرمم Genawn', image: IMAGES.lipBalmTrio },
    ],
    category: 'bathbody',
    subtitle: 'النظافة الشخصية والترطيب · فرنسا',
    basePrice: 690,
  },
  {
    brand: 'GENAWN',
    items: [
      { name: 'ماسك الطين الوردي لتنقية البشرة Genawn', image: IMAGES.pinkGel },
      { name: 'معزز الترطيب اليومي Genawn', image: IMAGES.jarSilk },
      { name: 'كريم الكولاجين النهاري Genawn', image: IMAGES.eyeCreamEmerald },
      { name: 'كريم الليل المرمم للخلايا Genawn', image: IMAGES.jarGold },
      { name: 'لوشن الحماية المتكاملة Genawn', image: IMAGES.roseTonerBottle },
    ],
    category: 'skincare',
    subtitle: 'عناية متطورة · فرنسا',
    basePrice: 1240,
  },
];

function buildFullCatalog(): Product[] {
  const catalog: Product[] = [...FLAGSHIP_PRODUCTS];
  let idx = 13;
  let roundCounter = 0;

  while (catalog.length < 304) {
    for (let itemSlot = 0; itemSlot < 5 && catalog.length < 304; itemSlot++) {
      for (const group of EXTRA_CATALOG_BLUEPRINTS) {
        if (catalog.length >= 304) break;
        const item = group.items[(itemSlot + roundCounter) % group.items.length];
        const round = Math.floor(idx / 40) + 1;
        const sizes = ['30 مل', '50 مل', '100 مل', '200 مل', '400 مل'];
        const size = sizes[(idx + itemSlot) % sizes.length];
        const priceStep = ((idx * 35) % 420) - 100;
        const price = Math.max(450, Math.round((group.basePrice + priceStep) / 10) * 10);
        const hasDiscount = idx % 3 === 0;
        const discountPercent = hasDiscount ? [10, 12, 15, 17, 20][idx % 5] : undefined;
        const originalPrice = discountPercent
          ? Math.round(price / (1 - discountPercent / 100) / 10) * 10
          : undefined;
        const isNew = !hasDiscount && idx % 2 === 0;

        // Guarantee no consecutive items globally OR in the same category share the same image
        const prevGlobal = catalog[catalog.length - 1];
        const prevInCategory = [...catalog]
          .reverse()
          .find((p) => p.category === group.category);
        const prevGlobalSrc = prevGlobal?.visual.type === 'photo' ? prevGlobal.visual.src : '';
        const prevCatSrc =
          prevInCategory?.visual.type === 'photo' ? prevInCategory.visual.src : '';

        let chosenImage =
          roundCounter === 0
            ? item.image
            : ALL_PRODUCT_IMAGES[(idx + roundCounter * 3 + itemSlot) % ALL_PRODUCT_IMAGES.length];

        if (chosenImage === prevGlobalSrc || chosenImage === prevCatSrc) {
          const alt = ALL_PRODUCT_IMAGES.find(
            (img) => img !== prevGlobalSrc && img !== prevCatSrc
          );
          if (alt) chosenImage = alt;
        }

        catalog.push({
          id: `prod-${idx}`,
          brand: group.brand,
          name: round > 1 ? `${item.name} (${size})` : item.name,
          subtitle: group.subtitle,
          category: group.category,
          price,
          originalPrice,
          discountPercent,
          isNew,
          size,
          description: `${item.name} من مجموعة ${group.brand} الفرنسية الأصلية. تركيبة مختبرة جلدياً تمنحكِ عناية فائقة ونتائج ملموسة.`,
          visual: { type: 'photo', src: chosenImage },
        });
        idx++;
      }
    }
    roundCounter++;
  }
  return catalog;
}

export const ALL_PRODUCTS: Product[] = buildFullCatalog();

export function formatArabicPrice(amount: number): string {
  return `${amount.toLocaleString('ar-EG')} ج.م`;
}

export function formatArabicNumber(n: number): string {
  return n.toLocaleString('en-US');
}
