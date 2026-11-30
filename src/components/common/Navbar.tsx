import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Bell,
  Link as LinkIcon,
  Link2,
  ShieldCheck,
  Menu,
  X,
  Clock,
  Sparkles,
  Sun,
  Moon,
  Trash2,
  History,
  ArrowUpLeft,
  ShoppingBag,
  Package,
  Headphones,
  HelpCircle,
  Store,
  Settings,
  ChevronLeft,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { Product, Category, StoreSettings } from '../../types';
import { SmartImage } from './SmartImage';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenNotifications: () => void;
  onOpenAuth: () => void;
  unreadNotificationsCount?: number;
  storeSettings?: StoreSettings;
  products?: Product[];
  categories?: Category[];
  onSelectProduct?: (product: Product) => void;
  onSelectCategory?: (categoryId: string) => void;
}

const SEARCH_HISTORY_KEY = 'alwaqza_search_history';

function loadSearchHistory(): string[] {
  try {
    const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveSearchHistory(items: string[]) {
  try {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(items.slice(0, 12)));
  } catch {
    // ignore
  }
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  searchQuery,
  setSearchQuery,
  onOpenNotifications,
  onOpenAuth,
  unreadNotificationsCount = 0,
  storeSettings,
  products = [],
  categories = [],
  onSelectProduct,
  onSelectCategory,
}) => {
  const { currentUser, userProfile, isAdmin } = useAuth();
  const { itemCount, favorites } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>(loadSearchHistory);

  const desktopSearchRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - touchStartXRef.current;
    if (diff > 60) {
      setMobileMenuOpen(false);
      touchStartXRef.current = null;
    }
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchFocused(false);
  }, [currentTab]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        desktopSearchRef.current?.contains(target) ||
        mobileSearchRef.current?.contains(target)
      ) {
        return;
      }
      setSearchFocused(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavigate = (tab: string) => {
    setMobileMenuOpen(false);
    setSearchFocused(false);
    setCurrentTab(tab);
  };

  const recordSearchTerm = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setSearchHistory((prev) => {
      const next = [clean, ...prev.filter((item) => item !== clean)].slice(0, 10);
      saveSearchHistory(next);
      return next;
    });
  };

  const removeHistoryTerm = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSearchHistory((prev) => {
      const next = prev.filter((item) => item !== term);
      saveSearchHistory(next);
      return next;
    });
  };

  const clearHistory = () => {
    setSearchHistory([]);
    saveSearchHistory([]);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    recordSearchTerm(searchQuery);
    setMobileMenuOpen(false);
    setSearchFocused(false);
    setCurrentTab('products');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const handlePickSuggestionTerm = (term: string) => {
    setSearchQuery(term);
    recordSearchTerm(term);
    setSearchFocused(false);
    setCurrentTab('products');
  };

  const liveSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { products: [] as Product[], categories: [] as Category[] };
    const matchedCats = categories
      .filter((c) => c.active && c.name.toLowerCase().includes(q))
      .slice(0, 3);
    const matchedProds = products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.categoryName || '').toLowerCase().includes(q) ||
          (p.brand || '').toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 5);
    return { products: matchedProds, categories: matchedCats };
  }, [searchQuery, products, categories]);

  const showSuggestionsDropdown =
    searchFocused &&
    (searchQuery.trim().length > 0
      ? liveSuggestions.products.length > 0 || liveSuggestions.categories.length > 0
      : searchHistory.length > 0);

  const renderSearchDropdown = () => {
    if (!showSuggestionsDropdown) return null;
    const q = searchQuery.trim();
    return (
      <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-2xl border border-gray-200 shadow-2xl z-50 overflow-hidden text-xs max-h-80 overflow-y-auto">
        {q ? (
          <div className="p-2 space-y-2">
            {liveSuggestions.categories.length > 0 && (
              <div>
                <div className="px-2 py-1 text-[10px] font-bold text-gray-400">الأقسام المطابقة</div>
                {liveSuggestions.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSearchFocused(false);
                      if (onSelectCategory) onSelectCategory(cat.id);
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-rose-50 text-right cursor-pointer"
                  >
                    <span className="font-bold text-gray-900">{cat.name}</span>
                    <span className="text-[10px] text-rose-800 font-bold">قسم</span>
                  </button>
                ))}
              </div>
            )}

            {liveSuggestions.products.length > 0 && (
              <div>
                <div className="px-2 py-1 text-[10px] font-bold text-gray-400">اقتراحات المنتجات</div>
                {liveSuggestions.products.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => {
                      recordSearchTerm(prod.name);
                      setSearchFocused(false);
                      if (onSelectProduct) onSelectProduct(prod);
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-gray-50 text-right cursor-pointer"
                  >
                    <SmartImage
                      src={prod.images?.[0]}
                      alt={prod.name}
                      className="w-9 h-9 rounded-lg object-cover bg-gray-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">{prod.name}</p>
                      <span className="text-[10px] text-gray-400">{prod.categoryName}</span>
                    </div>
                    <span className="font-black text-rose-800 shrink-0">${prod.price}</span>
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => handlePickSuggestionTerm(q)}
              className="w-full py-2 text-center font-bold text-rose-800 bg-rose-50 hover:bg-rose-100 rounded-xl cursor-pointer"
            >
              عرض جميع نتائج «{q}»
            </button>
          </div>
        ) : (
          <div className="p-2.5 space-y-1.5">
            <div className="flex items-center justify-between px-1.5 pb-1 border-b border-gray-100">
              <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1">
                <History className="w-3.5 h-3.5" />
                سجل عمليات البحث
              </span>
              <button
                type="button"
                onClick={clearHistory}
                className="text-[11px] font-bold text-rose-700 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                مسح السجل
              </button>
            </div>
            {searchHistory.map((term) => (
              <div
                key={term}
                onClick={() => handlePickSuggestionTerm(term)}
                className="flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-gray-50 cursor-pointer group"
              >
                <span className="flex items-center gap-2 text-gray-700 font-medium truncate">
                  <ArrowUpLeft className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span className="truncate">{term}</span>
                </span>
                <button
                  type="button"
                  onClick={(e) => removeHistoryTerm(term, e)}
                  className="p-1 text-gray-400 hover:text-rose-700 cursor-pointer"
                  aria-label="حذف من السجل"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const showAnnouncement = storeSettings?.showAnnouncementBar !== false;
  const announcement =
    storeSettings?.announcementText || '«اخترها… ونحن نوصلها!» — اختيارك أسهل… ووصولك أسرع';

  const drawerGroups = [
    {
      id: 'shopping',
      title: 'التسوق',
      items: [
        {
          tab: 'products',
          label: 'جميع المنتجات والعروض',
          icon: ShoppingBag,
        },
        {
          tab: 'my_requests',
          label: 'طلبات التوفير بالروابط',
          icon: Link2,
        },
      ],
    },
    {
      id: 'orders',
      title: 'الطلبات',
      items: [
        {
          tab: 'my_orders',
          label: 'طلباتي وتتبع الشحنات',
          icon: Package,
        },
      ],
    },
    {
      id: 'support',
      title: 'التواصل والمساعدة',
      items: [
        {
          tab: 'contact',
          label: 'خدمة العملاء والتواصل',
          icon: Headphones,
        },
        {
          tab: 'faq',
          label: 'الأسئلة الشائعة',
          icon: HelpCircle,
        },
        {
          tab: 'about',
          label: 'من نحن - متجر الوقزة',
          icon: Store,
        },
      ],
    },
    {
      id: 'account_app',
      title: 'الحساب والتطبيق',
      items: [
        {
          tab: 'notifications',
          label: 'سجل الإشعارات',
          icon: Bell,
          badgeCount: unreadNotificationsCount,
        },
        {
          tab: 'settings',
          label: 'إعدادات التطبيق',
          icon: Settings,
        },
        {
          tab: 'privacy_policy',
          label: 'الخصوصية والأمان',
          icon: ShieldCheck,
        },
      ],
    },
  ];

  const userDisplayName =
    userProfile?.displayName || currentUser?.displayName || 'عميل متجر الوقزة';
  const userSubtext =
    currentUser?.email || userProfile?.phoneNumber || 'حساب مسجل في متجر الوقزة';

  const navigationDrawer = (
    <div
      className={`fixed inset-0 z-50 md:hidden ${
        mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!mobileMenuOpen}
    >
      {/* Backdrop */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 bg-gray-950/55 backdrop-blur-[2px] transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-over RTL Drawer (opens from the right side) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="القائمة الجانبية"
        dir="rtl"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`fixed top-0 bottom-0 right-0 w-[82vw] max-w-[340px] bg-white shadow-[-16px_0_40px_rgba(0,0,0,0.18)] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        {/* Drawer Header */}
        <div className="px-4 pt-4 pb-3.5 border-b border-gray-100 bg-white shrink-0">
          <div className="flex items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-3 min-w-0 text-right cursor-pointer group active:scale-[0.98] transition-transform"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border border-rose-100 shadow-xs overflow-hidden flex items-center justify-center p-1 shrink-0">
                <img
                  src="/assets/aistudio/SAVE_________________1199c6ee.jpg"
                  alt="شعار متجر الوقزة"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-black text-gray-900 leading-tight truncate">
                  متجر الوقزة
                </h2>
                <p className="text-[11px] font-medium text-gray-500 mt-0.5 truncate">
                  {storeSettings?.storeSlogan || 'اخترها… ونحن نوصلها!'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-rose-50 text-gray-500 hover:text-rose-800 border border-gray-200/80 flex items-center justify-center shrink-0 transition-colors active:scale-95 cursor-pointer"
              aria-label="إغلاق القائمة"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Authenticated User Profile Card / Guest Welcome */}
          {currentUser ? (
            <button
              type="button"
              onClick={() => handleNavigate('account')}
              className="mt-3.5 w-full flex items-center gap-3 p-2.5 rounded-2xl bg-rose-50/70 hover:bg-rose-50 border border-rose-100 text-right transition-colors active:scale-[0.99] cursor-pointer"
            >
              {userProfile?.photoURL ? (
                <img
                  src={userProfile.photoURL}
                  alt={userDisplayName}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-rose-800 text-white text-sm font-black flex items-center justify-center shrink-0 shadow-xs">
                  {userDisplayName.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-extrabold text-gray-900 truncate">
                  {userDisplayName}
                </p>
                <p className="text-[11px] text-gray-500 truncate mt-0.5">
                  {userSubtext}
                </p>
              </div>
              <ChevronLeft className="w-4 h-4 text-rose-700 shrink-0" />
            </button>
          ) : (
            <div className="mt-3.5 flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-800 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-gray-600 truncate">
                  أهلاً بك ضيفنا العزيز
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-[11px] font-bold shrink-0 transition-colors active:scale-95 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>دخول</span>
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Drawer Body */}
        <nav
          aria-label="أقسام التطبيق"
          className="flex-1 overflow-y-auto overscroll-contain px-3.5 py-3.5 space-y-4"
        >
          {/* Featured Action: External Product Request + Conditional Admin Portal */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => handleNavigate('request_link')}
              className={`w-full flex items-center justify-between gap-2.5 p-3 rounded-2xl text-right transition-all active:scale-[0.98] cursor-pointer shadow-xs ${
                currentTab === 'request_link'
                  ? 'bg-rose-950 text-white ring-2 ring-amber-400/70'
                  : 'bg-gradient-to-l from-rose-900 via-rose-800 to-rose-900 text-white hover:from-rose-950 hover:to-rose-900'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-400 text-rose-950 flex items-center justify-center shrink-0">
                  <LinkIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold leading-snug truncate">
                    أرسل رابط منتج خارجي لنوفرها لك
                  </p>
                  <p className="text-[10px] text-rose-100/90 mt-0.5 truncate">
                    خدمة التوفير الحصرية من المواقع العالمية
                  </p>
                </div>
              </div>
              <ChevronLeft className="w-4 h-4 text-amber-300 shrink-0" />
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavigate('admin')}
                className={`w-full flex items-center justify-between gap-2.5 p-3 rounded-2xl text-right border transition-all active:scale-[0.98] cursor-pointer ${
                  currentTab === 'admin'
                    ? 'bg-amber-100 border-amber-400 text-amber-950 ring-1 ring-amber-300'
                    : 'bg-amber-50 hover:bg-amber-100/80 border-amber-200 text-gray-900'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/25 text-amber-800 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold leading-snug truncate">
                      قائمة المسؤول والتحكم بالمتجر
                    </p>
                    <p className="text-[10px] text-amber-800/80 mt-0.5 truncate">
                      لوحة التحكم والإدارة
                    </p>
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4 text-amber-700 shrink-0" />
              </button>
            )}
          </div>

          {/* Categorized Navigation Groups */}
          {drawerGroups.map((group, groupIndex) => (
            <div
              key={group.id}
              className={groupIndex > 0 ? 'pt-3 border-t border-gray-100' : ''}
            >
              <h3 className="px-2 mb-1.5 text-[11px] font-extrabold text-gray-400">
                {group.title}
              </h3>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.tab;
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => handleNavigate(item.tab)}
                      className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 min-h-[46px] rounded-xl text-right transition-all active:scale-[0.98] cursor-pointer ${
                        isActive
                          ? 'bg-rose-50 text-rose-800 font-bold'
                          : 'text-gray-700 hover:bg-gray-50 active:bg-rose-50/50 font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'bg-rose-100/90 text-rose-800'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          <Icon className="w-[18px] h-[18px]" />
                        </span>
                        <span className="text-[13px] leading-snug truncate">
                          {item.label}
                        </span>
                      </span>

                      <span className="flex items-center gap-1.5 shrink-0">
                        {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                          <span className="min-w-[20px] h-5 px-1.5 rounded-lg bg-rose-800 text-white text-[10px] font-black flex items-center justify-center tabular-nums">
                            {item.badgeCount > 99 ? '99+' : item.badgeCount}
                          </span>
                        )}
                        <ChevronLeft
                          className={`w-4 h-4 ${
                            isActive ? 'text-rose-700' : 'text-gray-300'
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Subtle Drawer Footer */}
        <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/70 flex items-center justify-between text-[11px] text-gray-400 shrink-0">
          <span className="font-bold text-gray-500">متجر الوقزة</span>
          <span>اخترها… ونحن نوصلها!</span>
        </div>
      </aside>
    </div>
  );

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs transition-all"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
      {/* Top micro bar for store highlights */}
      {showAnnouncement && (
        <div className="bg-rose-900 text-white text-[11px] sm:text-xs py-1 px-3 md:px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-medium truncate">
              <span className="bg-amber-400 text-gray-950 px-1.5 py-0.2 rounded-full text-[10px] font-black shrink-0">
                الوقزة
              </span>
              <span className="truncate">{announcement}</span>
            </div>
            <div className="hidden md:flex items-center gap-4 text-rose-100 text-xs shrink-0">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                توفير أي منتج من المواقع الخارجية
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-rose-300" />
                توصيل سريع ودفع عند الاستلام
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2 sm:py-2.5">
        <div className="flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Logo & Brand Identity */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 cursor-pointer group shrink-0 active:scale-95 transition-transform text-right"
          >
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden shadow-xs border border-rose-100 bg-white flex items-center justify-center p-0.5">
              <img
                src="/assets/aistudio/SAVE_________________1199c6ee.jpg"
                alt="شعار متجر الوقزة"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-base sm:text-xl font-black text-gray-900 tracking-tight leading-none">
                  الوقـزة
                </span>
                <span className="text-[9px] sm:text-xs bg-rose-50 text-rose-800 font-bold px-1 py-0.2 rounded border border-rose-200">
                  متجر
                </span>
              </div>
              <span className="text-[9px] sm:text-[11px] font-semibold text-amber-700 leading-none mt-0.5 truncate">
                AL-WAQZA
              </span>
            </div>
          </button>

          {/* Search Bar (Desktop & Tablet) */}
          <div ref={desktopSearchRef} className="hidden md:flex flex-1 max-w-xl mx-4 relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن المنتجات، الساعات، الإلكترونيات، الأزياء..."
                className="w-full bg-gray-50 border border-gray-300 rounded-xl pr-11 pl-24 py-2 text-sm text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-rose-800 focus:border-rose-800 transition-all shadow-inner"
              />
              <Search className="w-5 h-5 text-gray-400 absolute right-3.5 top-2.5 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute left-16 top-2.5 text-gray-400 hover:text-gray-700 p-0.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute left-1.5 top-1.5 bottom-1.5 bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold px-3 rounded-lg transition-colors cursor-pointer"
              >
                بحث
              </button>
            </form>
            {renderSearchDropdown()}
          </div>

          {/* Top Quick Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Theme Toggle (Light / Dark) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 text-gray-600 hover:text-rose-800 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer active:scale-95"
              title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              aria-label={isDark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Signature CTA: Request External Link (Desktop/Large screen) */}
            <button
              type="button"
              onClick={() => handleNavigate('request_link')}
              className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-rose-800 via-rose-700 to-rose-900 hover:from-rose-900 hover:to-rose-950 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl shadow-xs border border-amber-400/40 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-5 h-5 rounded-full bg-amber-400 text-rose-950 flex items-center justify-center font-bold">
                <LinkIcon className="w-3 h-3 group-hover:rotate-45 transition-transform" />
              </div>
              <span>أرسل رابط المنتج</span>
              <span className="bg-amber-400/20 text-amber-200 text-[10px] px-1.5 py-0.5 rounded">
                نوفرها لك
              </span>
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenNotifications();
              }}
              className="relative p-1.5 sm:p-2 text-gray-600 hover:text-rose-800 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer active:scale-95"
              title="الإشعارات والتحديثات"
              aria-label="الإشعارات والتحديثات"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 bg-amber-500 text-rose-950 text-[9px] font-black rounded-full flex items-center justify-center ring-2 ring-white">
                  {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Wishlist (Desktop & Tablet — mobile uses BottomNav) */}
            <button
              type="button"
              onClick={() => handleNavigate('favorites')}
              className="hidden sm:flex relative p-1.5 sm:p-2 text-gray-600 hover:text-rose-800 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer active:scale-95"
              title="قائمة المفضلة"
              aria-label="قائمة المفضلة"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-800 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => handleNavigate('cart')}
              className="relative flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 p-1.5 sm:px-3 sm:py-2 rounded-xl transition-colors cursor-pointer active:scale-95"
              title="سلة المشتريات"
              aria-label="سلة المشتريات"
            >
              <ShoppingCart className="w-5 h-5 text-rose-800" />
              <span className="hidden sm:inline text-xs font-bold">السلة</span>
              {itemCount > 0 && (
                <span className="bg-rose-800 text-white text-[10px] sm:text-[11px] font-black px-1.5 py-0.2 rounded-full min-w-4 text-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Admin Portal Button — only shown to authenticated Admin / Staff */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavigate('admin')}
                className={`flex items-center gap-1.5 text-xs font-black px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border transition-all cursor-pointer active:scale-95 shadow-xs ${
                  currentTab === 'admin'
                    ? 'bg-amber-400 text-rose-950 border-amber-500 ring-2 ring-amber-300'
                    : 'bg-gradient-to-r from-amber-50 to-amber-100/90 text-amber-950 border-amber-300 hover:bg-amber-200/80'
                }`}
                title="قائمة المسؤول والتحكم بالمتجر"
              >
                <ShieldCheck className="w-4 h-4 text-amber-800" />
                <span className="hidden sm:inline">لوحة الإدارة</span>
                <span className="sm:hidden">إدارة</span>
              </button>
            )}

            {/* User Account / Profile */}
            {currentUser ? (
              <button
                type="button"
                onClick={() => handleNavigate('account')}
                className="p-1 sm:p-1.5 text-gray-700 hover:text-rose-800 hover:bg-gray-100 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                title="حسابي"
                aria-label="حسابي"
              >
                {userProfile?.photoURL ? (
                  <img
                    src={userProfile.photoURL}
                    alt={userProfile.displayName}
                    className="w-7 h-7 rounded-full object-cover border border-rose-300"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-rose-800 text-white text-xs font-bold flex items-center justify-center">
                    {(userProfile?.displayName || currentUser.email || 'ع')[0].toUpperCase()}
                  </div>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="flex items-center gap-1 bg-gray-900 hover:bg-black text-white text-xs font-bold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl transition-colors cursor-pointer active:scale-95"
                aria-label="تسجيل الدخول"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">دخول</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 p-2 text-gray-800 hover:text-rose-800 hover:bg-rose-50 rounded-xl active:scale-95 transition-all cursor-pointer flex items-center justify-center border border-gray-200/80 shadow-2xs"
              aria-label="القائمة الجانبية"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[2.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[2.2]" />
              )}
            </button>
          </div>
        </div>

        {/* Search Bar for Mobile */}
        <div ref={mobileSearchRef} className="mt-2 md:hidden relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن منتج، ماركة، أو قسم..."
              className="w-full bg-gray-100 border border-gray-200 rounded-xl pr-9 pl-18 py-2 text-sm text-gray-800 placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-rose-800 focus:outline-hidden"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-3 top-2.5 pointer-events-none" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute left-14 top-2 text-gray-400 hover:text-gray-700 p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="absolute left-1.5 top-1.5 bottom-1.5 bg-rose-800 active:bg-rose-900 text-white text-xs font-bold px-3 rounded-lg cursor-pointer"
            >
              بحث
            </button>
          </form>
          {renderSearchDropdown()}
        </div>
      </div>
    </header>
    {typeof document !== 'undefined'
      ? createPortal(navigationDrawer, document.body)
      : navigationDrawer}
    </>
  );
};
