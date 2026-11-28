"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { TreePine, LogIn, Lock, Mail, AlertCircle, ArrowLeft, ShieldCheck, UserCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
        setError(res.error || "تعذر تسجيل الدخول. يرجى التحقق من صحة البيانات.");
      }
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 space-y-6 shadow-xl dark:shadow-2xl relative transition-colors">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 border border-amber-500/40 flex items-center justify-center mx-auto shadow-md">
            <TreePine className="w-6 h-6 text-amber-100" />
          </div>
          <h1 className="text-2xl font-bold font-amiri text-stone-900 dark:text-stone-100">
            تسجيل دخول أبناء العشيرة
          </h1>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            المنصة الرسمية الموحدة لعشيرة الملالي العنزية بالنجف الأشرف
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/50 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 dark:text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>البريد الإلكتروني</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>كلمة المرور</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold text-sm transition-all shadow-md disabled:opacity-50"
          >
            {isLoading ? "جارٍ التحقق..." : "تسجيل الدخول"}
          </button>
        </form>

        <div className="pt-4 border-t border-stone-200 dark:border-stone-800 text-center space-y-3">
          <p className="text-xs text-stone-600 dark:text-stone-400">
            لست عضواً مسجلاً بعد؟
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
          >
            <UserCheck className="w-4 h-4" />
            <span>تقديم طلب انتساب لعشيرة الملالي</span>
          </Link>
        </div>

        <div className="p-3 bg-stone-50 dark:bg-stone-950/60 rounded-xl border border-stone-200 dark:border-stone-800/80 text-[11px] text-stone-600 dark:text-stone-400 leading-relaxed text-center">
          💡 للتجربة السريعة: اكتب أي بريد (مثل <code className="text-amber-700 dark:text-amber-300 font-bold">muslimakkeel@gmail.com</code> للدخول بصلاحيات المطور، أو أي بريد تجريبي).
        </div>
      </div>
    </div>
  );
}
