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
  heroHijabBurgundy: '/src/assets/images/hijab_model_burgundy_1796956529609.jpg',
  heroHijabCocoa: '/src/assets/images/hijab_model_cocoa_1796956530283.jpg',
  heroHijabCaramel: '/src/assets/images/hijab_model_caramel_1796956531022.jpg',
  heroArabEmerald: '/src/assets/images/arab_hijab_emerald_1796960518974.jpg',
  heroArabNavy: '/src/assets/images/arab_hijab_navy_1796960519168.jpg',
  heroArabTerracotta: '/src/assets/images/arab_hijab_terracotta_1796960519993.jpg',
  heroArabLavender: '/src/assets/images/arab_hijab_lavender_1796960520523.jpg',
  heroArabOlive: '/src/assets/images/arab_hijab_olive_1796960520988.jpg',
  heroArabRosewood: '/src/assets/images/arab_hijab_rosewood_1796960521423.jpg',
  heroProdMicellar: '/src/assets/images/hero_prod_skincare_micellar_1797090371159.jpg',
  heroProdSerumGlow: '/src/assets/images/hero_prod_serum_glow_1797090371824.jpg',
  heroProdSunProtection: '/src/assets/images/hero_prod_sun_protection_1797090371949.jpg',
  heroProdThermal: '/src/assets/images/hero_prod_thermal_hydration_1797090373401.jpg',
  heroProdSensitive: '/src/assets/images/hero_prod_sensitive_botanical_1797090371281.jpg',
  heroProdBathRitual: '/src/assets/images/hero_prod_bath_ritual_1797090372484.jpg',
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
    image: IMAGES.heroPeony,
    objectPosition: '50% 50%',
    title: 'جمال فرنسي.. عناية تستحقينها',
    subtitle: 'أرقى منتجات العناية بالبشرة من فرنسا',
    ctaLabel: 'تسوقي الآن',
  },
  {
    id: 2,
    image: IMAGES.heroProdMicellar,
    objectPosition: '50% 50%',
    title: 'نقاء طبيعي لبشرة متوازنة',
    subtitle: 'غسولات وماء ميسيلار Genawn الموصى به طبياً',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'skincare',
  },
  {
    id: 3,
    image: IMAGES.heroProdSerumGlow,
    objectPosition: '50% 50%',
    title: 'إشراقة باريسية كل صباح',
    subtitle: 'سيرومات Genawn الفرنسية لتفتيح ونضارة البشرة',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'skincare',
  },
  {
    id: 4,
    image: IMAGES.bodyCare,
    objectPosition: '50% 50%',
    title: 'نعومة وترطيب يدوم طوال اليوم',
    subtitle: 'زيوت ومجموعات Genawn للعناية بالجسم',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'bodycare',
  },
  {
    id: 5,
    image: IMAGES.hairCare,
    objectPosition: '50% 50%',
    title: 'قوة ولمعان طبيعي لشعركِ',
    subtitle: 'مجموعة Genawn النباتية لتغذية وتقوية الشعر',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'haircare',
  },
  {
    id: 6,
    image: IMAGES.heroProdSensitive,
    objectPosition: '50% 50%',
    title: 'تنظيف لطيف لبشرة صافية',
    subtitle: 'تركيبة Genawn اللطيفة للبشرة الحساسة والمختلطة',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'skincare',
  },
  {
    id: 7,
    image: IMAGES.heroProdThermal,
    objectPosition: '50% 50%',
    title: 'انتعاش وترطيب بالمياه الحرارية',
    subtitle: 'بخاخات وكريمات Genawn لحماية حاجز البشرة',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'skincare',
  },
  {
    id: 8,
    image: IMAGES.heroProdSunProtection,
    objectPosition: '50% 50%',
    title: 'حماية متكاملة من أشعة الشمس',
    subtitle: 'واقيات شمس Genawn خفيفة بدون أثر دهني',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'sunprotection',
  },
  {
    id: 9,
    image: IMAGES.heroProdBathRitual,
    objectPosition: '50% 50%',
    title: 'طقوس استحمام فاخرة في منزلك',
    subtitle: 'زيوت ومستحضرات الاستحمام والعناية بالجسم من Genawn',
    ctaLabel: 'تسوقي الآن',
    targetCategory: 'bathbody',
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
