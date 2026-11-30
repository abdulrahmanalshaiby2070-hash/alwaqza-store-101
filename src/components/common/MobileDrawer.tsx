import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ShoppingBag,
  Link as LinkIcon,
  ClipboardList,
  Truck,
  Headphones,
  HelpCircle,
  Info,
  Bell,
  Settings,
  ShieldCheck,
  ChevronLeft,
  User as UserIcon,
} from 'lucide-react';
import type { User as FirebaseUser } from 'firebase/auth';
import { UserProfile } from '../../types';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: string;
  onNavigate: (tab: string) => void;
  onOpenAuth: () => void;
  currentUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  unreadNotificationsCount?: number;
}

interface DrawerNavItem {
  tab: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeText?: string;
  badgeCount?: number;
}

interface DrawerGroup {
  id: string;
  title: string;
  items: DrawerNavItem[];
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  currentTab,
  onNavigate,
  onOpenAuth,
  currentUser,
  userProfile,
  isAdmin,
  unreadNotificationsCount = 0,
}) => {
  const [avatarError, setAvatarError] = useState(false);

  const photoUrl = userProfile?.photoURL || currentUser?.photoURL || '';
  const displayName =
    userProfile?.displayName ||
    currentUser?.displayName ||
    (currentUser?.isAnonymous ? 'ضيف متجر الوقزة' : 'عميل متجر الوقزة');
  const secondaryInfo = currentUser
    ? currentUser.isAnonymous
      ? 'تصفح كضيف · اضغط لعرض حسابك'
      : currentUser.email || userProfile?.phoneNumber || 'عضو متجر الوقزة'
    : '';

  useEffect(() => {
    setAvatarError(false);
  }, [photoUrl]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const groups: DrawerGroup[] = [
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
          icon: ClipboardList,
        },
        {
          tab: 'request_link',
          label: 'أرسل رابط منتج خارجي لنوفرها لك',
          icon: LinkIcon,
          badgeText: 'خدمة حصرية',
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
          icon: Truck,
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
          icon: Info,
        },
      ],
    },
    {
      id: 'account-app',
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

  const handleItemSelect = (tab: string) => {
    onNavigate(tab);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      dir="rtl"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 md:hidden ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Semi-transparent dark backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Right-aligned sliding navigation drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="القائمة الجانبية - متجر الوقزة"
        className={`fixed inset-y-0 right-0 w-[82vw] max-w-[340px] bg-white shadow-2xl flex flex-col rounded-l-2xl overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        {/* Elegant Branded Header */}
        <div
          className="bg-gradient-to-bl from-rose-900 via-rose-900 to-rose-950 text-white px-4 pb-4 shrink-0"
          style={{
            paddingTop: 'calc(env(safe-area-inset-top, 0px) + 16px)',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-[#ffffff] p-1 shadow-md border border-white/25 shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/aistudio/SAVE_________________1199c6ee.jpg"
                  alt="شعار متجر الوقزة"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-black text-white leading-tight truncate">
                  متجر الوقزة
                </h2>
                <p className="text-[11px] text-rose-100/90 font-medium mt-0.5 leading-snug">
                  أهلاً بك، اخترها ونحن نوصلها!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق القائمة الجانبية"
              className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Authenticated user info or quick sign-in trigger */}
          {currentUser ? (
            <button
              type="button"
              onClick={() => handleItemSelect('account')}
              className={`mt-3.5 w-full flex items-center justify-between gap-2.5 p-2.5 rounded-xl border transition-all active:scale-[0.99] text-right cursor-pointer ${
                currentTab === 'account'
                  ? 'bg-white/20 border-amber-300/60'
                  : 'bg-white/10 hover:bg-white/15 border-white/15'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {photoUrl && !avatarError ? (
                  <img
                    src={photoUrl}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white/40 shrink-0 bg-white"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-amber-400 text-rose-950 text-sm font-black flex items-center justify-center shrink-0 border-2 border-white/30">
                    {(displayName || 'ع')[0].toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-white truncate">{displayName}</p>
                  <p className="text-[11px] text-rose-100/80 truncate mt-0.5">{secondaryInfo}</p>
                </div>
              </div>
              <ChevronLeft className="w-4 h-4 text-rose-200 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="mt-3.5 w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all active:scale-[0.99] text-right cursor-pointer"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <UserIcon className="w-4 h-4 text-amber-300" />
                </span>
                <span className="text-xs font-bold text-white truncate">
                  تسجيل الدخول أو إنشاء حساب
                </span>
              </span>
              <ChevronLeft className="w-4 h-4 text-rose-200 shrink-0" />
            </button>
          )}
        </div>

        {/* Scrollable Navigation Groups */}
        <nav
          aria-label="أقسام القائمة الجانبية"
          className="flex-1 overflow-y-auto overscroll-contain px-3.5 py-4 space-y-4 bg-white"
        >
          {/* Admin shortcut preserved when user has admin/staff permissions */}
          {isAdmin && (
            <div className="pb-1">
              <button
                type="button"
                onClick={() => handleItemSelect('admin')}
                className={`w-full min-h-[48px] flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border transition-all duration-150 active:scale-[0.98] text-right cursor-pointer ${
                  currentTab === 'admin'
                    ? 'bg-rose-50 border-rose-300 text-rose-800 font-bold'
                    : 'bg-amber-50 hover:bg-amber-100/70 dark:hover:bg-amber-900/30 border-amber-200 dark:border-amber-700/40 text-gray-900 font-bold'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      currentTab === 'admin'
                        ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-800'
                        : 'bg-amber-400/25 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    <ShieldCheck className="w-4.5 h-4.5" />
                  </span>
                  <span className="text-xs truncate">قائمة المسؤول والتحكم بالمتجر</span>
                </span>
                <span className="text-[10px] font-extrabold text-rose-800 shrink-0">
                  لوحة التحكم
                </span>
              </button>
            </div>
          )}

          {groups.map((group, groupIndex) => (
            <div
              key={group.id}
              className={groupIndex > 0 ? 'pt-3 border-t border-gray-100' : ''}
            >
              <div className="px-2.5 pb-1.5 text-[11px] font-bold text-gray-400">
                {group.title}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.tab;

                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => handleItemSelect(item.tab)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full min-h-[46px] flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-right transition-all duration-150 active:scale-[0.98] cursor-pointer ${
                        isActive
                          ? 'bg-rose-50 text-rose-800 font-bold'
                          : 'text-gray-700 hover:bg-gray-50 dark:hover:bg-zinc-800/70 font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-800'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <span className="text-[13px] leading-snug truncate">
                          {item.label}
                        </span>
                      </span>

                      <span className="flex items-center gap-1.5 shrink-0">
                        {item.badgeText && (
                          <span
                            className={`text-[10px] font-bold ${
                              isActive ? 'text-rose-800' : 'text-amber-700'
                            }`}
                          >
                            {item.badgeText}
                          </span>
                        )}
                        {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                          <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-rose-800 text-white text-[10px] font-black flex items-center justify-center tabular-nums">
                            {item.badgeCount > 99 ? '99+' : item.badgeCount}
                          </span>
                        )}
                        <ChevronLeft
                          className={`w-4 h-4 ${
                            isActive ? 'text-rose-800' : 'text-gray-300'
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
        <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 text-center shrink-0">
          <p className="text-[11px] font-semibold text-gray-400">
            متجر الوقزة · تسوّق آمن وتوصيل سريع
          </p>
        </div>
      </aside>
    </div>,
    document.body
  );
};
