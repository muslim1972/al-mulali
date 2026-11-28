"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  IRAQI_GOVERNORATES, 
  getDistrictsForGovernorate, 
  saveDistrictToMemory 
} from "@/lib/iraq-data";
import { WifeEntry, ChildEntry, Gender } from "@/lib/types";
import { 
  UserCheck, 
  ShieldCheck, 
  Calendar, 
  Users, 
  MapPin, 
  Phone, 
  Heart, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  KeyRound,
  Eye,
  EyeOff,
  Sparkles,
  LogIn
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { submitRegistration } = useAuth();

  // 1. البيانات الأساسية
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [gender, setGender] = useState<Gender>("male");
  const [dob, setDob] = useState("");
  const [motherName, setMotherName] = useState("");
  const [phone, setPhone] = useState("");

  // 2. حالة الزواج والزوجات
  const [isMarried, setIsMarried] = useState(false);
  const [wivesCount, setWivesCount] = useState<number>(1);
  const [wives, setWives] = useState<WifeEntry[]>([
    { wife_number: 1, wife_name: "", wife_tribe: "", marriage_date: "" },
  ]);

  // 3. الأبناء
  const [childrenTotalCount, setChildrenTotalCount] = useState<number>(0);
  const [children, setChildren] = useState<ChildEntry[]>([]);

  // 4. السكن والمحافظة
  const [governorate, setGovernorate] = useState<string>(IRAQI_GOVERNORATES[0]);
  const [district, setDistrict] = useState("");
  const [suggestedDistricts, setSuggestedDistricts] = useState<string[]>(() =>
    getDistrictsForGovernorate(IRAQI_GOVERNORATES[0])
  );
  const [showDistrictSuggestions, setShowDistrictSuggestions] = useState(false);

  // 5. حالة الإرسال والنجاح
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // معالجة تغيير عدد الزوجات (1 إلى 4 فقط)
  const handleWivesCountChange = (count: number) => {
    setWivesCount(count);
    const updated: WifeEntry[] = [];
    for (let i = 1; i <= count; i++) {
      const existing = wives.find((w) => w.wife_number === i);
      updated.push(
        existing || {
          wife_number: i,
          wife_name: "",
          wife_tribe: "",
          marriage_date: "",
        }
      );
    }
    setWives(updated);
  };

  const handleWifeDetailChange = (
    index: number,
    field: keyof WifeEntry,
    value: string
  ) => {
    const updated = [...wives];
    updated[index] = { ...updated[index], [field]: value };
    setWives(updated);
  };

  // معالجة تغيير عدد الأبناء الكلي (يدوي)
  const handleChildrenCountChange = (valStr: string) => {
    const count = parseInt(valStr, 10);
    const validCount = isNaN(count) || count < 0 ? 0 : count;
    setChildrenTotalCount(validCount);

    const updated: ChildEntry[] = [];
    for (let i = 1; i <= validCount; i++) {
      const existing = children.find((c) => c.child_order === i);
      updated.push(
        existing || {
          child_order: i,
          name: "",
          gender: "male",
          dob: "",
          is_married: false,
          children_count: 0,
        }
      );
    }
    setChildren(updated);
  };

  const handleChildDetailChange = (
    index: number,
    field: keyof ChildEntry,
    value: any
  ) => {
    const updated = [...children];
    updated[index] = { ...updated[index], [field]: value };
    setChildren(updated);
  };

  // معالجة تغيير المحافظة وتحديث ذاكرة الأحياء
  const handleGovernorateChange = (gov: string) => {
    setGovernorate(gov);
    const memory = getDistrictsForGovernorate(gov);
    setSuggestedDistricts(memory);
  };

  // تقديم الطلب
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage("يرجى إدخال الاسم الرباعي كاملاً.");
      return;
    }
    if (!email.trim()) {
      setErrorMessage("يرجى إدخال البريد الإلكتروني للمتابعة.");
      return;
    }
    if (password) {
      if (password.length < 6) {
        setErrorMessage("كلمة المرور يجب أن لا تقل عن 6 خانات.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage("كلمة المرور وتأكيدها غير متطابقين.");
        return;
      }
    } else {
      setErrorMessage("يرجى تعيين كلمة مرور لحسابك الشخصي.");
      return;
    }

    if (!dob) {
      setErrorMessage("يرجى تحديد تاريخ الميلاد.");
      return;
    }
    if (!motherName.trim()) {
      setErrorMessage("يرجى إدخال اسم الأم الرباعي (محفوظ في ستر تام).");
      return;
    }
    if (!district.trim()) {
      setErrorMessage("يرجى تحديد الحي أو القضاء.");
      return;
    }

    setIsSubmitting(true);

    try {
      saveDistrictToMemory(governorate, district);

      const res = await submitRegistration({
        fullName,
        email,
        password,
        gender,
        dob,
        motherName,
        phone,
        governorate,
        district,
        wives: isMarried ? wives : [],
        children,
      });

      if (res.success) {
        setSubmitSuccess(res.message || "تم تسجيل طلبك بنجاح!");
      } else {
        setErrorMessage(res.error || "تعذر إرسال الطلب، يرجى المحاولة لاحقاً.");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "حدث خطأ غير متوقع أثناء إرسال الطلب.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="rounded-3xl bg-white dark:bg-stone-900 border border-emerald-500/50 p-8 text-center space-y-6 shadow-xl dark:shadow-2xl transition-colors">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-stone-900 dark:text-stone-100">
            تم استلام وتوثيق طلبك بنجاح!
          </h2>
          <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed max-w-lg mx-auto">
            {submitSuccess}
          </p>
          <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 space-y-1.5 text-right">
            <p><strong>الاسم الرباعي:</strong> {fullName}</p>
            <p><strong>البريد الإلكتروني:</strong> {email}</p>
            <p><strong>المحافظة والسكن:</strong> {governorate} — {district}</p>
            <p><strong>حالة الحساب:</strong> تم التوثيق في قاعدة البيانات السحابية (Supabase)</p>
          </div>
          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Link
              href="/login"
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition shadow-sm flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>الانتقال لتسجيل الدخول</span>
            </Link>
            <Link
              href="/"
              className="px-6 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-semibold text-sm hover:bg-stone-200 dark:hover:bg-stone-700 transition"
            >
              الصفحة الرئيسية
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* رأس الصفحة */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-400 text-xs font-bold">
          <UserCheck className="w-4 h-4" /> طلب انتساب وتوثيق حساب جديد
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold font-amiri text-stone-900 dark:text-stone-100">
          استمارة انتساب أبناء وبنات عشيرة الملالي العنزية
        </h1>
        <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm max-w-xl mx-auto">
          أحفاد الملة عبد الله والملة محمود بالنجف الأشرف — يمكنك إنشاء حسابك وتعيين كلمة المرور الخاصة بك لتوثيق نسبك في الشجرة.
        </p>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/50 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* نموذج الاستمارة المفصلة */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 1. المعلومات الشخصية الأساسية وبيانات الدخول */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
            <Users className="w-5 h-5" />
            <span>1. البيانات الشخصية الثبوتية وحساب الدخول</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {/* الاسم الرباعي */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-semibold text-stone-800 dark:text-stone-200">الاسم الرباعي واللقب *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثال: مسلم عقيل عبد الحسن العنزي"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            {/* البريد الإلكتروني */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-semibold text-stone-800 dark:text-stone-200">البريد الإلكتروني (المعتمد لتسجيل الدخول) *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono text-sm"
              />
            </div>

            {/* كلمة المرور الشخصية */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  كلمة المرور الخاصة بك *
                </span>
                <span className="text-[10px] text-stone-500">6 خانات على الأقل</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="اختر كلمة سر تتذكرها"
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

            {/* تأكيد كلمة المرور */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                تأكيد كلمة المرور *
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

            {/* الجنس */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200">الجنس *</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
              >
                <option value="male">ذكر (ابن العشيرة)</option>
                <option value="female">أنثى (بنت العشيرة - مشمولة بالستر التام)</option>
              </select>
            </div>

            {/* المواليد باليوم والشهر والسنة */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>المواليد (اليوم / الشهر / السنة) *</span>
              </label>
              <input
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            {/* اسم الأم الرباعي */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center justify-between">
                <span className="flex items-center gap-1 text-rose-700 dark:text-rose-300">
                  <Lock className="w-3.5 h-3.5 text-rose-500" />
                  اسم الأم الرباعي *
                </span>
                <span className="text-[10px] text-amber-700 dark:text-amber-400 font-bold">محجوب عن الذكور تماماً</span>
              </label>
              <input
                type="text"
                required
                value={motherName}
                onChange={(e) => setMotherName(e.target.value)}
                placeholder="أدخل اسم الأم الرباعي كاملاً"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-500 text-sm"
              />
              <span className="text-[10px] text-stone-500 dark:text-stone-400">
                هذا الحقل يخضع للحصانة والستر الصارم ولا يظهر للأعضاء الذكور إطلاقاً.
              </span>
            </div>

            {/* رقم الهاتف الشخصي */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>رقم الهاتف الشخصي المعتمد *</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+964 780 000 0000"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono text-sm"
              />
            </div>
          </div>
        </div>

        {/* 2. الحالة الاجتماعية والزوجات (شرطي) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base">
              <Heart className="w-5 h-5 text-rose-500" />
              <span>2. الحالة الاجتماعية وسجل الزوجات</span>
            </div>

            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isMarried}
                onChange={(e) => setIsMarried(e.target.checked)}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 border-stone-300 dark:border-stone-700"
              />
              <span className="text-xs font-bold text-stone-800 dark:text-stone-200">متزوج</span>
            </label>
          </div>

          {isMarried && (
            <div className="space-y-6 text-xs">
              {/* قائمة عدد الزوجات المنسدلة (1 إلى 4 فقط) */}
              <div className="space-y-1.5 max-w-xs">
                <label className="font-semibold text-stone-800 dark:text-stone-200">
                  عدد الزوجات (اختر من 1 إلى 4 فقط) *
                </label>
                <select
                  value={wivesCount}
                  onChange={(e) => handleWivesCountChange(parseInt(e.target.value, 10))}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm font-bold"
                >
                  <option value={1}>زوجة واحدة (1)</option>
                  <option value={2}>زوجتان (2)</option>
                  <option value={3}>ثلاث زوجات (3)</option>
                  <option value={4}>أربع زوجات (4)</option>
                </select>
              </div>

              {/* سطور بيانات الزوجات المتكررة بحسب العدد المختار */}
              <div className="space-y-4">
                {wives.map((wife, idx) => (
                  <div
                    key={wife.wife_number}
                    className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 space-y-3"
                  >
                    <div className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-rose-500" />
                      <span>بيانات الزوجة رقم ({wife.wife_number})</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-[11px] font-medium text-stone-600 dark:text-stone-400">اسم الزوجة الرباعي *</label>
                        <input
                          type="text"
                          required={isMarried}
                          value={wife.wife_name}
                          onChange={(e) => handleWifeDetailChange(idx, "wife_name", e.target.value)}
                          placeholder="الاسم الرباعي للزوجة"
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-xs"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-medium text-stone-600 dark:text-stone-400">عشيرة الزوجة *</label>
                        <input
                          type="text"
                          required={isMarried}
                          value={wife.wife_tribe}
                          onChange={(e) => handleWifeDetailChange(idx, "wife_tribe", e.target.value)}
                          placeholder="مثال: الجبور، بني حسن، العنزية..."
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-xs"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-medium text-stone-600 dark:text-stone-400">تاريخ الزواج</label>
                        <input
                          type="date"
                          value={wife.marriage_date}
                          onChange={(e) => handleWifeDetailChange(idx, "marriage_date", e.target.value)}
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3. سجل الأبناء الكلي والجدول التفاعلي */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base">
              <Users className="w-5 h-5 text-amber-500" />
              <span>3. سجل الأبناء والذرية (ذكوراً وإناثاً)</span>
            </div>
          </div>

          <div className="space-y-5 text-xs">
            {/* إدخال يدوي لعدد الأبناء الكلي */}
            <div className="max-w-xs space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200">
                عدد الأبناء الكلي (ذكوراً وإناثاً معاً)
              </label>
              <input
                type="number"
                min={0}
                max={30}
                value={childrenTotalCount === 0 ? "" : childrenTotalCount}
                onChange={(e) => handleChildrenCountChange(e.target.value)}
                placeholder="أدخل عدد الأبناء (مثلاً: 3)"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-bold text-sm"
              />
              <span className="text-[10px] text-stone-500">
                سيظهر جدول بالأسطر بعدد الأبناء المدخل أعلاه تلقائياً.
              </span>
            </div>

            {/* جدول الأبناء المرقم بالأسطر */}
            {children.length > 0 && (
              <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
                <table className="w-full text-right text-xs">
                  <thead className="bg-stone-100 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300 font-bold">
                    <tr>
                      <th className="p-3 w-10 text-center">ت</th>
                      <th className="p-3 min-w-[150px]">اسم الابن / البنت *</th>
                      <th className="p-3 min-w-[100px]">الجنس</th>
                      <th className="p-3 min-w-[130px]">المواليد (اليوم/الشهر/السنة)</th>
                      <th className="p-3 text-center min-w-[80px]">متزوج؟</th>
                      <th className="p-3 min-w-[100px]">عدد أبنائه</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900">
                    {children.map((child, idx) => (
                      <tr key={child.child_order} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/40">
                        <td className="p-3 text-center font-bold text-amber-700 dark:text-amber-400">
                          {child.child_order}
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            required
                            value={child.name}
                            onChange={(e) => handleChildDetailChange(idx, "name", e.target.value)}
                            placeholder={`اسم الابن رقم ${child.child_order}`}
                            className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                          />
                        </td>
                        <td className="p-2">
                          <select
                            value={child.gender}
                            onChange={(e) => handleChildDetailChange(idx, "gender", e.target.value as Gender)}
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
                            onChange={(e) => handleChildDetailChange(idx, "dob", e.target.value)}
                            className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <input
                            type="checkbox"
                            checked={child.is_married}
                            onChange={(e) => handleChildDetailChange(idx, "is_married", e.target.checked)}
                            className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 border-stone-300 dark:border-stone-700"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            min={0}
                            value={child.children_count}
                            onChange={(e) => handleChildDetailChange(idx, "children_count", parseInt(e.target.value, 10) || 0)}
                            className="w-20 bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100 text-center focus:outline-none focus:border-amber-500"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* 4. عنوان السكن (المحافظة والحي مع ذاكرة الاقتراحات) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
            <MapPin className="w-5 h-5" />
            <span>4. عنوان ومقر السكن الحالي</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {/* المحافظة (قائمة كامل محافظات العراق بطول 5 خيارات مع سكرول) */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200">
                المحافظة (اختر من محافظات العراق) *
              </label>
              <select
                size={5}
                value={governorate}
                onChange={(e) => handleGovernorateChange(e.target.value)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl p-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 overflow-y-auto leading-relaxed"
              >
                {IRAQI_GOVERNORATES.map((gov) => (
                  <option key={gov} value={gov} className="p-2 hover:bg-amber-500/20 rounded-lg cursor-pointer">
                    {gov}
                  </option>
                ))}
              </select>
            </div>

            {/* الحي / المنطقة مع ذاكرة اقتراحات سابقة للمحافظة */}
            <div className="space-y-1.5 relative">
              <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center justify-between">
                <span>الحي أو القضاء *</span>
                <span className="text-[10px] text-amber-700 dark:text-amber-400">مع ذاكرة اقتراحات</span>
              </label>
              <input
                type="text"
                required
                value={district}
                onFocus={() => setShowDistrictSuggestions(true)}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  setShowDistrictSuggestions(true);
                }}
                placeholder="أدخل اسم الحي أو القضاء"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
              />

              {/* قائمة الاقتراحات الذكية من ذاكرة المحافظة */}
              {showDistrictSuggestions && suggestedDistricts.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-lg p-2 max-h-48 overflow-y-auto text-xs space-y-1">
                  <div className="text-[10px] text-stone-400 px-2 py-1 font-bold">
                    أحياء مقترحة في {governorate}:
                  </div>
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

        {/* زر الحفظ والإرسال */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500 dark:text-stone-400 text-center sm:text-right">
            بالنقر على حفظ وإرسال، فإنك تؤكد صحة البيانات لغرض التوثيق العشائري الدقيق في الشجرة السحابية.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold text-sm transition-all shadow-md shadow-amber-900/20 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>جارٍ التوثيق والإرسال...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>حفظ وإنشاء حساب الانتساب</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
