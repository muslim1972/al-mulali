"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  Users, 
  FileText, 
  MessageSquare, 
  Eye, 
  EyeOff, 
  Send, 
  Lock, 
  Crown, 
  Sparkles,
  Award,
  ScrollText
} from "lucide-react";
import { Biography, BioComment, Gender } from "@/lib/types";

// بذور السير الذاتية التوثيقية لأعلام عشيرة الملالي العنزية بالنجف الأشرف
const INITIAL_BIOS: Biography[] = [
  {
    id: "bio-root-1",
    member_id: "root-1",
    member_name: "الجد المؤسس الـمُلّة عبد الله بن وائل العنزي",
    gender: "male",
    title: "الجد الأعلى المستقر بالنجف الأشرف وسادن الروضة الحيدرية المطهرة",
    content: "نزل بالنجف الأشرف قبل ما يربو على ثلاثة قرون (حوالي 1720م) قادماً من ديار ربيعة وعنزة الوائلية. عُرف بالورع والتفقه وعلوم القرآن الكريم وإتقان القراءة والكتابة، فحظي بمكانة رفيعة لدى المرجعية الدينية وسكان النجف، وأُسندت إليه سدانة الحرم الحيدري الشريف وإدارة خزانته وأوقافه، وأسس الكتاتيب لتعليم أبناء النجف، وتوارثت ذريته هذا اللقب الشريف «الملالي» كعنوان للعلم والخدمة العلوية.",
    historical_era: "أوائل القرن الثامن عشر (1720م)",
    achievements: "تولي سدانة الحرم الحيدري، تأسيس الكتاتيب القرآنية، تجذير الوجود الوائلي بالنجف.",
    created_at: "توثيق تاريخي وائلي"
  },
  {
    id: "bio-gen2-1",
    member_id: "gen2-1",
    member_name: "الـمُلّة محمود بن الملا عبد الله العنزي",
    gender: "male",
    title: "سادن الروضة الحيدرية وعميد أسرة الملالي في النجف الأشرف",
    content: "سار على نهج والده الملة عبد الله في إدارة شؤون الروضة الحيدرية الشريفة ورعاية شؤون الزائرين وطلبة العلوم الدينية في الحوزة النجفية. عُرف بالحكمة والعدل وفصاحة اللسان وإصلاح ذات البين بين عشائر الفرات الأوسط والنجف، وظل ديوانه مقصداً للعلماء ورؤساء القبائل.",
    historical_era: "أواخر القرن الثامن عشر (1750م - 1825م)",
    achievements: "صون وتوسيع خدمات الحرم الحيدري، فض النزاعات العشائرية، رعاية الأسر المتعففة.",
    created_at: "توثيق تاريخي وائلي"
  },
  {
    id: "bio-1",
    member_id: "dev-muslim-1972",
    member_name: "م. مسلم عقيل عبد الحسن العنزي",
    gender: "male",
    title: "مطور المنظومة ومهندس النظم المعماري ومبتكر إطار B.R.I.C.K",
    content: "مهندس نظم وبرمجيات ورئيس مجلس إدارة المنظومات الرقمية الموحدة في مديرية اتصالات ومعلوماتية كربلاء وتطبيق شامل. باحث مستقل ومؤلف النظرية المعمارية B.R.I.C.K v4.0 ومحرك الإنفاذ الحتمي لحوكمة البرمجيات وضبط بيئات التطوير الهجين بين الإنسان والذكاء الاصطناعي. قاد جهود تأسيس هذه المنصة الرقمية خدمةً لقبيلته وعشيرته في النجف الأشرف.",
    historical_era: "العصر الحاضر",
    achievements: "مؤلف إطار B.R.I.C.K، هندسة منصات وطنية، توثيق مشجر عشيرة الملالي بالنجف.",
    created_at: "2026م"
  },
  {
    id: "bio-2",
    member_id: "m2",
    member_name: "المرحوم عبد الحسن بن عقيل العنزي",
    gender: "male",
    title: "أحد رجالات ثورة العشرين الخالدة ووجيه العشيرة",
    content: "من ألمع وجهاء عشيرة الملالي في النجف الأشرف، شارك في ثورة العشرين عام 1920م ضد الاحتلال البريطاني، وكان ديوانه في النجف ملاذاً للثوار وطلبة العلم ووجهاء القبائل الفراتية.",
    historical_era: "القرن العشرين (1920م)",
    achievements: "المشاركة المشهودة في ثورة العشرين، إصلاح ذات البين، صون ديوان العشيرة.",
    created_at: "توثيق تاريخي"
  },
  // سيرة نسوية (تخضع للستر الصارم — لا يراها الذكور ولا الزوار وتظهر فقط للمنتسبات الإناث)
  {
    id: "bio-3",
    member_id: "f1",
    member_name: "السيدة الفاضلة أم عقيل الكريمة",
    gender: "female",
    title: "عميدة وسيدة جليلة من بنات العشيرة",
    content: "كرّست حياتها لتربية الأجيال الصالحة، وخدمة مجالس أهل البيت (ع) في النجف الأشرف، وعُرفت بالحكمة والكرم وصيانة التقاليد العشائرية الوائلية الرفيعة.",
    historical_era: "المعاصرة",
    achievements: "تربية أجيال من الكفاءات، رعاية الأسر المتعففة، إدارة المجالس التوجيهية.",
    created_at: "توثيق نسوي مصون"
  }
];

export default function BiographiesPage() {
  const { user, gender } = useAuth();
  const canViewFemales = user !== null && gender === "female";

  const [bios] = useState<Biography[]>(INITIAL_BIOS);
  const [selectedBio, setSelectedBio] = useState<Biography | null>(null);

  const [commentsMap, setCommentsMap] = useState<Record<string, BioComment[]>>({
    "bio-root-1": [
      {
        id: "bc-r1",
        bio_id: "bio-root-1",
        author_id: "m1",
        author_name: "أحمد عقيل العنزي",
        author_gender: "male",
        content: "رحم الله جدنا المؤسس الملا عبد الله، أرسى دعائم المجد والخدمة الحيدرية لأسرتنا في النجف الأشرف.",
        created_at: "منذ أسبوع"
      }
    ],
    "bio-1": [
      {
        id: "bc-1",
        bio_id: "bio-1",
        author_id: "m2",
        author_name: "علي مسلم عقيل العنزي",
        author_gender: "male",
        content: "فخر واعتزاز بجهود الوالد المهندس مسلم في خدمة العشيرة والوطن.",
        created_at: "منذ أيام"
      }
    ],
    "bio-3": [
      {
        id: "bc-f1",
        bio_id: "bio-3",
        author_id: "f2",
        author_name: "ابنة كريمة من العشيرة",
        author_gender: "female",
        content: "رحم الله هذه السيدة الفاضلة، كانت نعم القدوة لبنات العشيرة.",
        created_at: "منذ يومين"
      }
    ]
  });

  const [newCommentText, setNewCommentText] = useState("");

  // تصفية السير وفق معيار الستر الصارم
  const visibleBios = bios.filter((b) => {
    if (b.gender === "male") return true;
    return canViewFemales;
  });

  const handleAddComment = (bioId: string) => {
    if (!newCommentText.trim() || !user) return;

    const newComment: BioComment = {
      id: "bc-" + Date.now(),
      bio_id: bioId,
      author_id: user.id,
      author_name: user.full_name,
      author_gender: gender,
      content: newCommentText.trim(),
      created_at: "الآن"
    };

    setCommentsMap({
      ...commentsMap,
      [bioId]: [...(commentsMap[bioId] || []), newComment]
    });
    setNewCommentText("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* الترويسة مع شارة الستر */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-6 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-400 text-xs font-bold mb-2">
            <Award className="w-4 h-4" /> سجل الأعلام والشهادات التوثيقية
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-amiri text-stone-900 dark:text-stone-100">
            السير الذاتية لأعلام وسدنة ورجالات العشيرة
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
            توثيق تاريخي لمآثر الأجداد المؤسسين (الـمُلّة عبد الله والـمُلّة محمود) ورجالات وبنات العشيرة بالنجف الأشرف.
          </p>
        </div>

        {/* مؤشر الستر النسوي */}
        <div className={`p-3.5 rounded-2xl border text-xs flex items-center gap-2.5 transition-colors ${
          canViewFemales 
            ? "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-500/50 text-rose-900 dark:text-rose-200" 
            : "bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 shadow-sm"
        }`}>
          {canViewFemales ? (
            <>
              <Eye className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
              <div>
                <strong className="block text-rose-800 dark:text-rose-300 font-bold">بوابة سير بنات العشيرة متاحة 🌸</strong>
                <span>سير وتعليقات الإناث تظهر لحسابك المؤكد.</span>
              </div>
            </>
          ) : (
            <>
              <EyeOff className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              <div>
                <strong className="block text-amber-800 dark:text-amber-300 font-bold">الستر الصارم مفعّل 🛡️</strong>
                <span>سير الإناث وتعليقاتهن محصورة بين بنات العشيرة فقط.</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* قائمة السير الذاتية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleBios.map((bio) => {
          const isFemale = bio.gender === "female";
          const comments = commentsMap[bio.id] || [];

          return (
            <div
              key={bio.id}
              onClick={() => setSelectedBio(bio)}
              className={`rounded-3xl border p-6 space-y-4 cursor-pointer transition-all hover:-translate-y-1 shadow-sm hover:shadow-xl flex flex-col justify-between ${
                isFemale
                  ? "bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-500/40 hover:border-rose-400"
                  : "bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-amber-500/50"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                    isFemale ? "bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200" : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                  }`}>
                    {bio.historical_era || "توثيق معاصر"}
                  </span>
                  <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                    {comments.length} شهادات
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-amiri text-stone-900 dark:text-stone-100">
                    {bio.member_name}
                  </h3>
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-semibold mt-1">
                    {bio.title}
                  </p>
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-4">
                  {bio.content}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-400">
                <span>قراءة السيرة والشهادات الكاملة</span>
                <span>←</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* نافذة استعراض السيرة الكاملة */}
      {selectedBio && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedBio(null)}
              className="absolute top-4 left-4 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-100 rounded-full bg-stone-100 dark:bg-stone-800"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-xs text-amber-700 dark:text-amber-400 font-bold">السيرة الذاتية التوثيقية</span>
              <h2 className="text-2xl font-bold font-amiri text-stone-900 dark:text-stone-100">{selectedBio.member_name}</h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 font-semibold">{selectedBio.title}</p>
            </div>

            <div className="p-4 bg-stone-50 dark:bg-stone-950 rounded-2xl border border-stone-200 dark:border-stone-800 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
              {selectedBio.content}
            </div>

            {selectedBio.achievements && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-600/30 text-xs text-amber-900 dark:text-amber-200">
                <strong className="block text-amber-800 dark:text-amber-300 mb-0.5">أبرز المآثر والإنجازات:</strong>
                {selectedBio.achievements}
              </div>
            )}

            {/* قسم الشهادات والتعليقات على السيرة */}
            <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-stone-800">
              <h4 className="text-xs font-bold text-stone-800 dark:text-stone-300 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>شهادات وتعليقات أبناء العشيرة على هذه السيرة:</span>
              </h4>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {(commentsMap[selectedBio.id] || []).map((comm) => (
                  <div
                    key={comm.id}
                    className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-amber-800 dark:text-amber-400 font-bold">
                      <span>{comm.author_name}</span>
                      <span className="text-[10px] text-stone-500 font-normal">{comm.created_at}</span>
                    </div>
                    <p className="text-stone-700 dark:text-stone-300">{comm.content}</p>
                  </div>
                ))}
              </div>

              {user ? (
                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="أضف شهادة توثيقية أو كلمة وفاء..."
                    className="flex-1 bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={() => handleAddComment(selectedBio.id)}
                    className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition"
                  >
                    إرسال
                  </button>
                </div>
              ) : (
                <p className="text-xs text-stone-500 text-center">
                  سجل دخولك كعضو لإضافة شهادة أو تعليق على السيرة.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
