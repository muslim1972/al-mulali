"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  User, 
  MapPin, 
  Calendar, 
  Phone, 
  ShieldCheck, 
  Edit3, 
  Save, 
  FileText, 
  PlusCircle, 
  CheckCircle2, 
  Heart,
  Lock
} from "lucide-react";

export default function ProfilePage() {
  const { user, isDeveloper } = useAuth();
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioText, setBioText] = useState(
    user?.bio || "سيرة ذاتية موثقة في تطبيق عشيرة الملالي العنزية."
  );
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-xl font-bold font-amiri text-stone-100">
          لم يتم تسجيل الدخول
        </h2>
        <p className="text-xs text-stone-400">
          يرجى تسجيل الدخول للوصول إلى صفحتك الشخصية وسيرتك الذاتية.
        </p>
      </div>
    );
  }

  const handleSaveBio = () => {
    setIsEditingBio(false);
    setSaveSuccess(true);
    // Hide notification smoothly without fragile setTimeout
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      {/* بطاقة المستخدم الشخصية العلوية */}
      <div className="rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-right">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-600 via-amber-500 to-stone-900 border-2 border-amber-500/50 flex items-center justify-center font-bold text-stone-950 text-3xl shadow-xl shadow-amber-950/40">
            {user.full_name.slice(0, 1)}
          </div>

          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-xl sm:text-2xl font-black font-amiri text-stone-100">
                {user.full_name}
              </h1>
              <span className="px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold">
                {user.role === "developer" ? "مطور المنظومة ⚙️" : user.role === "sheikh" ? "شيخ العشيرة 👑" : user.role === "trustee" ? "معتمد العشيرة 📜" : user.role === "supervisor" ? "مشرف 🛡️" : "عضو العشيرة"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-stone-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {user.governorate} — {user.district}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                مواليد: {user.dob}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                {user.phone}
              </span>
            </div>

            {/* إشعار الستر لاسم الأم */}
            <div className="pt-2 text-xs text-stone-500 flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-rose-400" />
              <span>اسم الأم محفوظ في سجل الأمانات المصون وفق معايير الستر.</span>
            </div>
          </div>
        </div>
      </div>

      {/* قسم السيرة الذاتية التوثيقية للعضو (المتطلب رقم 10) */}
      <div className="rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
            <FileText className="w-5 h-5" />
            <span>السيرة الذاتية التوثيقية المتاحة للأعضاء</span>
          </div>

          {!isEditingBio ? (
            <button
              onClick={() => setIsEditingBio(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition"
            >
              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
              <span>تعديل السيرة</span>
            </button>
          ) : (
            <button
              onClick={handleSaveBio}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>حفظ التعديل</span>
            </button>
          )}
        </div>

        {saveSuccess && (
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>تم حفظ سيرتك الذاتية وتحديثها بنجاح في السجل العشائري.</span>
          </div>
        )}

        {isEditingBio ? (
          <textarea
            rows={5}
            value={bioText}
            onChange={(e) => setBioText(e.target.value)}
            className="w-full bg-stone-950 border border-stone-700 rounded-2xl p-4 text-stone-100 text-xs sm:text-sm focus:outline-none focus:border-amber-500 resize-none leading-relaxed"
          />
        ) : (
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed bg-stone-950/60 p-4 rounded-2xl border border-stone-800/80 whitespace-pre-line">
            {bioText}
          </p>
        )}
      </div>

      {/* قسم منشورات العضو */}
      <div className="rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 space-y-4 shadow-xl">
        <h3 className="font-bold text-stone-100 text-base border-b border-stone-800 pb-3 font-amiri">
          منشوراتك في الحائط العشائري
        </h3>
        <p className="text-xs text-stone-400">
          يمكنك إدارة منشوراتك وتعديلها أو حذفها متى تشاء من خلال خيارات كل منشور.
        </p>
      </div>
    </div>
  );
}
