---
name: shamil-architecture
description: "ذاكرة معمارية نظام تطبيق شامل (ShamilApp) — إطار عمل B.R.I.C.K، محرك الإنفاذ الحتمي، سجل القرارات الهندسية، ومنع التراجعات الصامتة."
metadata:
  version: "1.5.8"
  framework: "B.R.I.C.K v4.0"
  author_theory: "م. مسلم عقيل عبد الحسن العنزي (الإصدار المعماري v4.0)"
  last_updated: "2026-11-27"
---

# ذاكرة معمارية تطبيق شامل (ShamilApp Architecture Skill)
## منظومة الحوكمة الهندسية وإطار عمل B.R.I.C.K (الإصدار v4.0)

> **تحذير لكل وكيل ومطور:** هذا الملف هو الذاكرة المعمارية المستمرة لتطبيق شامل عبر كافة الجلسات. اقرأه كاملاً قبل الشروع في أي عمل.
> كل إنجاز أو قرار يوثق هنا **بالإلحاق الصارم** (Append-Only) ويُحظر مسح السجل التاريخي أو استبداله.

---

## 0. المراجع الإلزامية الحاكمة (بالترتيب)
1. `D:\ShamilApp\shamil-app-web\AGENTS.md` — دستور تطبيق شامل، المبادئ الصارمة، سير النشر، والضوابط الثابتة.
2. `.agents/skills/brick-governance-framework/SKILL.md` — دستور إطار عمل B.R.I.C.K ومحرك الإنفاذ الحتمي وفق الورقة البحثية v0.4 للباحث م. مسلم عقيل عبد الحسن العنزي.
3. `.agents/skills/shamil-architecture/SKILL.md` — ذاكرة المشروع المعمارية الحالية (الهيكل، التقدم، السجل التاريخي، والقرارات).
4. `.agents/skills/deliberation-council/SKILL.md` — بروتوكول قاعة العمليات ومجلس المداولة الموسع (اللجنة الخماسية ونظام الجولتين).
5. `.agents/skills/vercel-react-best-practices/SKILL.md` — ممارسات الأداء والجودة المعيارية للواجهات وتخفيف استهلاك الموارد.

---

## 1. هوية النظام والمواصفات التقنية
- **المنصة:** تطبيق شامل (ShamilApp) — منصة متعددة الخدمات (محادثات فورية، شبكة تواصل اجتماعي ShaGram، منصة فيديو شامتوب ShamaTube، الذكاء الاصطناعي شملي Shamli AI، متجر حاجة ونضارة، وألعاب ترفيهية).
- **البيئة التقنية:** 
  - واجهة الويب: React 18 + Vite 5 + Tailwind CSS + Zustand + TanStack Query.
  - تطبيق أندرويد الأصيل: Capacitor 7 + Android Native SDK (Java/Gradle).
- **قاعدة البيانات السحابية السيادية:** مشروع سوبابيس الموحد الشامل:
  - **Project Name:** `ShamilApp`
  - **Project ID:** `vrsuvebfqubzejpmoqqe`
  - **Region:** `eu-north-1` (North EU - Stockholm)
  - يضم كافة الجداول السيادية للمنظومة بدون أي تجزئة وهمية.
- **سحابة التخزين السحابي عالي السرعة:** Cloudflare R2 Storage:
  - معرف الحساب: `b537c9859d20ac6ea4c28c0e02ce8f02.r2.cloudflarestorage.com`
  - مدعوم بروابط رفع مؤقتة ومؤمنة عبر Supabase Edge Functions.
- **التوزيع والتحديث:** سيرفر صفحة الهبوط وتوزيع حزم الـ APK:
  - النطاق: `https://shamelapp.com` (المسار المحلي: `D:\New-landing-page`)
  - ملف فحص النسخ: `D:\New-landing-page\public\version.json`

---

## 2. الدرع المعماري ومحرك الإنفاذ الحتمي لإطار B.R.I.C.K

- **المصطلحات الرسمية الحصرية:** يُحظر حظراً باتاً استخدام لفظ «طابوق» أو مشتقاته؛ وتُعتمد حصراً مصطلحات ورقة الباحث م. مسلم عقيل عبد الحسن العنزي: **«إطار عمل B.R.I.C.K»**، **«محرك الإنفاذ الحتمي»**، و**«الأنوية المعمارية B.R.I.C.K (Kernels)»**.

### المسلمات السيادية لإطار B.R.I.C.K في بيئة تطبيق شامل:
1. **مسلمة شمولية التغطية وانعدام الأيتام (Zero-Orphan Invariant):** كافة ملفات `src/` منسوبة 100% لأنوية B.R.I.C.K السيادية.
2. **مسلمة الحيازة الأحادية المطلقة (Exclusive Single Ownership Invariant):** حظر الملكية المشتركة لأي ملف أو مكون بين نواتين.
3. **مسلمة مطابقة الحالة التشفيرية (Cryptographic State Invariant):** تتبع بصمات الملفات عبر `bricks/fingerprints.json` ومنع التعديلات العشوائية.
4. **مسلمة حصانة الأذونات والتأصيل الهيكلي (Privilege & Schema Grounding Invariant):** حظر هلوسة حقول قاعدة البيانات، وتأكيد وجود الجداول في `vrsuvebfqubzejpmoqqe` قبل كتابة الاستعلامات.
5. **المناعة المطلقة من تسريب الأسرار (Zero-Secret Immunity):** حظر تضمين أي مفاتيح سرية صريحة في الكود.
6. **مراعاة بيئة الموبايل وأندرويد (Mobile/Capacitor Native Context):** منع المهام العالقة خلف WebView، احترام دورة حياة أندرويد، وفصل تخزين الذاكرة المؤقتة.
7. **حظر حلول المزامنة الهشة:** منع `setTimeout` لمزامنة الواجهات أو التركيز منعاً باتاً.

---

## 3. كتالوج الجداول وقواعد البيانات وقنوات التخزين R2

### جداول Supabase الموحدة (`vrsuvebfqubzejpmoqqe`):
- **المحادثات والرسائل:** `conversations`, `conversation_members`, `messages`, `message_reads`, `scheduled_messages`, `hidden_messages`, `shamil_audio_calls`.
- **شبكة ShaGram والمنشورات:** `posts`, `post_comments`, `post_likes`, `stories`, `story_likes`.
- **المقالات والتدوينات:** `articles`, `article_comments`, `article_likes`.
- **شامتوب (ShamaTube):** `shamatube_videos`, `shamatube_comments`, `shamatube_emotes`, `shamatube_blocks`, `shamatube_hidden`, `shamatube_reports`.
- **الذكاء الاصطناعي شملي (Shamli AI):** `shamil_connections`, `shamil_interactions`.
- **المتجر والتجارة (حاجة ونضارة):** `haja_products`, `haja_categories`, `haja_merchants`, `haja_orders`, `haja_order_items`, `haja_cart`, `haja_product_likes`, `nadara_products`, `nadara_orders`, `nadara_order_items`, `nadara_cart`, `nadara_comments`, `nadara_districts`, `nadara_user_addresses`.
- **الحسابات والأمان والإشعارات:** `profiles`, `notifications`, `push_tokens`, `push_subscriptions`, `admin_tips`, `debug_logs`.

### حاويات Cloudflare R2 ودوال الرفع:
- **المحادثات:** `conv-audios`, `conv-images`, `conv-videos`, `conv-documents` (عبر Edge Function: `chat-r2-upload`).
- **التواصل الاجتماعي والمقالات:** `shg-videos`, `shg-images`, `shg-audios`, `articles-media`, `journal-storage`, `resolve-media` (عبر Edge Function: `shagram-r2-upload` و `shagram-r2-delete`).
- **المتجر الإلكتروني:** `haja-storage` (عبر Edge Function: `haja-r2-upload` و `haja-r2-delete`).

---

## 4. السجل التاريخي للقرارات المعمارية (Decisions Log)

### [2026-11-27] DEC-01: تصحيح وتوحيد هيكل قاعدة البيانات السحابية Supabase
- **الدافع:** إزالة الالتباس التاريخي حول وجود مشروعين منفصلين (Chat DB و ShaGram DB) في بعض الملفات القديمة.
- **القرار والتحقق:**
  1. تم إثبات وتوثيق أن تطبيق شامل يعتمد مشروع Supabase موحد شامل هو `vrsuvebfqubzejpmoqqe`.
  2. تم تصحيح الدستور `AGENTS.md` وخارطة السيرفرات الحية لإلغاء أي ازدواجية وهمية.

### [2026-11-27] DEC-02: حل معضلة التحديث v1.5.8 وحلقة التكرار وإصلاح وسائط R2
- **الدافع:** وقوع المستخدمين في حلقة تحديث متكررة وعدم قدرة التطبيق على رفع وسائط المحادثات.
- **القرار والتنفيذ:**
  1. تشخيص السبب الجذري: تناقض رقم الإصدار في `package.json` مع `version.json` في صفحة الهبوط وتصليد دوال الرفع R2.
  2. مزامنة الإصدارات إلى `1.5.8` بالكامل في حزمة الويب وأندرويد وصفحة الهبوط.
  3. ربط رفع وسائط المحادثات بدالة الحافة `chat-r2-upload` وحل مشكلة البناء والتوقيع بمفتاح `release.jks`.
  4. بناء نسخة الـ APK وتصديرها واختبار البناء محلياً بنجاح 100%.

### [2026-11-27] DEC-03: تأسيس حوكمة إطار عمل B.R.I.C.K ونقل منظومة المهارات ومجلس المداولة
- **الدافع:** توحيد بيئة التطوير مع المعايير السيادية المعتمدة في مشروع الإدارة الموحد `D:\InfTeleKarbala\` ومنع التراجعات العشوائية.
- **القرار والتنفيذ:**
  1. استنساخ وتوطين مهارات الحوكمة: `brick-governance-framework` و `deliberation-council` و `vercel-react-best-practices`.
  2. صياغة الذاكرة المعمارية المستمرة `shamil-architecture` وتثبيت قواعد العمل الموحدة.
  3. اعتماد بروتوكول قاعة العمليات ومجلس المداولة الموسع (اللجنة الخماسية بنظام الجولتين) لكافة القرارات الهندسية الحساسة.

### [2026-11-27] DEC-04: تدشين الأنوية المعمارية السيادية B.R.I.C.K الست ومحرك الإنفاذ الحتمي (OPS-03)
- **الدافع:** حسم الحدود السيادية لكود تطبيق شامل (473 ملفاً) وفرز الجداول السحابية الـ 40+ وحاويات R2 الـ 11 ومنع التداخل والملفات اليتيمة.
- **القرار والتنفيذ:**
  1. انعقاد قاعة العمليات ومجلس المداولة الموسع بجولتين كاملتين وحسم العيوب القاتلة وصدور قرار المايسترو بالإجماع.
  2. تقسيم النظام إلى 6 أنوية سيادية معمارية في `bricks/registry.json` بنسبة تغطية 100% (473/473 ملفاً) دون أي ملف يتيم (Zero Orphans).
  3. صياغة العقل المركزي `bricks/CORE-BRAIN.md` لتوثيق ملكيات وحيازات الأنوية.
  4. برمجة وتشغيل محرك الإنفاذ الحتمي `scripts/verify-bricks.mjs` وتوليد البصمات التشفيرية الأولى SHA-256 في `bricks/fingerprints.json`.
  5. دمج بوابة الإنفاذ `gate` و `verify-bricks` ضمن أوامر `package.json` وسير البناء لضمان منع التراجعات الصامتة.

### [2026-11-27] DEC-05: التصليد الكامل لربط Cloudflare R2 وحل معضلتي دوران التحديث ورفع وسائط المحادثات
- **الدافع:** شكوى المستخدم من حلقة التحديث المفرغة وعطل تثبيت الـ APK (خطأ 89% والمسار غير الموجود) وعطل رفع صور المحادثة (خطأ 401 Network error during upload).
- **التشخيص والقرار الجذري:**
  1. تشخيص حلقة التحديث: ملف الـ APK 1.5.8 لم يكن مدفوعاً لمستودع صفحة الهبوط في الإنتاج، فتم عمل commit & push لتحديث السيرفر الحي `shamelapp.com`.
  2. تشخيص فشل التثبيت: إرجاع `localUri` المعطوب من `DownloadManager`؛ تم تصحيح `BackgroundDownloaderPlugin.java` و `ApkInstallerPlugin.java` لترجع دائماً المسار الفيزيائي الفعلي على القرص مع التحقق من حجم الملف ومنع سباق الخيوط في `useAppUpdate.ts`.
  3. تشخيص عطل رفع الصور: مفاتيح `R2_ACCESS_KEY_ID` و `R2_SECRET_ACCESS_KEY` القديمة كانت ترفض من Cloudflare بـ 401 Unauthorized؛ تم توليد توكن R2 جديد برتبة كاملة (`Admin Read & Write`) وتحديث أسرار سوبابيس برمجياً عبر الـ Management API.
  4. التحقق والبرهان: تنفيذ فحص رفع مباشر ناجح 100% بـ HTTP 200 OK، وفحص قراءة عام ناجح من `pub-95a679f804a94a4591c2b67c30ac748e.r2.dev` بـ HTTP 200 OK.

### [2026-11-28] DEC-06: استئصال انهيار الشاشة البيضاء بعد تسجيل الدخول وتدشين حاجز الأخطاء العام (Global Error Boundary)
- **الدافع:** بعد تثبيت النسخة 1.5.8، ظهور شاشة بيضاء متجمدة (White Screen of Death) فور إتمام تسجيل الدخول والانتقال إلى لوحة التحكم الرئيسية.
- **التشخيص والسبب الجذري الحتمي:**
  1. وجود متغير غير معرّف نطاقياً `initDelay` في سطر 223 من `src/App.tsx` داخل مؤقت تهيئة الـ Realtime (`setTimeout(..., initDelay)`). قبل تسجيل الدخول (`user == null`) كان الـ Hook يتوقف مبكراً، ولكن بمجرد تسجيل الدخول ووجود `user` كان استدعاء الـ Hook يرمي فوراً استثناء `ReferenceError: initDelay is not defined` مما يؤدي إلى انهيار شجرة React بالكامل لعدم وجود Error Boundary في التطبيق.
  2. وجود حرف عربي عشوائي زائد ('ك') في السطر الأول من `src/services/alertSystem.ts` يهدد سلامة الحزمة.
- **القرار والتنفيذ الهيكلي:**
  1. تصحيح المتغير في `src/App.tsx`: `const initDelay = isMobile() ? 1000 : 300;` لضمان استقرار تهيئة الـ Realtime على الهواتف والمتصفحات.
  2. تنظيف ملف `src/services/alertSystem.ts` من الحرف الزائد، وتأكيد انخفاض أخطاء `TS2304` إلى الصفر عبر فحص `tsc -p tsconfig.app.json`.
  3. إنشاء مكون حاجز أخطاء شامل `src/components/common/ErrorBoundary.tsx` وتغليف تطبيق `src/main.tsx` به بالكامل، مع إمكانية إعادة التشغيل ومسح الذاكرة المؤقتة وعرض التفاصيل الفنية لأي استثناء بدلاً من الشاشات البيضاء الصامتة.
  4. تسجيل الملف الجديد في النواة `BRICK-01-CORE`، وتحديث بصمات محرك الإنفاذ الحتمي (`verify-bricks --snapshot` و `--strict` بنجاح 100%).
  5. إعادة بناء الويب مع Vite، ومزامنة كاباسيتور، وتجميع حزمة أندرويد النهائية APK 1.5.8 عبر Gradle بنجاح تام، ودفعها فوراً إلى مستودع صفحة الهبوط `https://shamelapp.com`.

