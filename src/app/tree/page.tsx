"use client";

import React, { useState, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  TreePine, 
  Search, 
  Filter, 
  Calendar, 
  Eye, 
  EyeOff, 
  Users, 
  ChevronDown, 
  ChevronLeft, 
  Sparkles,
  Info,
  Crown,
  UserCheck,
  ScrollText
} from "lucide-react";
import { TreeNode, Gender } from "@/lib/types";

// بذور شجرة الأنساب التاريخية لعشيرة الملالي العنزية بالنجف الأشرف
// تتسلسل تاريخياً من الجد المؤسس الـمُلّة عبد الله ثم ولده الـمُلّة محمود إلى الأجيال المعاصرة
const INITIAL_TREE_DATA: TreeNode[] = [
  {
    id: "root-1",
    name: "الجد المؤسس الـمُلّة عبد الله بن وائل العنزي",
    gender: "male",
    father_id: null,
    generation_level: 1,
    birth_year: 1720,
    death_year: 1795,
    title: "الجد الأعلى المستقر بالنجف الأشرف وسادن الروضة الحيدرية",
    notes: "نزل بالنجف الأشرف قبل ما يربو على 300 عام، وتولى سدانة الحرم الغروي الشريف وشؤون خزانته وتأسيس الكتاتيب.",
  },
  {
    id: "gen2-1",
    name: "الـمُلّة محمود بن الملا عبد الله العنزي",
    gender: "male",
    father_id: "root-1",
    generation_level: 2,
    birth_year: 1750,
    death_year: 1825,
    title: "سادن الروضة الحيدرية وعميد الأسرة",
    notes: "توارث سدانة المشهد الحيدري الشريف والخدمة العلوية وتدريس العلوم الشرعية في النجف.",
  },
  {
    id: "gen2-2",
    name: "حسن بن الملا عبد الله العنزي",
    gender: "male",
    father_id: "root-1",
    generation_level: 2,
    birth_year: 1755,
    death_year: 1828,
    title: "رأس الفرع الثاني",
  },
  // أنثى من الجيل الثاني (تخضع للستر الصارم)
  {
    id: "gen2-3",
    name: "علوية بنت الملا عبد الله العنزي",
    gender: "female",
    father_id: "root-1",
    generation_level: 2,
    birth_year: 1758,
    death_year: 1830,
    title: "سيدة فاضلة ومربية جليلة",
  },
  {
    id: "gen3-1",
    name: "عقيل بن الملا محمود العنزي",
    gender: "male",
    father_id: "gen2-1",
    generation_level: 3,
    birth_year: 1785,
    death_year: 1860,
    title: "وجيه العشيرة وسادن الحرم في النجف",
  },
  {
    id: "gen3-2",
    name: "محمد بن الملا محمود العنزي",
    gender: "male",
    father_id: "gen2-1",
    generation_level: 3,
    birth_year: 1790,
    death_year: 1865,
  },
  // أنثى من الجيل الثالث
  {
    id: "gen3-3",
    name: "زينب بنت الملا محمود العنزي",
    gender: "female",
    father_id: "gen2-1",
    generation_level: 3,
    birth_year: 1795,
    death_year: 1870,
  },
  {
    id: "gen4-1",
    name: "عبد الحسن بن عقيل العنزي",
    gender: "male",
    father_id: "gen3-1",
    generation_level: 4,
    birth_year: 1825,
    death_year: 1905,
    title: "وجيه الأسرة في النجف الأشرف",
  },
  {
    id: "gen5-1",
    name: "عقيل الثاني بن عبد الحسن العنزي",
    gender: "male",
    father_id: "gen4-1",
    generation_level: 5,
    birth_year: 1865,
    death_year: 1940,
    title: "من وجهاء العشيرة ومشاركي ثورة العشرين 1920م",
  },
  {
    id: "gen6-1",
    name: "عبد الحسن الثاني بن عقيل العنزي",
    gender: "male",
    father_id: "gen5-1",
    generation_level: 6,
    birth_year: 1915,
    death_year: 1990,
    title: "عميد الأسرة ووجيه عشائري مرموق",
  },
  // أنثى من الجيل السادس
  {
    id: "gen6-2",
    name: "فاطمة بنت عقيل الثاني العنزي",
    gender: "female",
    father_id: "gen5-1",
    generation_level: 6,
    birth_year: 1920,
    death_year: 1998,
  },
  // الجيل السابع (والد المطور وإخوته)
  {
    id: "gen7-0",
    name: "عقيل الثالث بن عبد الحسن العنزي",
    gender: "male",
    father_id: "gen6-1",
    generation_level: 7,
    birth_year: 1945,
    death_year: 2018,
    title: "وجيه وعميد الأسرة",
  },
  // الجيل الثامن (المطور م. مسلم عقيل وإخوانه وأخواته)
  {
    id: "gen8-1",
    name: "م. مسلم عقيل عبد الحسن العنزي",
    gender: "male",
    father_id: "gen7-0",
    generation_level: 8,
    birth_year: 1972,
    title: "مطور المنظومة ومهندس النظم المعماري",
    is_living: true,
    notes: "مؤلف إطار عمل B.R.I.C.K ومحرك الإنفاذ الحتمي v4.0.",
  },
  {
    id: "gen8-2",
    name: "أحمد عقيل عبد الحسن العنزي",
    gender: "male",
    father_id: "gen7-0",
    generation_level: 8,
    birth_year: 1975,
    is_living: true,
  },
  {
    id: "gen8-3",
    name: "فاطمة بنت عقيل عبد الحسن العنزي",
    gender: "female",
    father_id: "gen7-0",
    generation_level: 8,
    birth_year: 1978,
    is_living: true,
  },
  // الجيل التاسع (الأبناء المعاصرون)
  {
    id: "gen9-1",
    name: "علي مسلم عقيل العنزي",
    gender: "male",
    father_id: "gen8-1",
    generation_level: 9,
    birth_year: 2002,
    is_living: true,
  },
  {
    id: "gen9-2",
    name: "مريم مسلم عقيل العنزي",
    gender: "female",
    father_id: "gen8-1",
    generation_level: 9,
    birth_year: 2006,
    is_living: true,
  }
];

export default function ClanTreePage() {
  const { user, gender } = useAuth();
  
  // معيار الستر الصارم: الإناث تظهر فقط إذا كان المستخدم المسجل أنثى
  const canViewFemales = user !== null && gender === "female";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReferenceId, setSelectedReferenceId] = useState<string>("");
  const [activeGeneration, setActiveGeneration] = useState<number | "all">("all");
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);

  // تصفية أفراد الشجرة وفق معيار الستر (Strict Gender Privacy)
  const visibleNodes = useMemo(() => {
    return INITIAL_TREE_DATA.filter((node) => {
      if (node.gender === "male") return true;
      return canViewFemales;
    });
  }, [canViewFemales]);

  // محرك استخراج الجيل / الطبقة الواحدة (نافذة 25 سنة حول الشخص المرجع Refrance)
  const cohortResults = useMemo(() => {
    if (!selectedReferenceId) return null;
    const refPerson = INITIAL_TREE_DATA.find((n) => n.id === selectedReferenceId);
    if (!refPerson || !refPerson.birth_year) return null;

    const refYear = refPerson.birth_year;
    const minYear = refYear - 12;
    const maxYear = refYear + 12;

    const cohortMembers = visibleNodes.filter(
      (n) => n.birth_year && n.birth_year >= minYear && n.birth_year <= maxYear
    );

    return {
      referencePerson: refPerson,
      refYear,
      windowSpan: `من ${minYear}م إلى ${maxYear}م (طبقة 25 سنة)`,
      members: cohortMembers,
    };
  }, [selectedReferenceId, visibleNodes]);

  // تصفية البحث
  const filteredNodes = useMemo(() => {
    return visibleNodes.filter((node) => {
      const matchesSearch = searchQuery.trim() === "" || node.name.includes(searchQuery);
      const matchesGen = activeGeneration === "all" || node.generation_level === activeGeneration;
      return matchesSearch && matchesGen;
    });
  }, [visibleNodes, searchQuery, activeGeneration]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* رأس الصفحة مع شارة الستر ودعم الوضعين */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-6 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-400 text-xs font-bold mb-2">
            <TreePine className="w-4 h-4" /> المشجر الجيني وسلسلة النسب
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-amiri text-stone-900 dark:text-stone-100">
            شجرة أنساب عشيرة الملالي العنزية
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
            سلسلة النسب المتصلة من الجد المؤسس <strong>الـمُلّة عبد الله</strong> ونجله <strong>الـمُلّة محمود</strong> إلى الأجيال المعاصرة.
          </p>
        </div>

        {/* مؤشر حالة الستر النسوي */}
        <div className={`p-3.5 rounded-2xl border text-xs flex items-center gap-2.5 transition-colors ${
          canViewFemales 
            ? "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-500/50 text-rose-900 dark:text-rose-200" 
            : "bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 shadow-sm"
        }`}>
          {canViewFemales ? (
            <>
              <Eye className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
              <div>
                <strong className="block text-rose-800 dark:text-rose-300 font-bold">بوابة بنات العشيرة مفعّلة 🌸</strong>
                <span>تظهر الشجرة كاملة بذكورها وإناثها لحسابك المصرح.</span>
              </div>
            </>
          ) : (
            <>
              <EyeOff className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              <div>
                <strong className="block text-amber-800 dark:text-amber-300 font-bold">الستر الصارم مفعّل 🛡️</strong>
                <span>سلسلة النسب الذكورية معلنة؛ وبنات العشيرة مصونات في الستر التام.</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* لوحة التحكم والبحث ومحرك الأجيال (الـ 25 سنة) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. محرك استخراج الجيل (المتطلب رقم 13: استخراج المنتمين لطبقة 25 سنة متقاربة حول Refrance) */}
        <div className="lg:col-span-1 rounded-3xl bg-white dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 p-5 space-y-4 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm">
            <Calendar className="w-4 h-4" />
            <span>محرك استخراج الجيل (الطبقة 25 سنة)</span>
          </div>
          
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            اختر أي اسم كمرجع (Reference)؛ ليجلب النظام أبناء العشيرة المتطابقين في طبقة الـ 25 سنة المتقاربة حول سنة ميلاده بدقة حسابية:
          </p>

          <select
            value={selectedReferenceId}
            onChange={(e) => setSelectedReferenceId(e.target.value)}
            className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2.5 text-xs text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500"
          >
            <option value="">-- اختر الاسم المرجعي (Reference) --</option>
            {visibleNodes.map((node) => (
              <option key={node.id} value={node.id}>
                {node.name} {node.birth_year ? `(مواليد ${node.birth_year}م - الجيل ${node.generation_level})` : ""}
              </option>
            ))}
          </select>

          {cohortResults && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-600/40 space-y-3">
              <div className="text-xs text-amber-900 dark:text-amber-300 font-bold">
                نتائج الجيل المتقارب للمرجع: {cohortResults.referencePerson.name}
              </div>
              <div className="text-[11px] text-stone-700 dark:text-stone-300">
                المدى الزمني: <span className="font-mono text-amber-800 dark:text-amber-200 font-bold">{cohortResults.windowSpan}</span>
              </div>
              <div className="text-xs font-semibold text-stone-600 dark:text-stone-400">
                أبناء الجيل المستخرج ({cohortResults.members.length} فرد):
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {cohortResults.members.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedNode(m)}
                    className="p-2 rounded-xl bg-white dark:bg-stone-900/80 hover:bg-amber-100 dark:hover:bg-amber-600/20 border border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs cursor-pointer transition"
                  >
                    <span className="font-medium text-stone-900 dark:text-stone-200">{m.name}</span>
                    <span className="text-[10px] text-amber-700 dark:text-amber-400 font-mono font-bold">{m.birth_year}م</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. شريط البحث السريع وعقد المشجر */}
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 p-5 space-y-4 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute right-3 top-3 text-stone-400" />
              <input
                type="text"
                placeholder="ابحث بالاسم الرباعي أو اللقب..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl pr-9 pl-3 py-2 text-xs text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* أزرار تصفية الأجيال */}
            <div className="flex flex-wrap gap-1.5 text-xs w-full sm:w-auto">
              <button
                onClick={() => setActiveGeneration("all")}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  activeGeneration === "all"
                    ? "bg-amber-500 text-stone-950"
                    : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"
                }`}
              >
                كافة الأجيال
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((gen) => (
                <button
                  key={gen}
                  onClick={() => setActiveGeneration(gen)}
                  className={`px-2.5 py-1.5 rounded-lg font-bold transition ${
                    activeGeneration === gen
                      ? "bg-amber-500 text-stone-950"
                      : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"
                  }`}
                >
                  جـ{gen}
                </button>
              ))}
            </div>
          </div>

          {/* شبكة عقد المشجر المعروضة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto p-1">
            {filteredNodes.map((node) => {
              const isFemale = node.gender === "female";
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all hover:scale-[1.01] ${
                    isFemale 
                      ? "bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-500/40 hover:border-rose-400" 
                      : "bg-stone-50 dark:bg-stone-950/70 border-stone-200 dark:border-stone-800 hover:border-amber-500/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        {node.generation_level <= 2 && (
                          <Crown className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        )}
                        <span className="font-bold text-stone-900 dark:text-stone-100 text-xs sm:text-sm">
                          {node.name}
                        </span>
                      </div>
                      {node.title && (
                        <div className="text-[11px] text-amber-700 dark:text-amber-400 font-amiri">
                          {node.title}
                        </div>
                      )}
                      <div className="text-[10px] text-stone-500 dark:text-stone-400 flex items-center gap-2">
                        <span>الجيل {node.generation_level}</span>
                        {node.birth_year && <span>• مواليد {node.birth_year}م</span>}
                        {node.is_living && (
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">• معاصر حفظه الله</span>
                        )}
                      </div>
                    </div>

                    <div className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                      isFemale ? "bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-300" : "bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-400"
                    }`}>
                      {isFemale ? "أنثى" : "ذكر"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* نافذة استعراض بطاقة النسب الكاملة للشخص المختار */}
      {selectedNode && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white dark:bg-stone-900 border border-amber-500/50 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setSelectedNode(null)}
              className="absolute top-4 left-4 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-100 rounded-full bg-stone-100 dark:bg-stone-800"
            >
              ✕
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-amber-700 dark:text-amber-400 text-xs font-bold">
                <TreePine className="w-4 h-4" /> بطاقة النسب الموثق
              </div>
              <h3 className="text-xl font-bold font-amiri text-stone-900 dark:text-stone-100">{selectedNode.name}</h3>
              {selectedNode.title && (
                <p className="text-amber-700 dark:text-amber-300 text-xs font-semibold">{selectedNode.title}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-stone-50 dark:bg-stone-950 p-4 rounded-2xl border border-stone-200 dark:border-stone-800">
              <div>
                <span className="text-stone-500 block">الطبقة / الجيل:</span>
                <span className="text-stone-900 dark:text-stone-200 font-bold">الجيل {selectedNode.generation_level}</span>
              </div>
              <div>
                <span className="text-stone-500 block">سنة الميلاد التقريبية:</span>
                <span className="text-amber-700 dark:text-amber-400 font-mono font-bold">{selectedNode.birth_year ? `${selectedNode.birth_year}م` : "غير مسجل"}</span>
              </div>
              <div>
                <span className="text-stone-500 block">الحالة:</span>
                <span className={selectedNode.is_living ? "text-emerald-600 dark:text-emerald-400 font-semibold" : "text-stone-600 dark:text-stone-400"}>
                  {selectedNode.is_living ? "معاصر حفظه الله" : "رحمه الله تعالى"}
                </span>
              </div>
              <div>
                <span className="text-stone-500 block">الفرع والنسب:</span>
                <span className="text-stone-900 dark:text-stone-200 font-semibold">عشيرة الملالي العنزية</span>
              </div>
            </div>

            {selectedNode.notes && (
              <div className="p-3 bg-stone-50 dark:bg-stone-950/60 rounded-xl border border-stone-200 dark:border-stone-800/80 text-xs text-stone-800 dark:text-stone-300 leading-relaxed">
                <strong className="text-amber-700 dark:text-amber-400 block mb-1">ملاحظات وشهادات تاريخية:</strong>
                {selectedNode.notes}
              </div>
            )}

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => {
                  setSelectedReferenceId(selectedNode.id);
                  setSelectedNode(null);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition"
              >
                استخراج جيل هذا الشخص (25 سنة)
              </button>
              <button
                onClick={() => setSelectedNode(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs hover:bg-stone-200 dark:hover:bg-stone-700 transition"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
