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
  const { user, role, isSupervisor, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "الرئيسية والتراث", icon: BookOpen },
    { href: "/feed", label: "الحائط العام", icon: Home },
    { href: "/tree", label: "مشجر الأنساب", icon: TreePine },
    { href: "/biographies", label: "سير الأعلام", icon: Users },
    ...(isSupervisor ? [{ href: "/admin", label: "لوحة الاعتماد", icon: ShieldCheck }] : []),
  ];

  const getRoleBadge = (r: string) => {
    switch (r) {
      case "developer":
        return <span className="bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40 text-[11px] px-2 py-0.5 rounded-full font-bold">مطور المنظومة ⚙️</span>;
      case "sheikh":
        return <span className="bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 text-[11px] px-2 py-0.5 rounded-full font-bold">شيخ العشيرة 👑</span>;
      case "trustee":
        return <span className="bg-blue-500/20 text-blue-800 dark:text-blue-300 border border-blue-500/40 text-[11px] px-2 py-0.5 rounded-full font-bold">معتمد العشيرة 📜</span>;
      case "supervisor":
        return <span className="bg-purple-500/20 text-purple-800 dark:text-purple-300 border border-purple-500/40 text-[11px] px-2 py-0.5 rounded-full font-bold">مشرف المنصة 🛡️</span>;
      case "member":
        return <span className="bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 text-[11px] px-2 py-0.5 rounded-full">عضو العشيرة</span>;
      default:
        return null;
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 dark:bg-stone-900/95 border-b border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 transition-colors duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* الشعار واسم العشيرة الأصيل */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 border border-amber-500/40 flex items-center justify-center shadow-md shadow-amber-900/15 group-hover:scale-105 transition-transform">
              <TreePine className="w-5 h-5 text-amber-100" />
            </div>
            <div className="text-right">
              <div className="font-black text-base sm:text-lg text-stone-900 dark:text-stone-100 font-amiri leading-none group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                عشيرة الملالي العنزية
              </div>
              <div className="text-[10px] text-amber-700 dark:text-amber-400 font-medium mt-1 leading-none">
                أحفاد الملة عبد الله والملة محمود — النجف الأشرف
              </div>
            </div>
          </Link>

          {/* روابط سطح المكتب المعتدلة */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-100 dark:text-stone-300 dark:hover:text-amber-200 dark:hover:bg-stone-800"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* الجزء الأيسر: زر التبديل الليلي/النهاري + أزرار الدخول أو الملف */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* زر تبديل الوضع النهاري والليلي */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 transition"
              title={theme === "dark" ? "التحويل للوضع النهاري (فاتح)" : "التحويل للوضع الليلي (داكن)"}
              aria-label="تبديل وضع المظهر"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-stone-700" />
              )}
            </button>

            {/* إذا كان المستخدم مسجلاً دخوله */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800/80 hover:bg-stone-200 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-stone-950 font-bold text-xs ring-2 ring-amber-500/30">
                    {user.full_name ? user.full_name.slice(0, 1) : "👤"}
                  </div>
                  <div className="hidden sm:block text-right">
                    <div className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate max-w-[120px]">
                      {user.full_name}
                    </div>
                    <div>
                      {getRoleBadge(role)}
                    </div>
                  </div>
                </Link>

                <button
                  onClick={logout}
                  className="p-2 rounded-xl text-stone-500 hover:text-rose-600 dark:text-stone-400 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-transparent hover:border-rose-200 dark:hover:border-rose-800 transition"
                  title="تسجيل الخروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              /* إذا كان زائراً عاماً غير مسجل */
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 hover:from-amber-500 hover:to-amber-300 shadow-sm transition"
                >
                  <LogIn className="w-3.5 h-3.5 text-stone-950" />
                  <span>تسجيل الدخول</span>
                </Link>

                <Link
                  href="/register"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition"
                >
                  <UserCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>طلب انتساب</span>
                </Link>
              </div>
            )}

            {/* زر القائمة للهواتف */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700"
              aria-label="القائمة الرئيسية"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* قائمة الهاتف المحمول المنسدلة النظيفة */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-4 pt-3 pb-5 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"
                    : "text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {!user && (
            <div className="pt-3 border-t border-stone-200 dark:border-stone-800 grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-stone-950 text-xs font-bold shadow-sm"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>تسجيل الدخول</span>
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-bold"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>طلب انتساب</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
