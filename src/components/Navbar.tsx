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
        return <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs px-2.5 py-0.5 rounded-full font-bold">مطور المنظومة ⚙️</span>;
      case "sheikh":
        return <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-2.5 py-0.5 rounded-full font-bold">شيخ العشيرة 👑</span>;
      case "trustee":
        return <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs px-2.5 py-0.5 rounded-full font-bold">معتمد العشيرة 📜</span>;
      case "supervisor":
        return <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs px-2.5 py-0.5 rounded-full font-bold">مشرف المنصة 🛡️</span>;
      case "member":
        return <span className="bg-stone-500/20 text-stone-300 border border-stone-500/30 text-xs px-2.5 py-0.5 rounded-full">عضو العشيرة</span>;
      default:
        return <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs px-2.5 py-0.5 rounded-full">زائر كريم</span>;
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-stone-900/90 border-b border-stone-800 text-stone-100 transition-colors">
      {/* شريط الإشراف والمحاكاة للمهندس مسلم لاختبار الصلاحيات والستر النسوي */}
      <div className="bg-heritage-950/90 border-b border-amber-600/30 py-1 px-4 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-amber-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-semibold">بوابة التطوير والحوكمة B.R.I.C.K v4.0:</span>
          <span>الحساب الفعال: {user ? user.full_name : "زائر"}</span>
          {getRoleBadge(role)}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
            className="text-amber-400 hover:text-amber-300 underline font-medium text-xs flex items-center gap-1"
          >
            <span>اختبار أدوار الصلاحيات والستر النسوي ▾</span>
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة لاختبار الأدوار والستر النسوي فوراً */}
      {showRoleSwitcher && (
        <div className="bg-stone-950 border-b border-amber-500/40 p-3 shadow-xl">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-xs">
            <span className="text-stone-400 font-bold ml-2">تبديل الهوية للاختبار:</span>
            <button 
              onClick={() => { testSwitchRole("developer"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-amber-600/30 text-amber-200 border border-amber-500/50 hover:bg-amber-600/50"
            >
              مطور (م. مسلم)
            </button>
            <button 
              onClick={() => { testSwitchRole("sheikh"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-emerald-600/30 text-emerald-200 border border-emerald-500/50 hover:bg-emerald-600/50"
            >
              شيخ العشيرة
            </button>
            <button 
              onClick={() => { testSwitchRole("trustee"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-blue-600/30 text-blue-200 border border-blue-500/50 hover:bg-blue-600/50"
            >
              معتمد العشيرة
            </button>
            <button 
              onClick={() => { testSwitchRole("supervisor"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-purple-600/30 text-purple-200 border border-purple-500/50 hover:bg-purple-600/50"
            >
              مشرف
            </button>
            <button 
              onClick={() => { testSwitchRole("member", "male"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-stone-700 text-stone-200 border border-stone-600 hover:bg-stone-600"
            >
              عضو (ذكر)
            </button>
            <button 
              onClick={() => { testSwitchRole("member", "female"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-rose-900/40 text-rose-200 border border-rose-500/50 hover:bg-rose-900/60 font-semibold"
            >
              بنات العشيرة (أنثى - تجربة الشجرة الكاملة) 🌸
            </button>
            <button 
              onClick={() => { testSwitchRole("visitor"); setShowRoleSwitcher(false); }}
              className="px-2.5 py-1 rounded bg-stone-800 text-stone-400 border border-stone-700 hover:bg-stone-700"
            >
              زائر عام
            </button>
          </div>
        </div>
      )}

      {/* الشريط الأساسي للنافيجيشن */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* الشعار واسم العشيرة */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 via-amber-700 to-stone-900 border border-amber-500/40 flex items-center justify-center shadow-lg shadow-amber-900/20 group-hover:scale-105 transition-transform">
              <TreePine className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <div className="font-extrabold text-lg text-amber-400 tracking-wide font-amiri">
                عشيرة الملالي العنزية
              </div>
              <div className="text-[10px] text-stone-400">
                أبناء النجف الأشرف وقبيلة عنزة الوائلية
              </div>
            </div>
          </Link>

          {/* الروابط لسطح المكتب */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      : "text-stone-300 hover:bg-stone-800 hover:text-amber-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* الجزء الأيسر: تبديل الثيم + حساب المستخدم / تسجيل الدخول */}
          <div className="flex items-center gap-3">
            {/* زر الوضع الليلي/النهاري */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-stone-800 text-stone-300 hover:text-amber-300 hover:bg-stone-700 transition"
              title={theme === "dark" ? "التحويل للوضع النهاري" : "التحويل للوضع الليلي"}
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-200" />}
            </button>

            {/* بطاقة المستخدم أو أزرار الدخول والتسجيل */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-stone-800/80 hover:bg-stone-800 border border-stone-700/80 transition"
                  title="الانتقال إلى الملف الشخصي وإعداداته"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-stone-900 font-bold text-xs ring-2 ring-amber-500/40">
                    {user.avatar_url ? (
                      <span className="text-sm">👤</span>
                    ) : (
                      user.full_name.slice(0, 1)
                    )}
                  </div>
                  <div className="hidden sm:block text-right">
                    <div className="text-xs font-bold text-stone-200 truncate max-w-[130px]">
                      {user.full_name}
                    </div>
                    <div className="text-[10px] text-amber-400/80">
                      إعدادات الحساب
                    </div>
                  </div>
                </Link>

                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-stone-400 hover:text-rose-400 hover:bg-stone-800 transition"
                  title="تسجيل الخروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 transition shadow-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>تسجيل الدخول</span>
                </Link>
                <Link
                  href="/register"
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold text-stone-900 bg-amber-400 hover:bg-amber-300 transition shadow-md shadow-amber-950/40"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>طلب انتساب</span>
                </Link>
              </div>
            )}

            {/* زر القائمة للشاشات الصغيرة */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-stone-800 text-stone-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* قائمة الهاتف المحمول */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-800 bg-stone-900/98 px-4 pt-3 pb-5 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : "text-stone-300 hover:bg-stone-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          {!user && (
            <div className="pt-3 border-t border-stone-800 grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-stone-800 text-amber-300 border border-stone-700 text-sm font-medium"
              >
                <LogIn className="w-4 h-4" />
                تسجيل الدخول
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-amber-400 text-stone-900 text-sm font-bold"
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
