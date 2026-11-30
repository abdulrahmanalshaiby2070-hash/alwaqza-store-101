import { collection, getDocs, doc, writeBatch } from 'firebase/firestore';
import { db, auth, ADMIN_EMAIL, logFirestoreError, getFriendlyFirestoreErrorMessage, OperationType } from './firebase';
import { Category, Product, Banner, StoreSettings, DeliveryZone, Coupon } from '../types';
import { CATEGORY_DEFAULT_IMAGES, MAIN_CATEGORIES_BLUEPRINT } from './categoryHelpers';

export const INITIAL_CATEGORIES: Category[] = MAIN_CATEGORIES_BLUEPRINT;

export const INITIAL_BANNERS: Omit<Banner, 'id'>[] = [
  {
    title: 'خدمة «اخترها… ونحن نوصلها!»',
    subtitle: 'وجدت منتجاً في أي موقع خارجي (أمازون، علي إكسبرس، نون)؟ أرسل الرابط وسنوفره لك ونوصله لباب بيتك!',
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80',
    linkType: 'request_link',
    badge: 'خدمة حصرية',
    active: true,
    order: 1,
  },
  {
    title: 'تخفيضات الموسم الكبرى بمتجر الوقزة',
    subtitle: 'خصومات تصل إلى 45% على أحدث الهواتف الذكية والأجهزة المنزلية مع توصيل سريع لجميع المناطق.',
    imageUrl: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1200&q=80',
    linkType: 'category',
    badge: 'عروض حصرية',
    active: true,
    order: 2,
  },
  {
    title: 'اختيارك أسهل… ووصولك أسرع',
    subtitle: 'تسوق أفضل الساعات والإكسسوارات الأصلية مع ضمان الجودة وخيارات دفع مريحة عند الاستلام.',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    linkType: 'category',
    badge: 'ضمان الوقزة',
    active: true,
    order: 3,
  },
];

export const INITIAL_PRODUCTS: Omit<Product, 'id'>[] = [
  {
    name: 'ساعة يد ذكية ألترا بريميوم مقاومة للماء مع شاشة AMOLED',
    description: 'ساعة ذكية متطورة تدعم تتبع اللياقة البدنية، قياس النبض ونسبة الأكسجين، مع بطارية تدوم حتى 14 يوماً وسوار سيليكون مريح مقاوم للتعرق.',
    price: 38,
    originalPrice: 55,
    costPrice: 24,
    discountPercentage: 30,
    categoryId: 'main-electronics',
    categoryName: 'قسم الإلكترونيات',
    mainCategoryId: 'main-electronics',
    subcategoryId: 'sub-elec-watches',
    subcategoryName: 'الساعات الذكية والتقنية',
    brand: 'AL-WAQZA Tech',
    sku: 'WQZ-WCH-001',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: true,
    latest: false,
    inStock: true,
    stockCount: 24,
    salesCount: 68,
    colors: ['أسود كربوني', 'فضي ناصع', 'برتقالي رياضي'],
    sizes: ['49mm'],
    specifications: [
      { label: 'نوع الشاشة', value: 'AMOLED عالية السطوع 2.02 إنش' },
      { label: 'مقاومة الماء', value: 'معيار IP68 ضد الماء والغبار' },
      { label: 'عمر البطارية', value: 'حتى 14 يوماً بشحنة واحدة' },
      { label: 'الضمان', value: 'ضمان استبدال 3 أيام من الوقزة' },
    ],
    rating: 4.9,
    reviewsCount: 142,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'سماعات رأس لاسلكية عازلة للضوضاء الاحترافية Hi-Fi',
    description: 'تجربة صوتية سينمائية استثنائية مع ميزة إلغاء الضوضاء النشط (ANC)، وسائد أذن ميموري فوم مريحة، ومايكروفونات مدمجة للمكالمات الواضحة.',
    price: 49,
    originalPrice: 70,
    costPrice: 31,
    discountPercentage: 30,
    categoryId: 'main-electronics',
    categoryName: 'قسم الإلكترونيات',
    mainCategoryId: 'main-electronics',
    subcategoryId: 'sub-elec-audio',
    subcategoryName: 'السماعات والأجهزة الذكية',
    brand: 'SoundPro',
    sku: 'WQZ-AUD-002',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: true,
    latest: true,
    inStock: true,
    stockCount: 18,
    salesCount: 52,
    colors: ['أسود مطفي', 'أبيض عاجي'],
    specifications: [
      { label: 'الاتصال', value: 'بلوتوث 5.3 + مدخل AUX 3.5mm' },
      { label: 'عزل الضوضاء', value: 'ANC نشط حتى 40dB' },
      { label: 'مدة التشغيل', value: '45 ساعة متواصلة' },
    ],
    rating: 4.8,
    reviewsCount: 89,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'شاحن جداري فائق السرعة GaN بقدرة 65 واط ثلاثي المنافذ',
    description: 'شاحن يدعم تقنية الشحن فائق السرعة لهواتف آيفون وسامسونج وأجهزة اللابتوب، بحجم مدمج ومقاومة للحرارة الزائدة.',
    price: 22,
    originalPrice: 28,
    costPrice: 13,
    discountPercentage: 21,
    categoryId: 'main-electronics',
    categoryName: 'قسم الإلكترونيات',
    mainCategoryId: 'main-electronics',
    subcategoryId: 'sub-elec-phones',
    subcategoryName: 'الهواتف والشواحن الذكية',
    brand: 'PowerGaN',
    sku: 'WQZ-CHG-003',
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
    ],
    featured: false,
    bestSeller: true,
    latest: true,
    inStock: true,
    stockCount: 45,
    salesCount: 94,
    colors: ['أبيض', 'أسود'],
    specifications: [
      { label: 'القدرة الكلية', value: '65 واط PD 3.0 / PPS' },
      { label: 'المنافذ', value: '2× USB-C + 1× USB-A' },
      { label: 'الحماية', value: 'حماية ذكية ضد التيار والحرارة الزائدة' },
    ],
    rating: 4.9,
    reviewsCount: 210,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'حقيبة ظهر للأعمال واللابتوب ضد الماء مع منفذ USB',
    description: 'حقيبة مصممة لرجال الأعمال والطلاب بتصميم هندسي مضاد للصدمات مع جيوب مخصصة للابتوب حتى 15.6 إنش وحزام كتف مبطن ومريح.',
    price: 32,
    originalPrice: 45,
    costPrice: 20,
    discountPercentage: 28,
    categoryId: 'main-youth',
    categoryName: 'قسم الشباب',
    mainCategoryId: 'main-youth',
    subcategoryId: 'sub-youth-bags',
    subcategoryName: 'حقائب وإكسسوارات شبابية',
    brand: 'UrbanCarry',
    sku: 'WQZ-BAG-004',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: false,
    latest: true,
    inStock: true,
    stockCount: 15,
    salesCount: 31,
    colors: ['رمادي داكن', 'كحلي', 'أسود'],
    specifications: [
      { label: 'الخامة', value: 'قماش أكسفورد مقاوم للماء والتمزق' },
      { label: 'مقاس اللابتوب', value: 'يستوعب حتى 15.6 بوصة' },
      { label: 'المميزات', value: 'منفذ شحن USB خارجي + جيب سري' },
    ],
    rating: 4.7,
    reviewsCount: 64,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'حذاء رياضي مريح وخفيف للجري والمشي اليومي',
    description: 'نعل مطاطي مرن يمتص الصدمات مع نسيج شبكي يسمح بتهوية القدم طوال اليوم، مناسب للرياضة والاستخدام اليومي الشاق.',
    price: 29,
    originalPrice: 40,
    costPrice: 18,
    discountPercentage: 27,
    categoryId: 'main-men',
    categoryName: 'قسم الرجال',
    mainCategoryId: 'main-men',
    subcategoryId: 'sub-men-shoes',
    subcategoryName: 'أحذية رجالية',
    brand: 'StrideFit',
    sku: 'WQZ-SHO-005',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    ],
    featured: false,
    bestSeller: true,
    latest: false,
    inStock: true,
    stockCount: 30,
    salesCount: 47,
    colors: ['أحمر وأسود', 'أبيض ورمادي', 'كحلي'],
    sizes: ['40', '41', '42', '43', '44', '45'],
    specifications: [
      { label: 'النعل', value: 'EVA مرن ممتص للصدمات' },
      { label: 'السطح العلوي', value: 'نسيج شبكي مسامي مضاد للتعرق' },
    ],
    rating: 4.8,
    reviewsCount: 112,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'ماكينة صنع القهوة الإسبريسو والكابتشينو المنزلية المتطورة',
    description: 'مضخة ضغط إيطالية 20 بار لاستخلاص قهوة غنية مع ذراع تبخير الحليب لعمل رغوة كابتشينو ولاتيه مثالية في ثوانٍ.',
    price: 85,
    originalPrice: 120,
    costPrice: 58,
    discountPercentage: 29,
    categoryId: 'main-home',
    categoryName: 'قسم المنزل',
    mainCategoryId: 'main-home',
    subcategoryId: 'sub-home-kitchen',
    subcategoryName: 'المطبخ وأجهزة القهوة',
    brand: 'BaristaHome',
    sku: 'WQZ-KIT-006',
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: false,
    latest: true,
    inStock: true,
    stockCount: 12,
    salesCount: 25,
    colors: ['ستانلس ستيل فضي'],
    specifications: [
      { label: 'ضغط المضخة', value: '20 بار إيطالية عالية الأداء' },
      { label: 'سعة الخزان', value: '1.5 لتر قابل للإزالة' },
      { label: 'الكهرباء', value: '220-240 فولت / 1350 واط' },
    ],
    rating: 4.9,
    reviewsCount: 78,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'مصباح مكتبي ذكي LED مع قاعدة شحن لاسلكي مدمجة',
    description: 'مصباح بإضاءة متعددة المستويات وقابلة لتعديل درجات اللون (أبيض، دافئ، شمسي) مع ذراع مرن وشاحن سريع للهواتف في القاعدة.',
    price: 26,
    originalPrice: 35,
    costPrice: 15,
    discountPercentage: 25,
    categoryId: 'main-home',
    categoryName: 'قسم المنزل',
    mainCategoryId: 'main-home',
    subcategoryId: 'sub-home-decor',
    subcategoryName: 'الديكور والإضاءة والترتيب',
    brand: 'LumiDesk',
    sku: 'WQZ-HOM-007',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    ],
    featured: false,
    bestSeller: false,
    latest: true,
    inStock: true,
    stockCount: 22,
    salesCount: 19,
    colors: ['أبيض نقي'],
    specifications: [
      { label: 'الشحن اللاسلكي', value: '10W / 15W متوافق مع جميع الهواتف' },
      { label: 'الإضاءة', value: '3 درجات حرارة لون + تحكم لمس' },
    ],
    rating: 4.6,
    reviewsCount: 43,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'طقم عناية فاخر بالبشرة واللحية للرجال بمستخلصات طبيعية',
    description: 'مجموعة متكاملة تشمل زيت اللحية، غسول منقي، بلسم ترطيب، ومشط خشبي في علبة هدايا أنيقة.',
    price: 24,
    originalPrice: 32,
    costPrice: 14,
    discountPercentage: 25,
    categoryId: 'main-men',
    categoryName: 'قسم الرجال',
    mainCategoryId: 'main-men',
    subcategoryId: 'sub-men-grooming',
    subcategoryName: 'ساعات وعناية رجالية',
    brand: 'RoyalGroom',
    sku: 'WQZ-CAR-008',
    images: [
      'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80',
    ],
    featured: false,
    bestSeller: true,
    latest: false,
    inStock: true,
    stockCount: 19,
    salesCount: 41,
    specifications: [
      { label: 'المكونات', value: 'زيت الأرجان والجوجوبا وفيتامين E' },
      { label: 'المحتويات', value: '4 قطع متكاملة في صندوق فاخر' },
    ],
    rating: 4.8,
    reviewsCount: 56,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'قميص كتان رجالي كاجوال خفيف وأنيق لجميع المناسبات',
    description: 'مصنوع من نسيج الكتان الطبيعي الفاخر 100%، يمنحك شعوراً بالانتعاش والراحة طوال اليوم بتصميم ياقة كلاسيكي.',
    price: 25,
    originalPrice: 34,
    costPrice: 15,
    discountPercentage: 26,
    categoryId: 'main-men',
    categoryName: 'قسم الرجال',
    mainCategoryId: 'main-men',
    subcategoryId: 'sub-men-clothes',
    subcategoryName: 'ملابس رجالية',
    brand: 'AL-WAQZA Wear',
    sku: 'WQZ-FSH-009',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: false,
    latest: true,
    inStock: true,
    stockCount: 35,
    salesCount: 28,
    colors: ['أبيض ثلجي', 'بيج صحراوي', 'أزرق سماوي'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    specifications: [
      { label: 'الخامة', value: 'كتان طبيعي 100% عالي التهوية' },
      { label: 'القصّة', value: 'كاجوال مريح (Regular Fit)' },
    ],
    rating: 4.7,
    reviewsCount: 94,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'صندوق هدايا التميز الفاخر مع عطر شرقي ومسبحة فاخرة',
    description: 'هدية راقية متكاملة تناسب الأعياد والمناسبات الخاصة، مغلفة بحرفية في علبة مخملية أنيقة مع بطاقة إهداء مخصصة.',
    price: 36,
    originalPrice: 48,
    costPrice: 22,
    discountPercentage: 25,
    categoryId: 'main-misc',
    categoryName: 'قسم المنتجات المتنوعة',
    mainCategoryId: 'main-misc',
    subcategoryId: 'sub-misc-gifts',
    subcategoryName: 'الهدايا والمناسبات الفاخرة',
    brand: 'AL-WAQZA Gifts',
    sku: 'WQZ-GFT-010',
    images: [
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: true,
    latest: true,
    inStock: true,
    stockCount: 16,
    salesCount: 54,
    specifications: [
      { label: 'العطر', value: 'عود شرقي مركز 100 مل ثبات عالي' },
      { label: 'التغليف', value: 'صندوق مخملي فاخر مع كرت إهداء' },
    ],
    rating: 5.0,
    reviewsCount: 88,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'حقيبة يد نسائية فاخرة من الجلد الناعم مع حزام كتف',
    description: 'تصميم أنيق وعصري يناسب الإطلالات اليومية والمناسبات، بمساحة داخلية منظمة وإكسسوارات ذهبية راقية مقاومة للصدأ.',
    price: 42,
    originalPrice: 58,
    costPrice: 26,
    discountPercentage: 28,
    categoryId: 'main-women',
    categoryName: 'قسم النساء',
    mainCategoryId: 'main-women',
    subcategoryId: 'sub-women-bags',
    subcategoryName: 'حقائب وإكسسوارات نسائية',
    brand: 'EleganceLady',
    sku: 'WQZ-WMN-011',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: true,
    latest: true,
    inStock: true,
    stockCount: 20,
    salesCount: 39,
    colors: ['بيج كريمي', 'أسود كلاسيكي', 'عنابي'],
    specifications: [
      { label: 'الخامة', value: 'جلد صناعي فاخر عالي المتانة' },
      { label: 'الإغلاق', value: 'قفل مغناطيسي وسحاب داخلي آمن' },
    ],
    rating: 4.9,
    reviewsCount: 72,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'مجموعة العناية والجمال المتكاملة للبشرة وإشراقة الوجه',
    description: 'روتين عناية نسائي متكامل غني بفيتامين C وحمض الهيالورونيك لترطيب عميق ونضارة يومية مشرقة.',
    price: 34,
    originalPrice: 46,
    costPrice: 20,
    discountPercentage: 26,
    categoryId: 'main-women',
    categoryName: 'قسم النساء',
    mainCategoryId: 'main-women',
    subcategoryId: 'sub-women-beauty',
    subcategoryName: 'العناية والجمال والعطور',
    brand: 'GlowEssence',
    sku: 'WQZ-WMN-012',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    ],
    featured: false,
    bestSeller: true,
    latest: true,
    inStock: true,
    stockCount: 25,
    salesCount: 44,
    specifications: [
      { label: 'المكونات', value: 'فيتامين C + هيالورونيك أسيد + ألوفيرا' },
      { label: 'الاستخدام', value: 'مناسب لجميع أنواع البشرة' },
    ],
    rating: 4.8,
    reviewsCount: 61,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'طقم ملابس أطفال قطني مريح بتصميم عصري ناعم على البشرة',
    description: 'طقم متكامل من القطن الطبيعي 100% يوفر حرية الحركة والتهوية المثالية للأطفال طوال اليوم.',
    price: 19,
    originalPrice: 26,
    costPrice: 11,
    discountPercentage: 27,
    categoryId: 'main-kids',
    categoryName: 'قسم الأطفال',
    mainCategoryId: 'main-kids',
    subcategoryId: 'sub-kids-wear',
    subcategoryName: 'ملابس وأحذية الأطفال',
    brand: 'LittleJoy',
    sku: 'WQZ-KID-013',
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80',
    ],
    featured: true,
    bestSeller: false,
    latest: true,
    inStock: true,
    stockCount: 28,
    salesCount: 33,
    colors: ['سماوي وبيج', 'وردي ناعم', 'أخضر نعناعي'],
    sizes: ['4 سنوات', '6 سنوات', '8 سنوات', '10 سنوات'],
    specifications: [
      { label: 'الخامة', value: 'قطن طبيعي ناعم مضاد للحساسية' },
      { label: 'الغسيل', value: 'ثبات عالي للألوان مع الغسيل المتكرر' },
    ],
    rating: 4.9,
    reviewsCount: 48,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'مجموعة ألعاب الذكاء والبناء الخشبية التعليمية للأطفال',
    description: 'مجموعة مكعبات وأشكال تعليمية آمنة بألوان مائية غير سامة تساعد على تنمية التركيز والإبداع لدى الأطفال.',
    price: 23,
    originalPrice: 30,
    costPrice: 13,
    discountPercentage: 23,
    categoryId: 'main-kids',
    categoryName: 'قسم الأطفال',
    mainCategoryId: 'main-kids',
    subcategoryId: 'sub-kids-toys',
    subcategoryName: 'ألعاب وهدايا تعليمية',
    brand: 'SmartPlay',
    sku: 'WQZ-KID-014',
    images: [
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80',
    ],
    featured: false,
    bestSeller: true,
    latest: true,
    inStock: true,
    stockCount: 20,
    salesCount: 27,
    specifications: [
      { label: 'العمر المناسب', value: 'من 3 إلى 10 سنوات' },
      { label: 'الأمان', value: 'خشب طبيعي مصقول بحواف ناعمة' },
    ],
    rating: 4.8,
    reviewsCount: 39,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'فستان بناتي قطني أنيق للعيد والمناسبات مع حقيبة قش صغيرة',
    description: 'تصميم بناتي راقٍ وناعم من الكتان والقطن الطبيعي المريح مع حقيبة صغيرة متناسقة، مناسب للطلعات والمناسبات.',
    price: 27,
    originalPrice: 36,
    costPrice: 16,
    discountPercentage: 25,
    categoryId: 'main-kids',
    categoryName: 'قسم الأطفال',
    mainCategoryId: 'main-kids',
    subcategoryId: 'sub-kids-girls',
    subcategoryName: 'قسم البنات',
    brand: 'LittlePrincess',
    sku: 'WQZ-GRL-015',
    images: [CATEGORY_DEFAULT_IMAGES.girls],
    featured: true,
    bestSeller: false,
    latest: true,
    inStock: true,
    stockCount: 22,
    salesCount: 18,
    colors: ['وردي هادئ', 'أبيض عاجي'],
    sizes: ['4 سنوات', '6 سنوات', '8 سنوات', '10 سنوات'],
    specifications: [
      { label: 'الخامة', value: 'قطن وكتان طبيعي لطيف على البشرة' },
      { label: 'المرفقات', value: 'فستان + حقيبة قش صغيرة متناسقة' },
    ],
    rating: 4.9,
    reviewsCount: 24,
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_DELIVERY_ZONES: Omit<DeliveryZone, 'id'>[] = [
  { name: 'صنعاء', shippingFee: 2, estimatedDays: '24 ساعة', active: true, order: 1 },
  { name: 'عدن', shippingFee: 3.5, estimatedDays: '24-48 ساعة', active: true, order: 2 },
  { name: 'تعز', shippingFee: 3, estimatedDays: '24-48 ساعة', active: true, order: 3 },
  { name: 'إب', shippingFee: 3, estimatedDays: '24-48 ساعة', active: true, order: 4 },
  { name: 'الحديدة', shippingFee: 3.5, estimatedDays: '48 ساعة', active: true, order: 5 },
  { name: 'حضرموت', shippingFee: 4.5, estimatedDays: '2-4 أيام', active: true, order: 6 },
  { name: 'ذمار', shippingFee: 2.5, estimatedDays: '24-48 ساعة', active: true, order: 7 },
  { name: 'مأرب', shippingFee: 4, estimatedDays: '2-3 أيام', active: true, order: 8 },
  { name: 'عمران', shippingFee: 2.5, estimatedDays: '24-48 ساعة', active: true, order: 9 },
  { name: 'لحج', shippingFee: 3.5, estimatedDays: '48 ساعة', active: true, order: 10 },
  { name: 'محافظة أخرى', shippingFee: 5, estimatedDays: '3-5 أيام', active: true, order: 11 },
];

export const INITIAL_COUPONS: Omit<Coupon, 'id'>[] = [
  {
    code: 'WAQZA10',
    type: 'percentage',
    value: 10,
    minOrderAmount: 15,
    maxUses: 500,
    usedCount: 0,
    description: 'خصم 10% على جميع المنتجات للطلبات فوق $15',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    code: 'FREE',
    type: 'free_shipping',
    value: 0,
    minOrderAmount: 0,
    maxUses: 500,
    usedCount: 0,
    description: 'شحن وتوصيل مجاني لأي طلب',
    active: true,
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'متجر الوقزة | AL-WAQZA STORE',
  storeSlogan: 'اخترها… ونحن نوصلها!',
  phone: '+967 775 881 280',
  whatsapp: '+967 775 881 280',
  email: 'alwqza.store@gmail.com',
  defaultShippingCost: 3,
  freeShippingThreshold: 60,
  exchangePolicy: 'نضمن لعملائنا في متجر الوقزة حق استبدال أو إرجاع المنتج خلال 3 أيام من تاريخ الاستلام في حال وجود عيب مصنعي أو اختلاف عن المواصفات، مع بقاء المنتج بحالته وتغليفه الأصلي.',
  privacyPolicy: 'يلتزم متجر الوقزة بحماية خصوصية بيانات جميع العملاء، واستخدام المعلومات المقدمة فقط لغرض إتمام الشحن وتحديث حالة طلباتكم وتطوير تجربتكم معنا.',
  terms: 'بإرسال الطلب في متجر الوقزة يوافق العميل على الشروط، بما في ذلك خدمة توفير المنتجات بالروابط الخارجية التي تخضع لتأكيد السعر وموافقة العميل المسبقة قبل الشراء.',
  bankAccountDetails: 'محفظة كريمي جوال: 775881280 | محفظة ون كاش: 775881280 | الحساب البنكي: بنك التضامن 000-111-222 باسم متجر الوقزة للتجارة.',
  enableCod: true,
  enableBankTransfer: true,
  enableOnlinePayment: false,
  onlinePaymentInstructions: 'يمكنك الدفع إلكترونياً عبر بوابة الدفع المعتمدة أو إرسال رقم العملية بعد السداد.',
  announcementText: '«اخترها… ونحن نوصلها!» — اختيارك أسهل… ووصولك أسرع | شحن مجاني للطلبات فوق $60',
  showAnnouncementBar: true,
  showDealsSection: true,
  showBestSellersSection: true,
  showLatestSection: true,
  showFeaturedSection: true,
  showSourcingSection: true,
};

export async function checkAndSeedInitialData(): Promise<{ success: boolean; message: string }> {
  if (
    !auth.currentUser ||
    auth.currentUser.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase() ||
    !auth.currentUser.emailVerified
  ) {
    return { success: false, message: 'يتطلب تسجيل الدخول بحساب Google الإداري المعتمد لإجراء التهيئة.' };
  }

  try {
    const batch = writeBatch(db);
    let seededAny = false;

    const categoriesSnap = await getDocs(collection(db, 'categories'));
    if (categoriesSnap.empty) {
      seededAny = true;
      for (const cat of INITIAL_CATEGORIES) {
        const { id, ...raw } = cat;
        const catRef = doc(db, 'categories', id);
        const catPayload: Record<string, any> = {
          name: raw.name,
          description: raw.description || '',
          image: raw.image || '',
          icon: raw.icon || 'Grid',
          order: raw.order,
          active: raw.active,
        };
        if (raw.parentId) catPayload.parentId = raw.parentId;
        if (raw.slug) catPayload.slug = raw.slug;
        batch.set(catRef, catPayload);
      }

      for (const banner of INITIAL_BANNERS) {
        const bannerRef = doc(collection(db, 'banners'));
        batch.set(bannerRef, banner);
      }

      for (const prod of INITIAL_PRODUCTS) {
        const prodRef = doc(collection(db, 'products'));
        batch.set(prodRef, {
          ...prod,
          categoryId: prod.mainCategoryId || prod.categoryId || 'main-misc',
        });
      }

      const settingsRef = doc(db, 'store_settings', 'main');
      batch.set(settingsRef, INITIAL_SETTINGS);
    }

    const zonesSnap = await getDocs(collection(db, 'delivery_zones'));
    if (zonesSnap.empty) {
      seededAny = true;
      for (const zone of INITIAL_DELIVERY_ZONES) {
        const zoneRef = doc(collection(db, 'delivery_zones'));
        batch.set(zoneRef, zone);
      }
    }

    const couponsSnap = await getDocs(collection(db, 'coupons'));
    if (couponsSnap.empty) {
      seededAny = true;
      for (const coupon of INITIAL_COUPONS) {
        const couponRef = doc(db, 'coupons', coupon.code.toUpperCase());
        batch.set(couponRef, coupon);
      }
    }

    if (!seededAny) {
      return { success: true, message: 'قاعدة البيانات تحتوي على كافة البيانات الأولية مسبقاً.' };
    }

    await batch.commit();
    return { success: true, message: 'تمت تهيئة وتحديث بيانات متجر الوقزة بنجاح!' };
  } catch (error) {
    logFirestoreError(error, OperationType.WRITE, 'seed');
    return {
      success: false,
      message: getFriendlyFirestoreErrorMessage(error),
    };
  }
}
