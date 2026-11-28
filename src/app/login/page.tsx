"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  TreePine, 
  LogIn, 
  Lock, 
  Mail, 
  AlertCircle, 
  UserCheck, 
  Eye, 
  EyeOff, 
  Sparkles,
  ShieldCheck
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        router.push("/feed");
      } else {
        // رسالة خطأ عربية كريمة واضحة
        const rawErr = res.error || "";
        if (rawErr.toLowerCase().includes("invalid login credentials")) {
          setError("البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التأكد من كتابتها بشكل دقيق.");
        } else {
          setError(rawErr || "تعذر تسجيل الدخول. يرجى التحقق من صحة البيانات.");
        }
      }
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء تسجيل الدخول.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="max-w-md w-full rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-6 shadow-xl shadow-stone-200/50 dark:shadow-black/50 relative transition-all">
        
        {/* رأس البطاقة والشعار التراثي */}
        <div className="text-center space-y-2.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 border border-amber-500/40 flex items-center justify-center mx-auto shadow-md shadow-amber-900/20">
            <TreePine className="w-6 h-6 text-amber-100" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-amiri text-stone-900 dark:text-stone-100 tracking-tight">
            تسجيل دخول أبناء العشيرة
          </h1>
          <p className="text-xs text-stone-600 dark:text-stone-400 font-medium">
            المنصة الرسمية الموحدة لعشيرة الملالي العنزية بالنجف الأشرف
          </p>
        </div>

        {/* تنبيه الخطأ العربي الواضح */}
        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/50 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2.5 shadow-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 dark:text-rose-400" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* نموذج تسجيل الدخول */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* حقل البريد الإلكتروني */}
          <div className="space-y-1.5">
            <label className="font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>البريد الإلكتروني المعتمد</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full bg-stone-50 dark:bg-stone-950/70 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm transition shadow-inner font-sans"
            />
          </div>

          {/* حقل كلمة المرور مع زر العين لإظهار وإخفاء كلمة السر */}
          <div className="space-y-1.5">
            <label className="font-bold text-stone-800 dark:text-stone-200 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>كلمة المرور</span>
              </span>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 text-[11px] font-semibold select-none cursor-pointer"
                title={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              >
                {showPassword ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>إخفاء</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>إظهار كلمة السر</span>
                  </>
                )}
              </button>
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                className="w-full bg-stone-50 dark:bg-stone-950/70 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 pl-10 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm transition shadow-inner font-sans tracking-wider"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition p-1"
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* زر تسجيل الدخول الذهبي */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-black text-sm transition-all shadow-md shadow-amber-900/15 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {isLoading ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin text-stone-950" />
                <span>جارٍ التحقق والدخول...</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 text-stone-950" />
                <span>تسجيل الدخول إلى المنصة</span>
              </>
            )}
          </button>
        </form>

        {/* قسم إنشاء حساب جديد للمنتسبين */}
        <div className="pt-4 border-t border-stone-200 dark:border-stone-800 text-center space-y-2">
          <p className="text-xs text-stone-600 dark:text-stone-400">
            لست عضواً مسجلاً بعد في عشيرة الملالي؟
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline p-1"
          >
            <UserCheck className="w-4 h-4" />
            <span>تقديم طلب انتساب وتوثيق حساب جديد</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
