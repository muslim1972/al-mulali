"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { 
  ShieldCheck, 
  TreePine, 
  BookOpen, 
  User, 
  Sun, 
  Moon, 
  LogIn, 
  LogOut, 
  Menu, 
  X, 
  Home, 
  UserCheck, 
  Sparkles,
  Users
} from "lucide-react";

export const Navbar: React.FC = () => {
  const { user, role, isSupervisor, logout, testSwitchRole } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  const navLinks = [
    { href: "/", label: "صفحة الهبوط والتراث", icon: BookOpen },
    { href: "/feed", label: "الحائط العام", icon: Home },
    { href: "/tree", label: "شجرة العشيرة والأنساب", icon: TreePine },
    { href: "/biographies", label: "سير الأعلام والشهادات", icon: Users },
    ...(isSupervisor ? [{ href: "/admin", label: "لوحة الاعتماد والإشراف", icon: ShieldCheck }] : []),
  ];

  const getRoleBadge = (r: string) => {
    switch (r) {
      case "developer":
        return <span className="bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40 text-xs px-2.5 py-0.5 rounded-full font-bold">مطور المنظومة ⚙️</span>;
      case "sheikh":
        return <span className="bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 text-xs px-2.5 py-0.5 rounded-full font-bold">شيخ العشيرة 👑</span>;
      case "trustee":
        return <span className="bg-blue-500/20 text-blue-800 dark:text-blue-300 border border-blue-500/40 text-xs px-2.5 py-0.5 rounded-full font-bold">معتمد العشيرة 📜</span>;
      case "supervisor":
        return <span className="bg-purple-500/20 text-purple-800 dark:text-purple-300 border border-purple-500/40 text-xs px-2.5 py-0.5 rounded-full font-bold">مشرف المنصة 🛡️</span>;
      case "member":
        return <span className="bg-stone-200 dark:bg-stone-500/20 text-stone-700 dark:text-stone-300 border border-stone-300 dark:border-stone-500/30 text-xs px-2.5 py-0.5 rounded-full">عضو العشيرة</span>;
      default:
        return <span className="bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-500/40 text-xs px-2.5 py-0.5 rounded-full">زائر كريم</span>;
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 dark:bg-stone-900/90 border-b border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 transition-colors duration-200 shadow-sm">
      {/* شريط الإشراف والمحاكاة لاختبار الصلاحيات والستر النسوي */}
      <div className="bg-amber-100/80 dark:bg-heritage-950/90 border-b border-amber-300 dark:border-amber-600/30 py-1.5 px-4 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-stone-800 dark:text-amber-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span className="font-semibold">بوابة الحوكمة B.R.I.C.K v4.0:</span>
          <span>الحساب: {user ? user.full_name : "زائر"}</span>
          {getRoleBadge(role)}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
            className="text-amber-700 dark:text-amber-400 hover:underline font-bold text-xs flex items-center gap-1 cursor-pointer"
          >
            <span>محاكاة الأدوار والستر النسوي ▾</span>
          </button>
        </div>
      </div>

      {/* قائمة تبديل الأدوار والستر النسوي */}
      {showRoleSwitcher && (
        <div className="bg-stone-100 dark:bg-stone-950 border-b border-stone-300 dark:border-amber-500/40 p-3 shadow-xl transition-colors">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-xs">
            <span className="text-stone-600 dark:text-stone-400 font-bold ml-2">تبديل الرتبة للاختبار:</span>
            <button 
              onClick={() => { testSwitchRole("developer"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-400 dark:border-amber-500/50 hover:bg-amber-500/30"
            >
              مطور (م. مسلم عقيل)
            </button>
            <button 
              onClick={() => { testSwitchRole("sheikh"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-400 dark:border-emerald-500/50 hover:bg-emerald-500/30"
            >
              شيخ العشيرة
            </button>
            <button 
              onClick={() => { testSwitchRole("trustee"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-800 dark:text-blue-200 border border-blue-400 dark:border-blue-500/50 hover:bg-blue-500/30"
            >
              معتمد العشيرة
            </button>
            <button 
              onClick={() => { testSwitchRole("supervisor"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-800 dark:text-purple-200 border border-purple-400 dark:border-purple-500/50 hover:bg-purple-500/30"
            >
              مشرف
            </button>
            <button 
              onClick={() => { testSwitchRole("member", "male"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-300 dark:hover:bg-stone-700"
            >
              عضو العشيرة (ذكر)
            </button>
            <button 
              onClick={() => { testSwitchRole("member", "female"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-500/50 hover:bg-rose-200 dark:hover:bg-rose-900/60 font-semibold"
            >
              بنات العشيرة (أنثى - الشجرة الكاملة) 🌸
            </button>
            <button 
              onClick={() => { testSwitchRole("visitor"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400 border border-stone-300 dark:border-stone-700"
            >
              زائر عام
            </button>
          </div>
        </div>
      )}

      {/* الشريط الأساسي */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* الشعار واسم العشيرة */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 border border-amber-500/40 flex items-center justify-center shadow-md shadow-amber-900/20 group-hover:scale-105 transition-transform">
              <TreePine className="w-6 h-6 text-amber-100" />
            </div>
            <div>
              <div className="font-extrabold text-lg text-amber-700 dark:text-amber-400 tracking-wide font-amiri leading-none">
                عشيرة الملالي العنزية
              </div>
              <div className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">
                أحفاد الملة عبد الله والملة محمود — النجف الأشرف
              </div>
            </div>
          </Link>

          {/* روابط سطح المكتب */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-100 dark:text-stone-300 dark:hover:text-amber-200 dark:hover:bg-stone-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* الجزء الأيسر: زر التبديل الليلي/النهاري + الحساب */}
          <div className="flex items-center gap-2.5">
            {/* زر تبديل الوضع النهاري والليلي مع تحسين الاستجابة */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 transition"
              title={theme === "dark" ? "التحويل للوضع النهاري (فاتح)" : "التحويل للوضع الليلي (داكن)"}
              aria-label="تبديل وضع المظهر"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-stone-700" />
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800/80 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-300 dark:border-stone-700/80 transition"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-stone-950 font-bold text-xs ring-2 ring-amber-500/40">
                    {user.avatar_url ? (
                      <span className="text-sm">👤</span>
                    ) : (
                      user.full_name.slice(0, 1)
                    )}
                  </div>
                  <div className="hidden sm:block text-right">
                    <div className="text-xs font-bold text-stone-800 dark:text-stone-200 truncate max-w-[130px]">
                      {user.full_name}
                    </div>
                    <div className="text-[10px] text-amber-600 dark:text-amber-400/90 font-medium">
                      إعدادات الحساب
                    </div>
                  </div>
                </Link>

                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-stone-500 hover:text-rose-600 dark:text-stone-400 dark:hover:text-rose-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
                  title="تسجيل الخروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-bold text-amber-800 dark:text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 transition shadow-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>تسجيل الدخول</span>
                </Link>
                <Link
                  href="/register"
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-bold text-stone-950 bg-amber-500 hover:bg-amber-400 transition shadow-sm"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>طلب انتساب</span>
                </Link>
              </div>
            )}

            {/* زر القائمة للهواتف */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* قائمة الهاتف */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-4 pt-3 pb-5 space-y-1 shadow-lg">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium ${
                  isActive
                    ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"
                    : "text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          {!user && (
            <div className="pt-3 border-t border-stone-200 dark:border-stone-800 grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-amber-800 dark:text-amber-300 border border-stone-200 dark:border-stone-700 text-sm font-medium"
              >
                <LogIn className="w-4 h-4" />
                تسجيل الدخول
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-amber-500 text-stone-950 text-sm font-bold"
              >
                <UserCheck className="w-4 h-4" />
                طلب انتساب
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
