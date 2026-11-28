"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { 
  IRAQI_GOVERNORATES, 
  getDistrictsForGovernorate, 
  saveDistrictToMemory 
} from "@/lib/iraq-data";
import { WifeEntry, ChildEntry, Gender, UserProfile } from "@/lib/types";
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
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
  Users,
  Trash2,
  Sparkles,
  TreePine,
  LogIn
} from "lucide-react";

export default function ProfilePage() {
  const { 
    user, 
    role, 
    isDeveloper, 
    changePassword, 
    updateProfileData, 
    loadFamilyDetails,
    isLoading: isAuthLoading 
  } = useAuth();

  // 1. البيانات الشخصية
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [motherName, setMotherName] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState<string>(IRAQI_GOVERNORATES[0]);
  const [district, setDistrict] = useState("");
  const [suggestedDistricts, setSuggestedDistricts] = useState<string[]>([]);
  const [showDistrictSuggestions, setShowDistrictSuggestions] = useState(false);
  const [bioText, setBioText] = useState("");

  // 2. سجل الزوجات
  const [isMarried, setIsMarried] = useState(false);
  const [wives, setWives] = useState<WifeEntry[]>([]);

  // 3. سجل الأبناء
  const [children, setChildren] = useState<ChildEntry[]>([]);

  // 4. قسم تغيير كلمة المرور
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // 5. حالة الحفظ العام
  const [isSavingData, setIsSavingData] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [saveErrorMsg, setSaveErrorMsg] = useState<string | null>(null);

  // تعبئة البيانات عند توفر المستخدم وجلب تفاصيل الأسرة من Supabase
  useEffect(() => {
    if (user) {
      setFullName(user.full_name || "");
      setDob(user.dob || "");
      setMotherName(user.mother_name || "");
      setPhone(user.phone || "");
      setGovernorate(user.governorate || IRAQI_GOVERNORATES[0]);
      setDistrict(user.district || "");
      setBioText(user.bio || "أحد أبناء عشيرة الملالي العنزية بالنجف الأشرف.");
      setSuggestedDistricts(getDistrictsForGovernorate(user.governorate || IRAQI_GOVERNORATES[0]));

      // جلب الزوجات والأبناء من قاعدة البيانات السحابية
      const fetchFamily = async () => {
        const details = await loadFamilyDetails(user.id);
        if (details.wives && details.wives.length > 0) {
          setIsMarried(true);
          setWives(details.wives);
        }
        if (details.children && details.children.length > 0) {
          setChildren(details.children);
        }
      };
      fetchFamily();
    }
  }, [user, loadFamilyDetails]);

  if (isAuthLoading) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center space-y-4">
        <Sparkles className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
        <p className="text-sm text-stone-600 dark:text-stone-300">جارٍ التحقق من جلسة المستخدم...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">
          <Lock className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold font-amiri text-stone-900 dark:text-stone-100">
            يرجى تسجيل الدخول أولاً
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            للوصول إلى صفحة إدارة ملفك الشخصي وتعديل كلمة السر وسجل أسرتك، يجب تسجيل الدخول بحسابك المعتمد في عشيرة الملالي.
          </p>
        </div>
        <div className="flex justify-center gap-3">
          <Link
            href="/login"
            className="px-6 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition shadow-sm flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>تسجيل الدخول</span>
          </Link>
          <Link
            href="/register"
            className="px-6 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-semibold text-xs hover:bg-stone-200 dark:hover:bg-stone-700 transition"
          >
            طلب انتساب جديد
          </Link>
        </div>
      </div>
    );
  }

  // معالجة تغيير المحافظة
  const handleGovChange = (gov: string) => {
    setGovernorate(gov);
    setSuggestedDistricts(getDistrictsForGovernorate(gov));
  };

  // إدارة الزوجات
  const handleAddWife = () => {
    if (wives.length >= 4) return;
    setWives([
      ...wives,
      {
        wife_number: wives.length + 1,
        wife_name: "",
        wife_tribe: "",
        marriage_date: ""
      }
    ]);
    setIsMarried(true);
  };

  const handleRemoveWife = (index: number) => {
    const updated = wives.filter((_, i) => i !== index).map((w, idx) => ({
      ...w,
      wife_number: idx + 1
    }));
    setWives(updated);
    if (updated.length === 0) setIsMarried(false);
  };

  const handleWifeChange = (index: number, field: keyof WifeEntry, val: string) => {
    const updated = [...wives];
    updated[index] = { ...updated[index], [field]: val };
    setWives(updated);
  };

  // إدارة الأبناء
  const handleAddChild = () => {
    setChildren([
      ...children,
      {
        child_order: children.length + 1,
        name: "",
        gender: "male",
        dob: "2000-01-01",
        is_married: false,
        children_count: 0
      }
    ]);
  };

  const handleRemoveChild = (index: number) => {
    const updated = children.filter((_, i) => i !== index).map((c, idx) => ({
      ...c,
      child_order: idx + 1
    }));
    setChildren(updated);
  };

  const handleChildChange = (index: number, field: keyof ChildEntry, val: any) => {
    const updated = [...children];
    updated[index] = { ...updated[index], [field]: val };
    setChildren(updated);
  };

  // حفظ كلمة المرور الجديدة
  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(null);

    if (newPassword.length < 6) {
      setPasswordError("كلمة المرور يجب أن لا تقل عن 6 خانات.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("كلمة المرور وتأكيدها غير متطابقين.");
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await changePassword(newPassword);
      if (res.success) {
        setPasswordSuccess("تم تحديث كلمة المرور الشخصية بنجاح في Supabase Auth!");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setPasswordError(res.error || "فشل تغيير كلمة المرور.");
      }
    } catch (err: any) {
      setPasswordError(err.message || "حدث خطأ غير متوقع.");
    } finally {
      setPasswordLoading(false);
    }
  };

  // حفظ كافة بيانات الملف الشخصي والأسرة في Supabase
  const handleSaveAllProfile = async () => {
    setIsSavingData(true);
    setSaveErrorMsg(null);
    setSaveSuccessMsg(null);

    try {
      saveDistrictToMemory(governorate, district);

      const res = await updateProfileData(
        {
          full_name: fullName,
          dob,
          mother_name: motherName,
          phone,
          governorate,
          district,
          bio: bioText
        },
        isMarried ? wives : [],
        children
      );

      if (res.success) {
        setSaveSuccessMsg("تم حفظ وتحديث بياناتك الشخصية وسجل الأسرة بنجاح في قاعدة البيانات السحابية!");
      } else {
        setSaveErrorMsg(res.error || "تعذر حفظ التعديلات.");
      }
    } catch (err: any) {
      setSaveErrorMsg(err.message || "حدث خطأ أثناء حفظ البيانات.");
    } finally {
      setIsSavingData(false);
    }
  };

  const getRoleBadge = (r: string) => {
    switch (r) {
      case "developer":
        return <span className="bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40 text-xs px-3 py-1 rounded-full font-bold">مطور المنظومة السيادي ⚙️</span>;
      case "sheikh":
        return <span className="bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 text-xs px-3 py-1 rounded-full font-bold">شيخ العشيرة 👑</span>;
      case "trustee":
        return <span className="bg-blue-500/20 text-blue-800 dark:text-blue-300 border border-blue-500/40 text-xs px-3 py-1 rounded-full font-bold">معتمد العشيرة للأنساب 📜</span>;
      case "supervisor":
        return <span className="bg-purple-500/20 text-purple-800 dark:text-purple-300 border border-purple-500/40 text-xs px-3 py-1 rounded-full font-bold">مشرف المنصة 🛡️</span>;
      default:
        return <span className="bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-300 border border-stone-300 dark:border-stone-700 text-xs px-3 py-1 rounded-full">عضو العشيرة</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* 1. بطاقة الهوية والعضوية العلوية */}
      <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-2xl relative overflow-hidden transition-colors">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-right">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-700 border-2 border-amber-500/50 flex items-center justify-center font-bold text-stone-950 text-3xl shadow-lg ring-4 ring-amber-500/20">
            {fullName ? fullName.slice(0, 1) : "👤"}
          </div>

          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <h1 className="text-2xl sm:text-3xl font-black font-amiri text-stone-900 dark:text-stone-100">
                {fullName || user.full_name}
              </h1>
              {getRoleBadge(user.role)}
              {user.is_approved ? (
                <span className="bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 text-[11px] px-2.5 py-0.5 rounded-full font-bold">
                  حساب معتمد وموثق ✓
                </span>
              ) : (
                <span className="bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/40 text-[11px] px-2.5 py-0.5 rounded-full font-bold">
                  قيد اعتماد المشرفين ⏳
                </span>
              )}
            </div>

            <p className="text-xs text-stone-600 dark:text-stone-400 font-mono">
              البريد المعتمد: {user.email}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-stone-600 dark:text-stone-400 pt-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {governorate} — {district || "لم يحدد الحي"}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                مواليد: {dob || "لم يحدد"}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {phone || "لم يسجل هاتف"}
              </span>
              <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-bold">
                <Users className="w-3.5 h-3.5" />
                الأبناء: {children.length} | الزوجات: {isMarried ? wives.length : 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* تنبيهات النجاح والخطأ للحفظ العام */}
      {saveSuccessMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}
      {saveErrorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/50 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{saveErrorMsg}</span>
        </div>
      )}

      {/* 2. بطاقة تغيير كلمة المرور الشخصية */}
      <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-xl transition-colors">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
          <KeyRound className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <span>تغيير كلمة المرور الخاصة بحسابك (Supabase Auth)</span>
        </div>

        <p className="text-xs text-stone-600 dark:text-stone-400">
          يمكنك في أي وقت تعيين كلمة مرور جديدة تعرفها أنت للدخول إلى حسابك بأمان وسرية تامة.
        </p>

        {passwordSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{passwordSuccess}</span>
          </div>
        )}
        {passwordError && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            <span>{passwordError}</span>
          </div>
        )}

        <form onSubmit={handleSavePassword} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200">
              كلمة المرور الجديدة (6 خانات كحد أدنى)
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="أدخل كلمة مرور جديدة"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono text-sm pl-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200">
              تأكيد كلمة المرور الجديدة
            </label>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="أعد كتابة كلمة المرور"
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono text-sm"
            />
          </div>

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              disabled={passwordLoading || !newPassword}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition shadow-sm disabled:opacity-50 flex items-center gap-2"
            >
              {passwordLoading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>جارٍ التحديث...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>تحديث كلمة المرور الآن</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* 3. بطاقة تعديل البيانات الشخصية والسكن */}
      <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-xl transition-colors">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
          <Edit3 className="w-5 h-5" />
          <span>تعديل البيانات الشخصية ومقر السكن</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
          {/* الاسم الرباعي */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="font-semibold text-stone-800 dark:text-stone-200">الاسم الرباعي واللقب *</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
            />
          </div>

          {/* المواليد */}
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>تاريخ الميلاد *</span>
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
            />
          </div>

          {/* اسم الأم الرباعي المصون */}
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center justify-between">
              <span className="flex items-center gap-1 text-rose-700 dark:text-rose-300">
                <Lock className="w-3.5 h-3.5 text-rose-500" />
                اسم الأم الرباعي
              </span>
              <span className="text-[10px] text-amber-700 dark:text-amber-400 font-bold">مصون بالستر الصارم</span>
            </label>
            <input
              type="text"
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
              placeholder="اسم الأم الرباعي"
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-500 text-sm"
            />
          </div>

          {/* رقم الهاتف */}
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>رقم الهاتف المعتمد</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono text-sm"
            />
          </div>

          {/* المحافظة */}
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>المحافظة</span>
            </label>
            <select
              value={governorate}
              onChange={(e) => handleGovChange(e.target.value)}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
            >
              {IRAQI_GOVERNORATES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* الحي أو القضاء مع الذاكرة */}
          <div className="space-y-1.5 sm:col-span-2 relative">
            <label className="font-semibold text-stone-800 dark:text-stone-200">الحي أو القضاء</label>
            <input
              type="text"
              value={district}
              onFocus={() => setShowDistrictSuggestions(true)}
              onChange={(e) => {
                setDistrict(e.target.value);
                setShowDistrictSuggestions(true);
              }}
              placeholder="أدخل اسم الحي"
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
            />
            {showDistrictSuggestions && suggestedDistricts.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-lg p-2 max-h-40 overflow-y-auto text-xs space-y-1">
                {suggestedDistricts
                  .filter((d) => d.toLowerCase().includes(district.toLowerCase()))
                  .map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setDistrict(d);
                        setShowDistrictSuggestions(false);
                      }}
                      className="w-full text-right px-3 py-1.5 rounded-lg hover:bg-amber-500/15 text-stone-800 dark:text-stone-200 transition"
                    >
                      {d}
                    </button>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. بطاقة إدارة الزوجات */}
      <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-xl transition-colors">
        <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base">
            <Heart className="w-5 h-5 text-rose-500" />
            <span>سجل الزوجات والعشائر</span>
          </div>

          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-bold text-stone-800 dark:text-stone-200">
              <input
                type="checkbox"
                checked={isMarried}
                onChange={(e) => {
                  setIsMarried(e.target.checked);
                  if (e.target.checked && wives.length === 0) {
                    handleAddWife();
                  }
                }}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
              />
              <span>متزوج</span>
            </label>

            {isMarried && wives.length < 4 && (
              <button
                type="button"
                onClick={handleAddWife}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/25 transition"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>إضافة زوجة</span>
              </button>
            )}
          </div>
        </div>

        {isMarried && wives.length > 0 ? (
          <div className="space-y-4 text-xs">
            {wives.map((wife, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 space-y-3 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-700 dark:text-amber-400">
                    الزوجة رقم ({wife.wife_number || idx + 1})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveWife(idx)}
                    className="p-1 rounded-lg text-rose-500 hover:bg-rose-500/10 transition"
                    title="حذف هذا السجل"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-stone-600 dark:text-stone-400">اسم الزوجة الرباعي</label>
                    <input
                      type="text"
                      value={wife.wife_name}
                      onChange={(e) => handleWifeChange(idx, "wife_name", e.target.value)}
                      placeholder="الاسم الرباعي"
                      className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-stone-600 dark:text-stone-400">عشيرة الزوجة</label>
                    <input
                      type="text"
                      value={wife.wife_tribe}
                      onChange={(e) => handleWifeChange(idx, "wife_tribe", e.target.value)}
                      placeholder="عشيرة الزوجة"
                      className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-stone-600 dark:text-stone-400">تاريخ الزواج</label>
                    <input
                      type="date"
                      value={wife.marriage_date}
                      onChange={(e) => handleWifeChange(idx, "marriage_date", e.target.value)}
                      className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {isMarried ? "لم يتم إدخال زوجات بعد. انقر على إضافة زوجة." : "الحالة الاجتماعية مسجلة كأعزب."}
          </p>
        )}
      </div>

      {/* 5. بطاقة إدارة الأبناء والذرية */}
      <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-xl transition-colors">
        <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base">
            <Users className="w-5 h-5 text-amber-500" />
            <span>سجل الأبناء والذرية ({children.length} مسجلين)</span>
          </div>

          <button
            type="button"
            onClick={handleAddChild}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/25 transition"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>إضافة ابن / ابنة</span>
          </button>
        </div>

        {children.length > 0 ? (
          <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
            <table className="w-full text-right text-xs">
              <thead className="bg-stone-100 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300 font-bold">
                <tr>
                  <th className="p-3 w-10 text-center">ت</th>
                  <th className="p-3 min-w-[150px]">اسم الابن / البنت *</th>
                  <th className="p-3 min-w-[100px]">الجنس</th>
                  <th className="p-3 min-w-[130px]">المواليد</th>
                  <th className="p-3 text-center min-w-[70px]">متزوج؟</th>
                  <th className="p-3 min-w-[90px]">عدد أحفاده</th>
                  <th className="p-3 text-center w-12">حذف</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900">
                {children.map((child, idx) => (
                  <tr key={idx} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/40">
                    <td className="p-3 text-center font-bold text-amber-700 dark:text-amber-400">
                      {idx + 1}
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={child.name}
                        onChange={(e) => handleChildChange(idx, "name", e.target.value)}
                        placeholder={`اسم الابن/البنت رقم ${idx + 1}`}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                    </td>
                    <td className="p-2">
                      <select
                        value={child.gender}
                        onChange={(e) => handleChildChange(idx, "gender", e.target.value as Gender)}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                      >
                        <option value="male">ذكر 👦</option>
                        <option value="female">أنثى 👧</option>
                      </select>
                    </td>
                    <td className="p-2">
                      <input
                        type="date"
                        value={child.dob}
                        onChange={(e) => handleChildChange(idx, "dob", e.target.value)}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        checked={child.is_married}
                        onChange={(e) => handleChildChange(idx, "is_married", e.target.checked)}
                        className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        min={0}
                        value={child.children_count}
                        onChange={(e) => handleChildChange(idx, "children_count", parseInt(e.target.value, 10) || 0)}
                        className="w-16 bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100 text-center focus:outline-none focus:border-amber-500"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => handleRemoveChild(idx)}
                        className="p-1 rounded text-rose-500 hover:bg-rose-500/10 transition"
                      >
                        <Trash2 className="w-4 h-4 mx-auto" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-stone-500 dark:text-stone-400">
            لم تسجل أبناء بعد. انقر على &quot;إضافة ابن / ابنة&quot; لإدخال أسمائهم ومواليدهم بدقة.
          </p>
        )}
      </div>

      {/* 6. بطاقة السيرة الذاتية */}
      <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-4 shadow-sm dark:shadow-xl transition-colors">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
          <FileText className="w-5 h-5" />
          <span>السيرة الذاتية التوثيقية لأبناء العشيرة</span>
        </div>

        <textarea
          rows={4}
          value={bioText}
          onChange={(e) => setBioText(e.target.value)}
          placeholder="اكتب نبذة أو سيرة توثيقية عن نشاطك ومكانتك..."
          className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-2xl p-4 text-stone-900 dark:text-stone-100 text-xs sm:text-sm focus:outline-none focus:border-amber-500 resize-none leading-relaxed"
        />
      </div>

      {/* 7. الزر الرئيسي لحفظ كافة البيانات السحابية */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>يتم حفظ البيانات وتشفيرها في قاعدة البيانات السحابية السيادية (Supabase).</span>
        </div>

        <button
          type="button"
          onClick={handleSaveAllProfile}
          disabled={isSavingData}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold text-sm transition-all shadow-lg shadow-amber-900/20 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSavingData ? (
            <>
              <Sparkles className="w-5 h-5 animate-spin" />
              <span>جارٍ الحفظ والمزامنة السحابية...</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>حفظ وتحديث كافة البيانات في قاعدة البيانات 💾</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
