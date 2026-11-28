"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  TreePine, 
  BookOpen, 
  Landmark, 
  ShieldCheck, 
  Users, 
  Sparkles, 
  ArrowLeft, 
  Clock, 
  CheckCircle2, 
  Image as ImageIcon,
  Heart,
  MessageCircle,
  FileText,
  Search,
  Award,
  ScrollText
} from "lucide-react";
import { HeritageBook, PhotoMemory } from "@/lib/types";

// الكتب والمراجع التاريخية الموثقة لعشيرة الملالي العنزية في النجف الأشرف
const INITIAL_BOOKS: HeritageBook[] = [
  {
    id: "b1",
    title: "ماضي النجف وحاضرها (أنساب وأسر النجف)",
    author: "الشيخ جعفر باقر محبوبة",
    year_published: "1955م",
    mention_context: "يوثق تاريخ أسرة 'آل الملا' (الملالي) في النجف الأشرف وتوليهم سدانة الروضة الحيدرية الشريفة لمرقد أمير المؤمنين (ع) والخزانة وإدارة شؤون الحرم الغروي لقرون ممتدة منذ عهود الأجداد الأوائل.",
    cover_image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "b2",
    title: "موسوعة العشائر العراقية",
    author: "ثامر عبد الحسن العامري",
    year_published: "1992م",
    mention_context: "أفرد فصلاً لتوثيق تفرعات قبيلة عنزة الوائلية في الفرات الأوسط والنجف الأشرف، مبيناً أصالة عشيرة الملالي المنحدرة من الملة عبد الله والملة محمود ورجالاتها ومواقع استقرارها التاريخي.",
    cover_image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "b3",
    title: "تاريخ النجف الأشرف ورجالاته",
    author: "الشيخ محمد حرز الدين",
    year_published: "1965م",
    mention_context: "يوثق البيوتات الوائلية العنزية المستقرة في النجف الأشرف، ومساهمة الملة عبد الله والملة محمود وأعقابهم المشهودة في الحركة الدينية والاجتماعية عبر أكثر من 300 عام.",
    cover_image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "b4",
    title: "عشائر العراق (المجلد الأول والثاني)",
    author: "المحامي عباس العزاوي",
    year_published: "1947م",
    mention_context: "المرجع الأمهاتي لتاريخ القبائل؛ وثق فيه فروع قبيلة عنزة في العراق، واستقرار أسر الملالي ذات المكانة العلمية والعشائرية في الفرات الأوسط والنجف.",
    cover_image: "https://images.unsplash.com/photo-1532012164546-f432f2e3777a?auto=format&fit=crop&w=600&q=80"
  }
];

// صور المعرض التوثيقي التاريخي
const INITIAL_PHOTOS: PhotoMemory[] = [
  {
    id: "p1",
    title: "ديوان عشيرة الملالي العنزية بالنجف الأشرف",
    era: "حقبة الستينيات",
    image_url: "https://images.unsplash.com/photo-1582650625119-3a31f8418b7d?auto=format&fit=crop&w=800&q=80",
    description: "ملتقى وجهاء وأبناء العشيرة للتشاور في القضايا الاجتماعية وإصلاح ذات البين في النجف الأشرف."
  },
  {
    id: "p2",
    title: "مخطوطة وقفية ونسب وائلي عريق",
    era: "مخطوطة تعود لعام 1780م",
    image_url: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    description: "حجة تاريخية تثبت تسلسل ذرية الملة عبد الله والملة محمود وتوارث السدانة والخدمة الحيدرية."
  },
  {
    id: "p3",
    title: "شيوخ ووجهاء العشيرة في ثورة العشرين 1920م",
    era: "توثيق تاريخي وائلي",
    image_url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    description: "المواقف الوطنية الخالدة لأبناء عشيرة الملالي وقبيلة عنزة في الدفاع عن سيادة واستقلال العراق."
  }
];

export default function HomePage() {
  const [selectedBook, setSelectedBook] = useState<HeritageBook | null>(null);

  return (
    <div className="space-y-16 pb-20">
      {/* 1. قسم البداية (Hero Section) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-500/10 via-heritage-50 to-heritage-50 dark:from-stone-900 dark:via-stone-950 dark:to-stone-950 pt-16 pb-24 border-b border-stone-200 dark:border-stone-800 transition-colors">
        <div className="absolute inset-0 bg-[radial-gradient(#b45309_1px,transparent_1px)] [background-size:24px_24px] opacity-10 dark:opacity-15 pointer-events-none" />
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-bold shadow-inner">
            <Landmark className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>عراقة وائلية تمتد لأكثر من 300 عام في النجف الأشرف وأرض العراق</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-stone-900 dark:text-stone-100 font-amiri leading-tight tracking-tight">
            المنصة الرقمية الجامعة <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-500 dark:from-amber-200 dark:via-amber-400 dark:to-amber-600">
              لعشيرة الملالي العنزية
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-stone-700 dark:text-stone-300 leading-relaxed font-light">
            أحفاد الجد المؤسس <strong>الـمُلّة عبد الله</strong> ونجله <strong>الـمُلّة محمود</strong> المستقرين بجوار أمير المؤمنين (ع) في النجف الأشرف قبل ما يربو على 300 عام. صرح رقمي يجمع بين عراقة النسب الوائلي وسدانة الروضة الحيدرية وصيانة الستر والخصوصية النسوية المطلقة.
          </p>

          {/* تنبيه الزائر الصريح */}
          <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-amber-100 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-600/40 text-amber-900 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3 text-right shadow-sm dark:shadow-lg">
            <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-amber-950 dark:text-amber-300 font-bold mb-1">تنويه هام لكافة الزوار الكرام:</strong>
              إن فتح حساب في هذه المنصة <span className="underline font-bold text-amber-900 dark:text-amber-100">مقتصر حصراً على أبناء وبنات عشيرة الملالي العنزية</span>، وتخضع الطلبات لمطابقة وتفعيل من قِبل المشرفين والمعتمدين. أما الزوار الكرام، فيسعدنا تصفحهم للمنشورات العامة، والمكتبة التاريخية، والتعليق بحرية تامة.
            </div>
          </div>

          {/* أزرار العمل الرئيسية الفورية */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-3 sm:gap-4">
            <Link
              href="/login"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-black text-sm sm:text-base transition-all shadow-md shadow-amber-900/20 hover:scale-105"
            >
              <Users className="w-5 h-5 text-stone-950" />
              <span>تسجيل الدخول للأعضاء</span>
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 border border-amber-500/40 font-bold text-sm sm:text-base transition-all hover:scale-105 shadow-sm"
            >
              <CheckCircle2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>طلب انتساب وتوثيق نسب</span>
            </Link>

            <Link
              href="/tree"
              className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-stone-50 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 font-semibold text-sm sm:text-base transition-all hover:scale-105 shadow-sm"
            >
              <TreePine className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>مشجر الأنساب</span>
            </Link>

            <Link
              href="/feed"
              className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-900/80 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-800 font-semibold text-sm sm:text-base transition-all hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>الحائط العام</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. قسم التوثيق التاريخي: انحدار العشيرة من الملة عبد الله والملة محمود */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-gradient-to-br dark:from-stone-900 dark:to-stone-950 border border-stone-200 dark:border-stone-800 shadow-xl relative overflow-hidden transition-colors">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                <ScrollText className="w-4 h-4" /> الجذور الوائلية وسدانة الحرم الغروي
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-stone-900 dark:text-stone-100">
                انحدار العشيرة من «الـمُلّة عبد الله» و«الـمُلّة محمود»
              </h2>
              <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed">
                تؤكد المصادر التاريخية وتراجم أعيان النجف الأشرف (مثل كتابات الشيخ جعفر محبوبة ومحمد حرز الدين) أن عشيرة الملالي العنزية تنحدر من الجد المؤسس <strong>الـمُلّة عبد الله العنزي</strong> الذي نزل النجف الأشرف قبل ما يربو على 300 عام (بحدود 1720م)، ثم عقبه ولده <strong>الـمُلّة محمود</strong>، حيث تولت الأسرة شؤون السدانة وخزانة الروضة الحيدرية الشريفة لمرقد الإمام علي بن أبي طالب (ع) وإدارة الحرم لفترات طويلة.
              </p>
              <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed">
                وقد لُقّبت العشيرة بـ <strong>«الملالي»</strong> نسبةً إلى ريادة أجدادها في العلم، والكتاتيب، وحفظ القرآن الكريم، والعلوم الشرعية، فامتزجت أصالة البداوة الوائلية العنزية برفعة السدانة الحيدرية والعراقة النجفية الأصيلة.
              </p>
              
              <div className="grid grid-cols-3 gap-3 pt-3 text-center">
                <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60">
                  <div className="text-2xl font-black text-amber-700 dark:text-amber-400 font-amiri">+300</div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">سنة من الاستقرار</div>
                </div>
                <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60">
                  <div className="text-xl font-black text-amber-700 dark:text-amber-400 font-amiri">سدانة الحرم</div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">شرف الخدمة الحيدرية</div>
                </div>
                <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60">
                  <div className="text-2xl font-black text-amber-700 dark:text-amber-400 font-amiri">وائلية</div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">صريحة النسب لعنزة</div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 aspect-square group shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80"
                alt="تراث النجف والملالي"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent flex items-end p-6">
                <p className="text-amber-200 text-xs italic font-amiri">
                  "سلسلة نسب متصلة من الملة عبد الله والملة محمود إلى أحفادهم الكرام اليوم في النجف الأشرف."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. قسم المكتبة التراثية والمراجع التاريخية */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5" /> المصنفات التاريخية المعتمدة
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-amiri text-stone-900 dark:text-stone-100">
            الكتب والمصادر التي أرّخت لعشيرة الملالي وسدنة النجف
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm max-w-2xl mx-auto">
            مجموعة من أمهات الكتب والموسوعات التراثية التي وثقت أنساب وبطون العشيرة وسدانة الروضة الحيدرية لرجالاتها.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_BOOKS.map((book) => (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="group cursor-pointer rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/60 p-4 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="aspect-[3/4] rounded-xl overflow-hidden relative bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                  <img
                    src={book.cover_image}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-stone-900/80 backdrop-blur-sm text-amber-300 text-[10px] px-2 py-0.5 rounded-md font-mono border border-stone-700">
                    {book.year_published}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                    {book.title}
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 text-xs mt-0.5">
                    المؤلف: {book.author}
                  </p>
                </div>

                <p className="text-stone-600 dark:text-stone-300 text-xs leading-relaxed line-clamp-3">
                  {book.mention_context}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 mt-3 flex items-center justify-between text-xs text-amber-700 dark:text-amber-400 font-semibold">
                <span>عرض تفاصيل التوثيق</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* نافذة تفاصيل الكتاب */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-xl w-full bg-white dark:bg-stone-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setSelectedBook(null)}
              className="absolute top-4 left-4 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-100 rounded-full bg-stone-100 dark:bg-stone-800"
            >
              ✕
            </button>
            <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400">
              <BookOpen className="w-6 h-6" />
              <h3 className="text-xl font-bold font-amiri text-stone-900 dark:text-stone-100">{selectedBook.title}</h3>
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 space-y-1">
              <p><strong>المؤلف والباحث:</strong> {selectedBook.author}</p>
              <p><strong>سنة النشر والطباعة:</strong> {selectedBook.year_published}</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-sm leading-relaxed">
              <strong className="block text-amber-700 dark:text-amber-300 mb-1">سياق ذكر عشيرة الملالي وسدنة النجف:</strong>
              {selectedBook.mention_context}
            </div>
            <div className="text-left pt-2">
              <button
                onClick={() => setSelectedBook(null)}
                className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. قسم معرض الصور والوثائق التاريخية */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold mb-2">
              <ImageIcon className="w-3.5 h-3.5" /> الأرشيف البصري والوثائقي
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-stone-900 dark:text-stone-100">
              معرض الصور والوثائق التاريخية لرجالات العشيرة
            </h2>
          </div>
          <Link
            href="/feed"
            className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
          >
            <span>مشاهدة المنشورات الحديثة للحائط</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className="group rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="aspect-video relative overflow-hidden bg-stone-100 dark:bg-stone-950">
                <img
                  src={photo.image_url}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 right-2 bg-stone-950/80 backdrop-blur-sm text-amber-300 text-[10px] px-2 py-0.5 rounded border border-stone-700">
                  {photo.era}
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {photo.title}
                </h3>
                <p className="text-stone-600 dark:text-stone-400 text-xs leading-relaxed">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. فلسفة الحصانة والستر الصارم */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white dark:bg-gradient-to-br dark:from-stone-900 dark:to-stone-950 border border-stone-200 dark:border-stone-800 p-8 sm:p-12 space-y-8 shadow-xl transition-colors">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-amber-800 dark:text-amber-300">
              حوكمة المنصة ومعايير الخصوصية الصارمة B.R.I.C.K v4.0
            </h2>
            <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm max-w-2xl mx-auto">
              بُنيت المنصة بأحدث أطر الويب العالمية مع الالتزام التام بالأعراف الإسلامية والوائلية الأصيلة.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-400 font-bold">
                1
              </div>
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">سِتر تام وحصانة لبنات العشيرة</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                تُحجب أسماء الإناث وسيرهن وتعليقاتهن واسم الأم الرباعي تماماً عن الذكور والزوار؛ وتظهر الشجرة كاملة فقط للإناث المنتسبات عند تسجيل دخولهن.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-400 font-bold">
                2
              </div>
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">محرك استخراج الأجيال (25 سنة)</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                خاصية حصرية تتيح تحديد أي اسم كـ (Reference) ليجلب النظام كافة أبناء العشيرة المتطابقين في طبقة الـ 25 سنة المحيطة به بدقة خوارزمية.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-400 font-bold">
                3
              </div>
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">تطبيق PWA وتخزين Cloudflare R2</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                تطبيق خفيف جداً يثبّت على الهواتف مباشرة، مع وسائط عالية السرعة لرفع الصور والفيديوهات عبر حاويتي `mulali-images` و `mulali-vedios`.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
