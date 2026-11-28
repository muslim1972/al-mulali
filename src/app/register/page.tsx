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
  HelpCircle,
  Sparkles
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { submitRegistration } = useAuth();

  // 1. البيانات الأساسية
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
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
        setSubmitSuccess(res.message);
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
            تم استلام طلب انتسابك بنجاح!
          </h2>
          <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed max-w-lg mx-auto">
            {submitSuccess}
          </p>
          <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 space-y-1">
            <p><strong>الاسم الرباعي:</strong> {fullName}</p>
            <p><strong>المحافظة والسكن:</strong> {governorate} — {district}</p>
            <p className="text-amber-700 dark:text-amber-400 font-bold">حالة الحساب: بانتظار اعتماد المشرفين (Pending Approval)</p>
          </div>
          <div className="pt-4 flex justify-center gap-3">
            <Link
              href="/"
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition shadow-sm"
            >
              العودة للرئيسية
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
          <UserCheck className="w-4 h-4" /> طلب انتساب لأبناء العشيرة
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold font-amiri text-stone-900 dark:text-stone-100">
          استمارة توثيق النسب لعشيرة الملالي العنزية
        </h1>
        <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm max-w-xl mx-auto">
          أحفاد الملة عبد الله والملة محمود — تُجمع هذه البيانات لبناء الروابط الشجرية بدقة متناهية تحت مظلة مجلس الإشراف.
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
        {/* 1. المعلومات الشخصية الأساسية */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
            <Users className="w-5 h-5" />
            <span>1. البيانات الشخصية الثبوتية</span>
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
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* البريد الإلكتروني */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200">البريد الإلكتروني (لتسجيل الدخول) *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
              />
              <span className="text-[10px] text-stone-500">لا يتطلب تحققاً من البريد خلال مرحلة التطوير الحالية.</span>
            </div>

            {/* الجنس */}
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200">الجنس *</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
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
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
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
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-rose-500"
              />
              <span className="text-[10px] text-stone-500 dark:text-stone-400">
                هذا الحقل يخضع للحصانة والستر الصارم ولا يظهر للأعضاء الذكور إطلاقاً.
              </span>
            </div>

            {/* رقم الهاتف الشخصي */}
            <div className="space-y-1.5 sm:col-span-2">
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
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
          </div>
        </div>

        {/* 2. الحالة الاجتماعية وسجل الزوجات */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base">
              <Heart className="w-5 h-5 text-rose-500" />
              <span>2. الحالة الاجتماعية والزوجات</span>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-stone-800 dark:text-stone-200 cursor-pointer">
              <input
                type="checkbox"
                checked={isMarried}
                onChange={(e) => setIsMarried(e.target.checked)}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 bg-stone-100 dark:bg-stone-950 border-stone-300 dark:border-stone-700"
              />
              <span>متزوج / متزوجة</span>
            </label>
          </div>

          {isMarried && (
            <div className="space-y-5">
              <div className="max-w-xs space-y-1.5 text-xs">
                <label className="font-semibold text-stone-800 dark:text-stone-200">عدد الزوجات (اختر من 1 إلى 4) *</label>
                <select
                  value={wivesCount}
                  onChange={(e) => handleWivesCountChange(Number(e.target.value))}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                >
                  <option value={1}>1 (زوجة واحدة)</option>
                  <option value={2}>2 (زوجتان)</option>
                  <option value={3}>3 (ثلاث زوجات)</option>
                  <option value={4}>4 (أربع زوجات)</option>
                </select>
              </div>

              <div className="space-y-4">
                {wives.map((wife, idx) => (
                  <div
                    key={wife.wife_number}
                    className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 space-y-3"
                  >
                    <div className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-400 text-[10px] flex items-center justify-center font-mono">
                        {wife.wife_number}
                      </span>
                      <span>بيانات الزوجة رقم ({wife.wife_number})</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="space-y-1">
                        <label className="text-stone-700 dark:text-stone-300 font-medium">اسم الزوجة *</label>
                        <input
                          type="text"
                          required
                          value={wife.wife_name}
                          onChange={(e) => handleWifeDetailChange(idx, "wife_name", e.target.value)}
                          placeholder="اسم الزوجة الكريمة"
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-stone-700 dark:text-stone-300 font-medium">عشيرة الزوجة *</label>
                        <input
                          type="text"
                          required
                          value={wife.wife_tribe}
                          onChange={(e) => handleWifeDetailChange(idx, "wife_tribe", e.target.value)}
                          placeholder="مثال: العنزية، الجبورية، الخفاجية..."
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-stone-700 dark:text-stone-300 font-medium">تاريخ الزواج</label>
                        <input
                          type="date"
                          value={wife.marriage_date}
                          onChange={(e) => handleWifeDetailChange(idx, "marriage_date", e.target.value)}
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3. سجل الأبناء الكلي والجدول المرقّم */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
            <Users className="w-5 h-5" />
            <span>3. جدول الأبناء (ذكوراً وإناثاً)</span>
          </div>

          <div className="max-w-xs space-y-1.5 text-xs">
            <label className="font-semibold text-stone-800 dark:text-stone-200">
              عدد الأبناء الكلي (ذكوراً وإناثاً) — إدخال رقمي يدوي *
            </label>
            <input
              type="number"
              min={0}
              max={30}
              value={childrenTotalCount}
              onChange={(e) => handleChildrenCountChange(e.target.value)}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 font-mono text-center font-bold text-base"
            />
          </div>

          {children.length > 0 && (
            <div className="space-y-4">
              <div className="text-xs font-semibold text-stone-600 dark:text-stone-400">
                جدول بيانات الأبناء ({children.length} سطر):
              </div>

              <div className="space-y-3">
                {children.map((child, idx) => (
                  <div
                    key={child.child_order}
                    className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 space-y-3 text-xs"
                  >
                    <div className="flex items-center justify-between text-amber-800 dark:text-amber-300 font-bold">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-400 text-[10px] flex items-center justify-center font-mono">
                          {child.child_order}
                        </span>
                        <span>الابن / الابنة #{child.child_order}</span>
                      </div>
                      <label className="flex items-center gap-1.5 text-[11px] text-stone-700 dark:text-stone-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={child.is_married}
                          onChange={(e) => handleChildDetailChange(idx, "is_married", e.target.checked)}
                          className="w-3.5 h-3.5 rounded text-amber-600 focus:ring-amber-500 bg-white dark:bg-stone-900 border-stone-300 dark:border-stone-700"
                        />
                        <span>متزوج / متزوجة</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-stone-600 dark:text-stone-400">اسم الابن / الابنة *</label>
                        <input
                          type="text"
                          required
                          value={child.name}
                          onChange={(e) => handleChildDetailChange(idx, "name", e.target.value)}
                          placeholder="الاسم الصريح"
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-1.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-stone-600 dark:text-stone-400">الجنس *</label>
                        <select
                          value={child.gender}
                          onChange={(e) => handleChildDetailChange(idx, "gender", e.target.value)}
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-2.5 py-1.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                        >
                          <option value="male">ذكر</option>
                          <option value="female">أنثى (محفوظة بالستر)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-stone-600 dark:text-stone-400">تاريخ الميلاد *</label>
                        <input
                          type="date"
                          required
                          value={child.dob}
                          onChange={(e) => handleChildDetailChange(idx, "dob", e.target.value)}
                          className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-2 py-1.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      {child.is_married && (
                        <div className="space-y-1 sm:col-span-4 bg-white dark:bg-stone-900/40 p-2.5 rounded-xl border border-stone-200 dark:border-stone-800">
                          <label className="text-stone-800 dark:text-stone-300 font-medium">عدد أبنائه (ذكوراً وإناثاً معاً):</label>
                          <input
                            type="number"
                            min={0}
                            value={child.children_count}
                            onChange={(e) => handleChildDetailChange(idx, "children_count", Number(e.target.value))}
                            className="w-32 bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-lg px-2 py-1 text-stone-900 dark:text-stone-100 font-mono text-center mr-2"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. عنوان السكن والمحافظة والحي */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-6 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-base border-b border-stone-100 dark:border-stone-800 pb-3">
            <MapPin className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <span>4. عنوان السكن والإقامة</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-stone-800 dark:text-stone-200">
                المحافظة (قائمة الـ 19 محافظة العراقية) *
              </label>
              <select
                size={5}
                value={governorate}
                onChange={(e) => handleGovernorateChange(e.target.value)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-2xl p-2 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 max-h-[140px] overflow-y-auto leading-relaxed"
              >
                {IRAQI_GOVERNORATES.map((gov) => (
                  <option key={gov} value={gov} className="py-1 px-2 rounded hover:bg-amber-100 dark:hover:bg-amber-600/20">
                    {gov}
                  </option>
                ))}
              </select>
              <span className="text-[10px] text-stone-500">القائمة منسدلة بطول 5 أسطر مع سكرول لسهولة الاختيار.</span>
            </div>

            <div className="space-y-1.5 relative">
              <label className="font-semibold text-stone-800 dark:text-stone-200 flex items-center justify-between">
                <span>الحي / القضاء (إدخال يدوي مع ذاكرة اقتراح ذكية) *</span>
                <span className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold">ذاكرة المحافظة مفعّلة</span>
              </label>
              <input
                type="text"
                required
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  setShowDistrictSuggestions(true);
                }}
                onFocus={() => setShowDistrictSuggestions(true)}
                placeholder="مثال: حي الغدير، الكوفة، المدينة القديمة..."
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
              />

              {showDistrictSuggestions && suggestedDistricts.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-2xl p-2 shadow-2xl max-h-40 overflow-y-auto space-y-1">
                  <div className="text-[10px] text-stone-500 px-2 py-0.5 border-b border-stone-100 dark:border-stone-800 font-semibold">
                    أحياء ومناطق مقترحة في {governorate}:
                  </div>
                  {suggestedDistricts
                    .filter((d) => !district.trim() || d.includes(district.trim()))
                    .map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setDistrict(item);
                          setShowDistrictSuggestions(false);
                        }}
                        className="w-full text-right px-2 py-1 text-xs text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-amber-600/20 rounded-lg transition"
                      >
                        {item}
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* زر الإرسال */}
        <div className="text-center pt-4 space-y-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-80 py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-extrabold text-base transition-all shadow-md shadow-amber-900/20 hover:scale-105 disabled:opacity-50"
          >
            {isSubmitting ? "جارٍ إرسال الطلب..." : "حفظ وإرسال طلب التسجيل"}
          </button>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            بالنقر على الإرسال، فإنك تؤكد صحة البيانات العشائرية وتنتظر إشعار اعتماد الحساب من المشرفين.
          </p>
        </div>
      </form>
    </div>
  );
}
