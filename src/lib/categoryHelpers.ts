import React from 'react';
import {
  Shirt,
  ShoppingBag,
  Baby,
  Zap,
  Home,
  Smartphone,
  Percent,
  Layers,
  Watch,
  Utensils,
  Tv,
  Headphones,
  Gift,
  Crown,
  Footprints,
  Gamepad2,
  Briefcase,
  Heart,
  Package,
  Tag,
  Sparkles,
  Flame,
  Grid,
} from 'lucide-react';
import { collection, doc, getDocs, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import { Category, Product } from '../types';

import catMenImg from '../assets/images/cat_men_fashion_1796002559852.jpg';
import catWomenImg from '../assets/images/cat_women_fashion_1796002559807.jpg';
import catKidsImg from '../assets/images/cat_kids_collection_1796002561769.jpg';
import catYouthImg from '../assets/images/cat_youth_streetwear_1796002561207.jpg';
import catHomeImg from '../assets/images/cat_home_living_1796002563243.jpg';
import catElectronicsImg from '../assets/images/cat_electronics_tech_1796002562519.jpg';
import catGirlsImg from '../assets/images/cat_girls_fashion_1796003885466.jpg';
import catBeautyImg from '../assets/images/cat_beauty_care_1796003886013.jpg';

export const CATEGORY_DEFAULT_IMAGES = {
  men: catMenImg,
  women: catWomenImg,
  kids: catKidsImg,
  girls: catGirlsImg,
  youth: catYouthImg,
  home: catHomeImg,
  electronics: catElectronicsImg,
  beauty: catBeautyImg,
  deals: 'svg:deals',
  misc: 'svg:misc',
} as const;

export const CATEGORY_ICON_OPTIONS: { value: string; label: string }[] = [
  { value: 'Shirt', label: 'ملابس رجالية' },
  { value: 'ShoppingBag', label: 'أزياء وحقائب نسائية' },
  { value: 'Baby', label: 'أطفال' },
  { value: 'Zap', label: 'شبابي / عصري' },
  { value: 'Home', label: 'منزل' },
  { value: 'Smartphone', label: 'هواتف وإلكترونيات' },
  { value: 'Percent', label: 'عروض وخصومات' },
  { value: 'Layers', label: 'منتجات متنوعة' },
  { value: 'Watch', label: 'ساعات وإكسسوارات' },
  { value: 'Utensils', label: 'مطبخ وأواني' },
  { value: 'Tv', label: 'شاشات وأجهزة' },
  { value: 'Headphones', label: 'صوتيات وسماعات' },
  { value: 'Gift', label: 'هدايا' },
  { value: 'Crown', label: 'مختارات فاخرة' },
  { value: 'Footprints', label: 'أحذية' },
  { value: 'Gamepad2', label: 'ألعاب' },
  { value: 'Briefcase', label: 'شنط وأعمال' },
  { value: 'Heart', label: 'مفضل ومحبوب' },
  { value: 'Package', label: 'طرد / منتج' },
  { value: 'Tag', label: 'عروض وبطاقات' },
  { value: 'Sparkles', label: 'تجميل وعناية' },
  { value: 'Flame', label: 'الأكثر رواجاً' },
  { value: 'Grid', label: 'تصنيف عام' },
];

const ICON_COMPONENTS: Record<string, React.ComponentType<{ className?: string }>> = {
  Shirt,
  ShoppingBag,
  Baby,
  Zap,
  Home,
  Smartphone,
  Percent,
  Layers,
  Watch,
  Utensils,
  Tv,
  Headphones,
  Gift,
  Crown,
  Footprints,
  Gamepad2,
  Briefcase,
  Heart,
  Package,
  Tag,
  Sparkles,
  Flame,
  Grid,
};

export const CategoryIcon: React.FC<{ name?: string; className?: string }> = ({
  name,
  className = 'w-4 h-4',
}) => {
  const IconComp = (name && ICON_COMPONENTS[name]) || Grid;
  return React.createElement(IconComp, { className });
};

export const MAIN_CATEGORIES_BLUEPRINT: Category[] = [
  // 8 Main Categories
  {
    id: 'main-men',
    name: 'قسم الرجال',
    slug: 'men',
    description: 'أزياء رجالية، ساعات فاخرة، أحذية، وعناية متكاملة للرجل العصري',
    image: catMenImg,
    icon: 'Shirt',
    order: 1,
    active: true,
  },
  {
    id: 'main-women',
    name: 'قسم النساء',
    slug: 'women',
    description: 'أرقى الأزياء النسائية، الحقائب، العطور، ومستحضرات العناية والجمال',
    image: catWomenImg,
    icon: 'ShoppingBag',
    order: 2,
    active: true,
  },
  {
    id: 'main-kids',
    name: 'قسم الأطفال',
    slug: 'kids',
    description: 'ملابس أطفال مريحة، أحذية خفيفة، وألعاب وهدايا تنمّي المهارات',
    image: catKidsImg,
    icon: 'Baby',
    order: 3,
    active: true,
  },
  {
    id: 'main-youth',
    name: 'قسم الشباب',
    slug: 'youth',
    description: 'ستايل شبابي عصري، حقائب ظهر، أحذية رياضية، وإكسسوارات يومية',
    image: catYouthImg,
    icon: 'Zap',
    order: 4,
    active: true,
  },
  {
    id: 'main-home',
    name: 'قسم المنزل',
    slug: 'home',
    description: 'أدوات المطبخ الحديثة، أجهزة القهوة، الإضاءة الذكية، ومستلزمات البيت',
    image: catHomeImg,
    icon: 'Home',
    order: 5,
    active: true,
  },
  {
    id: 'main-electronics',
    name: 'قسم الإلكترونيات',
    slug: 'electronics',
    description: 'الهواتف الذكية، الساعات، السماعات اللاسلكية، والشواحن السريعة',
    image: catElectronicsImg,
    icon: 'Smartphone',
    order: 6,
    active: true,
  },
  {
    id: 'main-deals',
    name: 'قسم العروض والتخفيضات',
    slug: 'deals',
    description: 'أقوى الخصومات اليومية والصفقات الحصرية بأسعار مخفضة لفترة محدودة',
    image: 'svg:deals',
    icon: 'Percent',
    order: 7,
    active: true,
  },
  {
    id: 'main-misc',
    name: 'قسم المنتجات المتنوعة',
    slug: 'misc',
    description: 'صناديق الهدايا الفاخرة، الابتكارات الذكية، ومقتنيات مختارة يومياً',
    image: 'svg:misc',
    icon: 'Layers',
    order: 8,
    active: true,
  },

  // Subcategories
  {
    id: 'sub-men-clothes',
    parentId: 'main-men',
    name: 'ملابس رجالية',
    slug: 'men-clothes',
    description: 'قمصان كتان، أطقم رسمية وكاجوال رجالية',
    image: catMenImg,
    icon: 'Shirt',
    order: 101,
    active: true,
  },
  {
    id: 'sub-men-shoes',
    parentId: 'main-men',
    name: 'أحذية رجالية',
    slug: 'men-shoes',
    description: 'أحذية رياضية وكلاسيكية مريحة للرجل',
    image: catMenImg,
    icon: 'Footprints',
    order: 102,
    active: true,
  },
  {
    id: 'sub-men-grooming',
    parentId: 'main-men',
    name: 'ساعات وعناية رجالية',
    slug: 'men-grooming',
    description: 'ساعات فخمة وأطقم عناية بالبشرة واللحية',
    image: catMenImg,
    icon: 'Watch',
    order: 103,
    active: true,
  },

  {
    id: 'sub-women-fashion',
    parentId: 'main-women',
    name: 'أزياء وملابس نسائية',
    slug: 'women-fashion',
    description: 'فساتين وأزياء عصرية خامات فاخرة',
    image: catWomenImg,
    icon: 'ShoppingBag',
    order: 201,
    active: true,
  },
  {
    id: 'sub-women-bags',
    parentId: 'main-women',
    name: 'حقائب وإكسسوارات نسائية',
    slug: 'women-bags',
    description: 'حقائب يد أنيقة وإكسسوارات راقية',
    image: catWomenImg,
    icon: 'Briefcase',
    order: 202,
    active: true,
  },
  {
    id: 'sub-women-beauty',
    parentId: 'main-women',
    name: 'العناية والجمال والعطور',
    slug: 'women-beauty',
    description: 'منتجات عناية بالبشرة والشعر وعطور أصلية',
    image: catBeautyImg,
    icon: 'Sparkles',
    order: 203,
    active: true,
  },

  {
    id: 'sub-kids-wear',
    parentId: 'main-kids',
    name: 'ملابس وأحذية الأطفال',
    slug: 'kids-wear',
    description: 'أطقم قطنية مريحة وأحذية خفيفة للأطفال',
    image: catKidsImg,
    icon: 'Baby',
    order: 301,
    active: true,
  },
  {
    id: 'sub-kids-toys',
    parentId: 'main-kids',
    name: 'ألعاب وهدايا تعليمية',
    slug: 'kids-toys',
    description: 'ألعاب ذكاء وهدايا مناسبة لمختلف الأعمار',
    image: catKidsImg,
    icon: 'Gamepad2',
    order: 302,
    active: true,
  },
  {
    id: 'sub-kids-girls',
    parentId: 'main-kids',
    name: 'قسم البنات',
    slug: 'girls',
    description: 'فساتين وإكسسوارات وأحذية أنيقة ومريحة للبنات',
    image: catGirlsImg,
    icon: 'Heart',
    order: 303,
    active: true,
  },

  {
    id: 'sub-youth-streetwear',
    parentId: 'main-youth',
    name: 'أزياء ورياضة شبابية',
    slug: 'youth-streetwear',
    description: 'ملابس كاجوال وأحذية رياضية عصرية للشباب',
    image: catYouthImg,
    icon: 'Zap',
    order: 401,
    active: true,
  },
  {
    id: 'sub-youth-bags',
    parentId: 'main-youth',
    name: 'حقائب وإكسسوارات شبابية',
    slug: 'youth-bags',
    description: 'حقائب ظهر للجامعة واللابتوب وإكسسوارات حديثة',
    image: catYouthImg,
    icon: 'Briefcase',
    order: 402,
    active: true,
  },

  {
    id: 'sub-home-kitchen',
    parentId: 'main-home',
    name: 'المطبخ وأجهزة القهوة',
    slug: 'home-kitchen',
    description: 'ماكينات القهوة، أواني الطهي، ومستلزمات المطبخ',
    image: catHomeImg,
    icon: 'Utensils',
    order: 501,
    active: true,
  },
  {
    id: 'sub-home-decor',
    parentId: 'main-home',
    name: 'الديكور والإضاءة والترتيب',
    slug: 'home-decor',
    description: 'إضاءات ذكية ومستلزمات الترتيب المنزلي الحديث',
    image: catHomeImg,
    icon: 'Home',
    order: 502,
    active: true,
  },

  {
    id: 'sub-elec-phones',
    parentId: 'main-electronics',
    name: 'الهواتف والشواحن الذكية',
    slug: 'elec-phones',
    description: 'شواحن سريعة GaN، كيبلات، وملحقات الهواتف',
    image: catElectronicsImg,
    icon: 'Smartphone',
    order: 601,
    active: true,
  },
  {
    id: 'sub-elec-audio',
    parentId: 'main-electronics',
    name: 'السماعات والأجهزة الذكية',
    slug: 'elec-audio',
    description: 'سماعات لاسلكية عازلة للضوضاء وشاشات ذكية',
    image: catElectronicsImg,
    icon: 'Headphones',
    order: 602,
    active: true,
  },
  {
    id: 'sub-elec-watches',
    parentId: 'main-electronics',
    name: 'الساعات الذكية والتقنية',
    slug: 'elec-watches',
    description: 'ساعات ذكية رياضية وأجهزة تتبع اللياقة',
    image: catElectronicsImg,
    icon: 'Watch',
    order: 603,
    active: true,
  },

  {
    id: 'sub-deals-daily',
    parentId: 'main-deals',
    name: 'تخفيضات اليوم الكبرى',
    slug: 'deals-daily',
    description: 'خصومات تصل حتى 40% على منتجات مختارة',
    image: 'svg:deals',
    icon: 'Flame',
    order: 701,
    active: true,
  },
  {
    id: 'sub-deals-special',
    parentId: 'main-deals',
    name: 'عروض التوفير الخاصة',
    slug: 'deals-special',
    description: 'أفضل الصفقات بأسعار منافسة',
    image: 'svg:deals',
    icon: 'Tag',
    order: 702,
    active: true,
  },

  {
    id: 'sub-misc-gifts',
    parentId: 'main-misc',
    name: 'الهدايا والمناسبات الفاخرة',
    slug: 'misc-gifts',
    description: 'صناديق هدايا متكاملة وتذكارات مميزة',
    image: 'svg:misc',
    icon: 'Gift',
    order: 801,
    active: true,
  },
  {
    id: 'sub-misc-innovations',
    parentId: 'main-misc',
    name: 'ابتكارات ومستلزمات يومية',
    slug: 'misc-innovations',
    description: 'منتجات فريدة وحلول عملية متجددة يومياً',
    image: 'svg:misc',
    icon: 'Package',
    order: 802,
    active: true,
  },
];

const LEGACY_SEED_NAMES = new Set([
  'الإلكترونيات والأجهزة الذكية',
  'الهواتف والإكسسوارات',
  'الملابس والأزياء',
  'الأحذية والحقائب',
  'الأدوات المنزلية',
  'المطبخ والمنزل',
  'العناية الشخصية والجمال',
  'الساعات والإكسسوارات',
  'الهدايا والمنتجات المميزة',
  'منتجات متنوعة',
]);

export function isLegacySeedCategory(cat: Category, allCategories: Category[]): boolean {
  if (cat.parentId || cat.id.startsWith('main-') || cat.slug) return false;
  const hasMainCategories = allCategories.some((c) => !c.parentId && c.id.startsWith('main-'));
  return hasMainCategories && LEGACY_SEED_NAMES.has(cat.name.trim());
}

export function getMainCategories(
  allCategories: Category[],
  options?: { includeInactive?: boolean; includeLegacy?: boolean }
): Category[] {
  const includeInactive = options?.includeInactive ?? false;
  const includeLegacy = options?.includeLegacy ?? false;

  return allCategories
    .filter((c) => !c.parentId)
    .filter((c) => (includeInactive ? true : c.active))
    .filter((c) => (includeLegacy ? true : !isLegacySeedCategory(c, allCategories)))
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

export function getSubcategories(
  parentId: string,
  allCategories: Category[],
  includeInactive = false
): Category[] {
  return allCategories
    .filter((c) => c.parentId === parentId)
    .filter((c) => (includeInactive ? true : c.active))
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

function inferLegacyMainCategoryId(product: Product): string | null {
  const catName = (product.categoryName || '').trim();
  const text = `${product.name} ${product.description || ''}`.toLowerCase();

  if (
    catName === 'الإلكترونيات والأجهزة الذكية' ||
    catName === 'الهواتف والإكسسوارات'
  ) {
    return 'main-electronics';
  }
  if (catName === 'الأدوات المنزلية' || catName === 'المطبخ والمنزل') {
    return 'main-home';
  }
  if (catName === 'منتجات متنوعة' || catName === 'الهدايا والمنتجات المميزة') {
    return 'main-misc';
  }
  if (catName === 'العناية الشخصية والجمال') {
    if (/رجالي|للرجال|لحية/.test(text)) return 'main-men';
    return 'main-women';
  }
  if (catName === 'الملابس والأزياء') {
    if (/أطفال|طفل|ولادي|بناتي/.test(text)) return 'main-kids';
    if (/نسائ|فستان|عباي|حريمي/.test(text)) return 'main-women';
    if (/شباب|سبورت|رياض/.test(text)) return 'main-youth';
    return 'main-men';
  }
  if (catName === 'الأحذية والحقائب') {
    if (/نسائ|يد/.test(text)) return 'main-women';
    if (/أطفال|طفل/.test(text)) return 'main-kids';
    if (/ظهر|لابتوب|طلاب|شباب|رياض/.test(text)) return 'main-youth';
    return 'main-men';
  }
  if (catName === 'الساعات والإكسسوارات') {
    if (/ذكية|amoled|ip68|بلوتوث/.test(text)) return 'main-electronics';
    if (/نسائ/.test(text)) return 'main-women';
    return 'main-men';
  }
  return null;
}

export function isDiscountedProduct(product: Product): boolean {
  return (
    Boolean(product.discountPercentage && product.discountPercentage > 0) ||
    Boolean(product.originalPrice && product.originalPrice > product.price)
  );
}

export function doesProductBelongToCategory(
  product: Product,
  category: Category,
  allCategories: Category[]
): boolean {
  // Subcategory matching
  if (category.parentId) {
    if (product.subcategoryId === category.id || product.categoryId === category.id) {
      return true;
    }
    if (category.id === 'sub-deals-daily' && (product.discountPercentage || 0) >= 25) {
      return true;
    }
    if (
      category.id === 'sub-kids-girls' &&
      (product.mainCategoryId === 'main-kids' || product.categoryId === 'main-kids') &&
      /بنات|بناتي|فستان/.test(
        `${product.name} ${product.description || ''} ${product.subcategoryName || ''}`
      )
    ) {
      return true;
    }
    if (
      category.id === 'sub-women-beauty' &&
      product.mainCategoryId !== 'main-men' &&
      product.categoryId !== 'main-men' &&
      /جمال|عناية|بشرة|عطر|عطور|مكياج|كريم|سيروم/.test(
        `${product.name} ${product.subcategoryName || ''}`
      )
    ) {
      return true;
    }
    return false;
  }

  // Main category matching
  if (product.mainCategoryId === category.id || product.categoryId === category.id) {
    return true;
  }

  // Check child subcategories
  const childIds = new Set(
    allCategories.filter((c) => c.parentId === category.id).map((c) => c.id)
  );
  if (
    (product.subcategoryId && childIds.has(product.subcategoryId)) ||
    childIds.has(product.categoryId)
  ) {
    return true;
  }

  // Special handling for Deals & Discounts main category
  if (category.id === 'main-deals' || category.slug === 'deals') {
    if (isDiscountedProduct(product)) {
      return true;
    }
  }

  // Legacy fallback for pre-existing Firestore products without mainCategoryId
  if (!product.mainCategoryId && !product.categoryId.startsWith('main-') && !product.categoryId.startsWith('sub-')) {
    const inferredMainId = inferLegacyMainCategoryId(product);
    if (inferredMainId && inferredMainId === category.id) {
      return true;
    }
  }

  return false;
}

export function getCategoryProducts(
  category: Category,
  products: Product[],
  allCategories: Category[]
): Product[] {
  return products.filter((p) => doesProductBelongToCategory(p, category, allCategories));
}

export interface MainCategoryWithMeta {
  category: Category;
  productsCount: number;
  subcategories: { category: Category; productsCount: number }[];
}

export function getVisibleMainCategoriesWithCounts(
  allCategories: Category[],
  products: Product[]
): MainCategoryWithMeta[] {
  const mainCats = getMainCategories(allCategories, {
    includeInactive: false,
    includeLegacy: false,
  });

  return mainCats
    .map((cat) => {
      const matchedProducts = getCategoryProducts(cat, products, allCategories);
      const subs = getSubcategories(cat.id, allCategories, false).map((sub) => ({
        category: sub,
        productsCount: getCategoryProducts(sub, products, allCategories).length,
      }));
      return {
        category: cat,
        productsCount: matchedProducts.length,
        subcategories: subs,
      };
    })
    .filter((entry) => entry.productsCount > 0);
}

/**
 * Non-destructively merges missing blueprint categories (or missing quick-bar blueprint entries like sub-kids-girls)
 * into client category state without overwriting existing Firestore documents.
 */
export function mergeMainCategoriesIntoList(existing: Category[]): Category[] {
  const existingIds = new Set(existing.map((c) => c.id));
  const missing = MAIN_CATEGORIES_BLUEPRINT.filter((bp) => !existingIds.has(bp.id));
  if (missing.length === 0) return existing;
  return [...existing, ...missing].sort((a, b) => (a.order || 0) - (b.order || 0));
}

export function mergeMissingQuickCategories(existing: Category[]): Category[] {
  const hasMain = existing.some((c) => !c.parentId && c.id.startsWith('main-'));
  if (!hasMain) {
    return mergeMainCategoriesIntoList(existing);
  }
  const hasGirls = existing.some(
    (c) => c.id === 'sub-kids-girls' || c.slug === 'girls' || c.name.includes('بنات')
  );
  if (!hasGirls) {
    const girlsBp = MAIN_CATEGORIES_BLUEPRINT.find((bp) => bp.id === 'sub-kids-girls');
    if (girlsBp) {
      return [...existing, girlsBp].sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  }
  return existing;
}

export interface QuickCategoryItem {
  key: string;
  label: string;
  category: Category;
  isSvgIconCard: boolean;
}

const QUICK_CATEGORY_SLOTS: {
  key: string;
  label: string;
  defaultNames: string[];
  matchIds: string[];
  matchSlugs: string[];
  nameRegex: RegExp;
  fallbackIcon: string;
  isSvgIconCard?: boolean;
}[] = [
  {
    key: 'men',
    label: 'الرجال',
    defaultNames: ['قسم الرجال', 'الرجال'],
    matchIds: ['main-men'],
    matchSlugs: ['men'],
    nameRegex: /الرجال|رجال/,
    fallbackIcon: 'Shirt',
  },
  {
    key: 'women',
    label: 'النساء',
    defaultNames: ['قسم النساء', 'النساء'],
    matchIds: ['main-women'],
    matchSlugs: ['women'],
    nameRegex: /النساء|نساء/,
    fallbackIcon: 'ShoppingBag',
  },
  {
    key: 'kids',
    label: 'الأطفال',
    defaultNames: ['قسم الأطفال', 'الأطفال'],
    matchIds: ['main-kids'],
    matchSlugs: ['kids'],
    nameRegex: /الأطفال|أطفال/,
    fallbackIcon: 'Baby',
  },
  {
    key: 'girls',
    label: 'البنات',
    defaultNames: ['قسم البنات', 'البنات'],
    matchIds: ['sub-kids-girls'],
    matchSlugs: ['girls'],
    nameRegex: /البنات|بنات/,
    fallbackIcon: 'Heart',
  },
  {
    key: 'youth',
    label: 'الشباب',
    defaultNames: ['قسم الشباب', 'الشباب'],
    matchIds: ['main-youth'],
    matchSlugs: ['youth'],
    nameRegex: /الشباب|شباب/,
    fallbackIcon: 'Zap',
  },
  {
    key: 'home',
    label: 'المنزل',
    defaultNames: ['قسم المنزل', 'المنزل'],
    matchIds: ['main-home'],
    matchSlugs: ['home'],
    nameRegex: /المنزل|منزل|البيت/,
    fallbackIcon: 'Home',
  },
  {
    key: 'electronics',
    label: 'الإلكترونيات',
    defaultNames: ['قسم الإلكترونيات', 'الإلكترونيات'],
    matchIds: ['main-electronics'],
    matchSlugs: ['electronics'],
    nameRegex: /الإلكترونيات|إلكترونيات|هواتف/,
    fallbackIcon: 'Smartphone',
  },
  {
    key: 'deals',
    label: 'العروض',
    defaultNames: ['قسم العروض والتخفيضات', 'العروض'],
    matchIds: ['main-deals'],
    matchSlugs: ['deals'],
    nameRegex: /العروض|التخفيضات|خصومات/,
    fallbackIcon: 'Percent',
    isSvgIconCard: true,
  },
  {
    key: 'beauty',
    label: 'الجمال والعناية',
    defaultNames: ['العناية والجمال والعطور', 'الجمال والعناية'],
    matchIds: ['sub-women-beauty'],
    matchSlugs: ['women-beauty', 'beauty'],
    nameRegex: /الجمال|العناية/,
    fallbackIcon: 'Sparkles',
  },
  {
    key: 'other',
    label: 'الأقسام الأخرى',
    defaultNames: ['قسم المنتجات المتنوعة', 'الأقسام الأخرى', 'منتجات متنوعة'],
    matchIds: ['main-misc'],
    matchSlugs: ['misc', 'other'],
    nameRegex: /المتنوعة|الأخرى/,
    fallbackIcon: 'Layers',
    isSvgIconCard: true,
  },
];

export function getQuickBarCategories(allCategories: Category[]): QuickCategoryItem[] {
  const matchedIds = new Set<string>();
  const items: QuickCategoryItem[] = [];

  for (const slot of QUICK_CATEGORY_SLOTS) {
    const dbCat =
      allCategories.find((c) => slot.matchIds.includes(c.id)) ||
      allCategories.find((c) => c.slug && slot.matchSlugs.includes(c.slug)) ||
      allCategories.find((c) => !isLegacySeedCategory(c, allCategories) && slot.nameRegex.test(c.name));

    if (dbCat) {
      matchedIds.add(dbCat.id);
      if (!dbCat.active) {
        continue;
      }
      const isDefaultName = slot.defaultNames.some(
        (n) => n.trim().toLowerCase() === dbCat.name.trim().toLowerCase()
      );
      const isSvg = Boolean(slot.isSvgIconCard && (!dbCat.image || dbCat.image.startsWith('svg:')));
      items.push({
        key: slot.key,
        label: isDefaultName ? slot.label : dbCat.name,
        category: {
          ...dbCat,
          icon: dbCat.icon || slot.fallbackIcon,
        },
        isSvgIconCard: isSvg,
      });
    } else {
      const bp = MAIN_CATEGORIES_BLUEPRINT.find((b) => slot.matchIds.includes(b.id));
      if (bp) {
        matchedIds.add(bp.id);
        items.push({
          key: slot.key,
          label: slot.label,
          category: bp,
          isSvgIconCard: Boolean(slot.isSvgIconCard && bp.image.startsWith('svg:')),
        });
      }
    }
  }

  // Append any additional custom active main categories created by admin in Firestore
  const extraMainCats = getMainCategories(allCategories, {
    includeInactive: false,
    includeLegacy: false,
  }).filter((c) => !matchedIds.has(c.id));

  if (extraMainCats.length > 0) {
    const otherIdx = items.findIndex((i) => i.key === 'other');
    const extraItems: QuickCategoryItem[] = extraMainCats.map((c) => ({
      key: `custom-${c.id}`,
      label: c.name,
      category: c,
      isSvgIconCard: !c.image || c.image.startsWith('svg:'),
    }));
    if (otherIdx >= 0) {
      items.splice(otherIdx, 0, ...extraItems);
    } else {
      items.push(...extraItems);
    }
  }

  return items;
}

/**
 * Non-destructively creates missing `main-*` and `sub-*` documents in Firestore.
 * Existing documents (including custom edits, hidden states, or products) are NEVER overwritten or deleted.
 */
export async function syncMissingMainCategoriesToFirestore(): Promise<{
  addedCount: number;
  alreadyComplete: boolean;
}> {
  const snap = await getDocs(collection(db, 'categories'));
  const existingDocs = new Map<string, any>();
  snap.forEach((d) => existingDocs.set(d.id, d.data()));

  let updatedCount = 0;
  for (const cat of MAIN_CATEGORIES_BLUEPRINT) {
    const { id, ...raw } = cat;
    const existingData = existingDocs.get(id);
    const payload: Record<string, any> = {
      name: raw.name,
      description: raw.description || '',
      image: raw.image || '',
      icon: raw.icon || 'Grid',
      order: raw.order,
      active: raw.active,
    };
    if (raw.parentId) payload.parentId = raw.parentId;
    if (raw.slug) payload.slug = raw.slug;

    if (!existingData) {
      await setDoc(doc(db, 'categories', id), payload);
      updatedCount++;
    } else if (!existingData.image || !existingData.image.trim() || !existingData.icon || !existingData.icon.trim()) {
      await setDoc(
        doc(db, 'categories', id),
        {
          ...existingData,
          image: existingData.image && existingData.image.trim() ? existingData.image : payload.image,
          icon: existingData.icon && existingData.icon.trim() ? existingData.icon : payload.icon,
        },
        { merge: true }
      );
      updatedCount++;
    }
  }

  return {
    addedCount: updatedCount,
    alreadyComplete: updatedCount === 0,
  };
}

export function normalizeCategory(cat: Category): Category {
  const bp = MAIN_CATEGORIES_BLUEPRINT.find(
    (b) => b.id === cat.id || (cat.slug && b.slug === cat.slug) || b.name.trim() === cat.name.trim()
  );

  let image = cat.image;
  if (!image || image.trim() === '') {
    image = bp?.image || getFallbackImageForCategory(cat);
  }

  let icon = cat.icon;
  if (!icon || icon.trim() === '') {
    icon = bp?.icon || 'Grid';
  }

  return {
    ...cat,
    image,
    icon,
  };
}

function getFallbackImageForCategory(cat: Category): string {
  const slug = (cat.slug || '').toLowerCase();
  const name = (cat.name || '').toLowerCase();
  if (slug.includes('men') || name.includes('رجال')) return catMenImg;
  if (slug.includes('women') || name.includes('نساء') || name.includes('سيدات')) return catWomenImg;
  if (slug.includes('kids') || name.includes('أطفال')) return catKidsImg;
  if (slug.includes('girls') || name.includes('بنات')) return catGirlsImg;
  if (slug.includes('youth') || name.includes('شباب')) return catYouthImg;
  if (slug.includes('home') || name.includes('منزل') || name.includes('بيت')) return catHomeImg;
  if (slug.includes('elec') || slug.includes('tech') || name.includes('إلكترون')) return catElectronicsImg;
  if (slug.includes('beauty') || name.includes('جمال') || name.includes('عناية')) return catBeautyImg;
  if (slug.includes('deal') || name.includes('عروض') || name.includes('تخفيض')) return 'svg:deals';
  if (cat.parentId === 'main-men') return catMenImg;
  if (cat.parentId === 'main-women') return catWomenImg;
  if (cat.parentId === 'main-kids') return catKidsImg;
  if (cat.parentId === 'main-youth') return catYouthImg;
  if (cat.parentId === 'main-home') return catHomeImg;
  if (cat.parentId === 'main-electronics') return catElectronicsImg;
  if (cat.parentId === 'main-deals') return 'svg:deals';
  return 'svg:misc';
}

export function normalizeCategoriesList(categories: Category[]): Category[] {
  const normalized = categories.map((c) => normalizeCategory(c));
  return mergeMissingQuickCategories(normalized);
}

