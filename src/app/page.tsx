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
  Search
} from "lucide-react";
import { HeritageBook, PhotoMemory } from "@/lib/types";

// الكتب والمراجع التاريخية الموثقة لعشيرة الملالي العنزية
const INITIAL_BOOKS: HeritageBook[] = [
  {
    id: "b1",
    title: "موسوعة العشائر العراقية",
    author: "ثامر عبد الحسن العامري",
    year_published: "1992م",
    mention_context: "أفرد فصلاً لتوثيق تفرعات قبيلة عنزة في الفرات الأوسط والنجف الأشرف، مبيناً أصالة عشيرة الملالي ورجالاتها ومواقع استقرارها التاريخي.",
    cover_image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "b2",
    title: "عشائر العراق (المجلد الأول والثاني)",
    author: "المحامي عباس العزاوي",
    year_published: "1947م",
    mention_context: "أمهات مراجع الأنساب العراقية؛ ذكر فيه فروع بني وائل وعنزة الممتدة في العراق، مع إشارات موثقة لعشيرة الملالي وتاريخها في النجف.",
    cover_image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "b3",
    title: "تاريخ النجف الأشرف ورجالاته",
    author: "الشيخ محمد حرز الدين",
    year_published: "1965م",
    mention_context: "يوثق العوائل والأسر العنزية العريقة في النجف الأشرف، ومساهمتها المشهودة في الحركة العلمية والاجتماعية عبر أكثر من ثلاثة قرون.",
    cover_image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "b4",
    title: "أصدق الدلائل في أنساب بني وائل",
    author: "عبد الله بن عبار العنزي",
    year_published: "1998م",
    mention_context: "توثيق شامل لسلالات قبيلة عنزة الوائلية، وشجرة العشائر العنزية المستقرة في العراق وبطونها وتفرعاتها المتصلة.",
    cover_image: "https://images.unsplash.com/photo-1532012164546-f432f2e3777a?auto=format&fit=crop&w=600&q=80"
  }
];

// صور المعرض التوثيقي التاريخي
const INITIAL_PHOTOS: PhotoMemory[] = [
  {
    id: "p1",
    title: "ديوان عشيرة الملالي في النجف الأشرف",
    era: "حقبة الستينيات",
    image_url: "https://images.unsplash.com/photo-1582650625119-3a31f8418b7d?auto=format&fit=crop&w=800&q=80",
    description: "ملتقى وجهاء وأبناء العشيرة للتشاور في القضايا الاجتماعية وإصلاح ذات البين."
  },
  {
    id: "p2",
    title: "وثيقة نسب ومصاهرة وائلية عريقة",
    era: "مخطوطة تعود لعام 1840م",
    image_url: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    description: "حجة تاريخية تثبت تسلسل الأجداد وعلاقات القربى الممتدة في أرض الرافدين والنجف."
  },
  {
    id: "p3",
    title: "شيوخ ووجهاء العشيرة في ساحة ثورة العشرين",
    era: "توثيق تاريخي متوارث",
    image_url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    description: "المواقف الوطنية الخالدة لأبناء عشيرة الملالي وقبيلة عنزة في الدفاع عن سيادة العراق."
  }
];

export default function HomePage() {
  const [selectedBook, setSelectedBook] = useState<HeritageBook | null>(null);

  return (
    <div className="space-y-16 pb-20">
      {/* 1. قسم البداية (Hero Section) المفعم بعبق التاريخ وعراقة النجف */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950 pt-16 pb-24 border-b border-stone-800">
        <div className="absolute inset-0 bg-[radial-gradient(#b45309_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold shadow-inner">
            <Landmark className="w-4 h-4 text-amber-400" />
            <span>عراقة تمتد لأكثر من 300 عام في النجف الأشرف وأرض العراق</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-stone-100 font-amiri leading-tight tracking-tight">
            المنصة الرقمية الجامعة <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
              لعشيرة الملالي العنزية
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-stone-300 leading-relaxed font-light">
            صرح رقمي سيادي موثق يربط أبناء قبيلة عنزة الوائلية بعشائرها؛ معمارية شجرية متفرعة من الجد الأعلى إلى الجيل المعاصر، مع صيانة الستر والخصوصية النسوية الصارمة، وتوثيق السير، والكتب والمراجع التاريخية لمدينة أمير المؤمنين والفرات الأوسط.
          </p>

          {/* تنبيه الزائر الصريح والواضح (المتطلب رقم 4) */}
          <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-amber-950/40 border border-amber-600/40 text-amber-200 text-xs sm:text-sm flex items-start gap-3 text-right shadow-lg">
            <ShieldCheck className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-amber-300 font-bold mb-1">تنويه هام لكافة الزوار الكرام:</strong>
              إن إنشاء الحسابات في هذه المنصة <span className="underline font-bold text-amber-100">محصور حصراً بأبناء وبنات عشيرة الملالي العنزية</span>، وتخضع الطلبات لمطابقة وتفعيل من قِبل مشرفي ومعتمدي العشيرة. أما الزوار الكرام، فيسعدنا تصفحهم للمنشورات العامة، والمكتبة التاريخية، والتعليق والمشاركة بحرية تامة.
            </div>
          </div>

          {/* أزرار العمل الرئيسية */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/tree"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold text-base transition-all shadow-lg shadow-amber-900/30 hover:scale-105"
            >
              <TreePine className="w-5 h-5" />
              <span>استعراض شجرة العشيرة</span>
            </Link>

            <Link
              href="/feed"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 font-semibold text-base transition-all hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 text-amber-400" />
              <span>الحائط العام والمنشورات</span>
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-amber-300 border border-amber-500/40 font-semibold text-base transition-all hover:scale-105"
            >
              <Users className="w-5 h-5" />
              <span>طلب انتساب لأبناء العشيرة</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. قسم عراقة النجف الأشرف والأصالة التاريخية (300 عام) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-stone-900 to-stone-950 border border-stone-800 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-amber-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4" /> العمق التاريخي الوائلي
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-stone-100">
                من ربوع الجزيرة إلى جوار أمير المؤمنين (ع) في النجف الأشرف
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed">
                استقر أجداد عشيرة الملالي العنزية في النجف الأشرف وبواديه وقراه منذ أكثر من ثلاثة قرون (300 عام). وعُرف رجال العشيرة بالفصاحة، والكرم، والتفقه، ودعم العلم والعلماء في الحوزة العلمية الشريفة، فامتزجت أصالة البداوة الوائلية بعراقة الحضارة النجفية، مشكّلين ركناً وثيقاً من أركان المجتمع العراقي الرصين.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-4 text-center">
                <div className="p-3 rounded-xl bg-stone-800/60 border border-stone-700/60">
                  <div className="text-2xl font-black text-amber-400 font-amiri">+300</div>
                  <div className="text-xs text-stone-400">سنة من التوثيق</div>
                </div>
                <div className="p-3 rounded-xl bg-stone-800/60 border border-stone-700/60">
                  <div className="text-2xl font-black text-amber-400 font-amiri">وائلية</div>
                  <div className="text-xs text-stone-400">النسب الصريح</div>
                </div>
                <div className="p-3 rounded-xl bg-stone-800/60 border border-stone-700/60">
                  <div className="text-2xl font-black text-amber-400 font-amiri">100%</div>
                  <div className="text-xs text-stone-400">ستر وحصانة نسوية</div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-amber-600/30 aspect-video md:aspect-square group">
              <img
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80"
                alt="تراث النجف والقبيلة"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent flex items-end p-6">
                <p className="text-amber-200 text-xs italic font-amiri">
                  "أنساب عريقة كالنخيل الباسق، ممتدة الجذور في تراب العراق الشريف."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. قسم المكتبة التراثية: الكتب التي ذكرت ووثقت العشيرة (المتطلب رقم 3) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5" /> المراجع والمصنفات
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-amiri text-stone-100">
            الكتب والمصادر التي أرّخت لعشيرة الملالي وقبيلة عنزة
          </h2>
          <p className="text-stone-400 text-sm max-w-2xl mx-auto">
            مجموعة من أمهات الكتب والموسوعات التاريخية التي وثقت أنساب وبطون العشيرة ورجالاتها في العراق.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_BOOKS.map((book) => (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="group cursor-pointer rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-950/20 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="aspect-[3/4] rounded-xl overflow-hidden relative bg-stone-950 border border-stone-800">
                  <img
                    src={book.cover_image}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-stone-950/80 backdrop-blur-sm text-amber-300 text-[10px] px-2 py-0.5 rounded-md font-mono border border-stone-700">
                    {book.year_published}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-stone-100 text-base group-hover:text-amber-400 transition-colors line-clamp-1">
                    {book.title}
                  </h3>
                  <p className="text-stone-400 text-xs mt-0.5">
                    المؤلف: {book.author}
                  </p>
                </div>

                <p className="text-stone-300 text-xs leading-relaxed line-clamp-3">
                  {book.mention_context}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-800 mt-3 flex items-center justify-between text-xs text-amber-400 font-semibold">
                <span>عرض تفاصيل التوثيق</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* نافذة استعراض تفاصيل الكتاب المختار */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-xl w-full bg-stone-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setSelectedBook(null)}
              className="absolute top-4 left-4 p-2 text-stone-400 hover:text-stone-100 rounded-full bg-stone-800"
            >
              ✕
            </button>
            <div className="flex items-center gap-3 text-amber-400">
              <BookOpen className="w-6 h-6" />
              <h3 className="text-xl font-bold font-amiri text-stone-100">{selectedBook.title}</h3>
            </div>
            <div className="text-xs text-stone-400 space-y-1">
              <p><strong>المؤلف والباحث:</strong> {selectedBook.author}</p>
              <p><strong>سنة النشر والطباعة:</strong> {selectedBook.year_published}</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-stone-200 text-sm leading-relaxed">
              <strong className="block text-amber-300 mb-1">سياق ذكر عشيرة الملالي العنزية:</strong>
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

      {/* 4. قسم معرض الصور التوثيقية التاريخية (المتطلب رقم 3) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold mb-2">
              <ImageIcon className="w-3.5 h-3.5" /> الأرشيف البصري
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-stone-100">
              معرض الصور والوثائق التاريخية للعشيرة
            </h2>
          </div>
          <Link
            href="/feed"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            <span>مشاهدة المنشورات الحديثة للحائط</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className="group rounded-2xl bg-stone-900 border border-stone-800 overflow-hidden shadow-lg hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="aspect-video relative overflow-hidden bg-stone-950">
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
                <h3 className="font-bold text-stone-100 text-sm group-hover:text-amber-400 transition-colors">
                  {photo.title}
                </h3>
                <p className="text-stone-400 text-xs leading-relaxed">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ميزات المنصة والالتزام الصارم بالستر والخصوصية */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950/20 border border-stone-800 p-8 sm:p-12 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-amber-300">
              فلسفة المنصة ومعايير الحوكمة الصارمة
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm max-w-2xl mx-auto">
              بُنيت المنصة بأحدث أطر الويب العالمية مع الالتزام التام بالأعراف والتقاليد الإسلامية والعشائرية الأصيلة.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                1
              </div>
              <h3 className="text-base font-bold text-stone-100">سِتر تام وحصانة لبنات العشيرة</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                تُحجب أسماء الإناث وسيرهن وتعليقاتهن واسم الأم الرباعي تماماً عن الذكور والزوار؛ وتظهر الشجرة كاملة فقط للإناث المنتسبات عند تسجيل دخولهن.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                2
              </div>
              <h3 className="text-base font-bold text-stone-100">محرك استخراج الأجيال (25 سنة)</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                خاصية فريدة تتيح تحديد أي شخص كـ (Reference) ليجلب النظام كافة أبناء العشيرة المتطابقين في طبقة الـ 25 سنة المحيطة به بدقة رياضية.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                3
              </div>
              <h3 className="text-base font-bold text-stone-100">تطبيق تقدمي PWA وتخزين R2</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                تطبيق خفيف جداً يثبّت على الهواتف فوراً دون متجر، مع وسائط عالية السرعة لرفع الصور والفيديوهات عبر سحابة Cloudflare R2 العالمية.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
