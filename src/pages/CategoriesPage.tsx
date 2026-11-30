import React, { useMemo, useState } from 'react';
import { Category, Product } from '../types';
import { ArrowLeft, ChevronLeft, Search, X, Layers } from 'lucide-react';
import { SmartImage } from '../components/common/SmartImage';
import {
  CategoryIcon,
  getVisibleMainCategoriesWithCounts,
} from '../lib/categoryHelpers';

interface CategoriesPageProps {
  categories: Category[];
  products: Product[];
  onSelectCategory: (categoryId: string, subcategoryId?: string | null) => void;
  setCurrentTab: (tab: string) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  categories,
  products,
  onSelectCategory,
  setCurrentTab,
}) => {
  const [catSearch, setCatSearch] = useState('');

  const visibleMainCategories = useMemo(
    () => getVisibleMainCategoriesWithCounts(categories, products),
    [categories, products]
  );

  const filteredCategories = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    if (!q) return visibleMainCategories;
    return visibleMainCategories.filter(({ category, subcategories }) => {
      if (
        category.name.toLowerCase().includes(q) ||
        (category.description || '').toLowerCase().includes(q)
      ) {
        return true;
      }
      return subcategories.some(({ category: sub }) =>
        sub.name.toLowerCase().includes(q)
      );
    });
  }, [visibleMainCategories, catSearch]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-rose-800 bg-rose-50 px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2">
              <Layers className="w-3.5 h-3.5" />
              تصفح التصنيفات والأقسام الفرعية
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">أقسام متجر الوقزة الرئيسية</h2>
            <p className="text-xs text-gray-500 mt-1">
              اختر القسم الرئيسي أو القسم الفرعي لعرض المنتجات التابعة له مباشرة
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCurrentTab('home')}
            className="self-start sm:self-auto text-xs font-bold text-gray-600 hover:text-rose-800 flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 rotate-180" />
            <span>العودة للرئيسية</span>
          </button>
        </div>

        {/* Category quick search */}
        <div className="relative max-w-md">
          <input
            type="text"
            value={catSearch}
            onChange={(e) => setCatSearch(e.target.value)}
            placeholder="ابحث عن قسم رئيسي أو فرعي..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-9 pl-9 py-2.5 text-xs text-gray-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-rose-800"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
          {catSearch && (
            <button
              type="button"
              onClick={() => setCatSearch('')}
              className="absolute left-2.5 top-2.5 p-0.5 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="مسح البحث"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-gray-200 max-w-md mx-auto space-y-3">
          <p className="text-sm font-bold text-gray-800">لا توجد أقسام مطابقة لبحثك</p>
          <p className="text-xs text-gray-500">
            يتم عرض الأقسام المفعّلة التي تحتوي على منتجات متوفرة فقط.
          </p>
          {catSearch && (
            <button
              type="button"
              onClick={() => setCatSearch('')}
              className="px-4 py-2 bg-rose-800 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              عرض كافة الأقسام
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredCategories.map(({ category: cat, productsCount, subcategories }) => (
            <div
              key={cat.id}
              className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200/90 hover:border-rose-300 shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="w-full text-right cursor-pointer active:scale-[0.99] transition-transform"
              >
                <div className="aspect-4/3 w-full bg-gray-100 overflow-hidden relative">
                  <SmartImage
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-white/95 text-rose-800 shadow-md flex items-center justify-center group-hover:bg-rose-800 group-hover:text-white transition-colors">
                    <CategoryIcon name={cat.icon} className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-3 right-3 text-white text-xs font-bold bg-black/45 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                    {productsCount} منتج
                  </span>
                </div>
              </button>

              <div className="p-4 flex-1 w-full flex flex-col justify-between gap-3">
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="w-full text-right cursor-pointer"
                  >
                    <h3 className="font-black text-sm sm:text-base text-gray-900 group-hover:text-rose-800 transition-colors">
                      {cat.name}
                    </h3>
                    {cat.description && (
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                        {cat.description}
                      </p>
                    )}
                  </button>

                  {subcategories.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-gray-100 space-y-1.5">
                      <span className="block text-[10px] font-bold text-gray-400">
                        الأقسام الفرعية:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {subcategories.map(({ category: sub, productsCount: subCount }) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => onSelectCategory(cat.id, sub.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-50 hover:bg-rose-50 text-gray-700 hover:text-rose-800 border border-gray-200 hover:border-rose-200 text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            <CategoryIcon name={sub.icon} className="w-3 h-3" />
                            <span>{sub.name}</span>
                            {subCount > 0 && (
                              <span className="text-[10px] text-gray-400">({subCount})</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="pt-2.5 border-t border-gray-100 flex items-center justify-between text-xs text-rose-800 font-bold cursor-pointer min-h-[36px]"
                >
                  <span>عرض منتجات {cat.name}</span>
                  <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
