-- ============================================================================
-- قاعدة بيانات تطبيق عشيرة الملالي العنزية — الإصدار الأولي v1.0
-- المتوافق مع إطار عمل B.R.I.C.K ومحرك الإنفاذ الحتمي v4.0
-- المؤلف والمعماري: م. مسلم عقيل عبد الحسن العنزي
-- ============================================================================

-- تمكين الإضافات الأساسية
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. جدول الأدوار والرتب السيادية
CREATE TYPE user_system_role AS ENUM (
    'developer',   -- م. مسلم عقيل (كامل الصلاحيات)
    'sheikh',      -- شيخ العشيرة
    'trustee',     -- معتمد العشيرة
    'supervisor',  -- مشرف المنصة
    'member',      -- عضو العشيرة
    'visitor'      -- زائر
);

-- 2. جدول الملفات الشخصية للأعضاء (Profiles)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_id UUID UNIQUE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL, -- الاسم الرباعي
    gender TEXT CHECK (gender IN ('male', 'female')) NOT NULL,
    dob DATE NOT NULL,
    mother_name TEXT NOT NULL, -- اسم الأم الرباعي (محجوب عن الذكور والزوار)
    phone TEXT,
    governorate TEXT NOT NULL, -- المحافظة
    district TEXT NOT NULL,    -- الحي / القضاء
    role user_system_role DEFAULT 'member',
    is_approved BOOLEAN DEFAULT FALSE, -- بانتظار موافقة المشرف
    avatar_url TEXT,
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. جدول الزوجات (Marriages)
CREATE TABLE IF NOT EXISTS public.marriages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    wife_number INT CHECK (wife_number BETWEEN 1 AND 4) NOT NULL,
    wife_name TEXT NOT NULL,
    wife_tribe TEXT NOT NULL,
    marriage_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. جدول الأبناء (Children)
CREATE TABLE IF NOT EXISTS public.children (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    child_order INT NOT NULL,
    name TEXT NOT NULL,
    gender TEXT CHECK (gender IN ('male', 'female')) NOT NULL,
    dob DATE NOT NULL,
    is_married BOOLEAN DEFAULT FALSE,
    children_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. جدول العشائر والقبائل (Tribes)
CREATE TABLE IF NOT EXISTS public.tribes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    parent_tribe TEXT DEFAULT 'قبيلة عنزة الوائلية',
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. جدول عقد الشجرة الجينية (Tree Nodes)
CREATE TABLE IF NOT EXISTS public.tree_nodes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tribe_id UUID REFERENCES public.tribes(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    gender TEXT CHECK (gender IN ('male', 'female')) NOT NULL,
    father_id UUID REFERENCES public.tree_nodes(id) ON DELETE SET NULL,
    generation_level INT NOT NULL DEFAULT 1,
    birth_year INT,
    death_year INT,
    profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    title TEXT,
    is_living BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. جدول المنشورات الحائطية (Posts)
CREATE TABLE IF NOT EXISTS public.posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    author_name TEXT NOT NULL,
    author_avatar TEXT,
    author_role user_system_role DEFAULT 'member',
    content TEXT NOT NULL,
    image_url TEXT,
    video_url TEXT,
    visibility TEXT DEFAULT 'clan_only' CHECK (visibility IN ('public', 'clan_only')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. جدول تفاعلات المنشورات (Reactions)
CREATE TABLE IF NOT EXISTS public.post_reactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
    user_id UUID,
    user_name TEXT,
    reaction TEXT DEFAULT 'like' CHECK (reaction IN ('like', 'heart', 'proud', 'applause')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(post_id, user_id)
);

-- 9. جدول تعليقات المنشورات (Post Comments)
CREATE TABLE IF NOT EXISTS public.post_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
    author_id UUID,
    author_name TEXT NOT NULL,
    content TEXT NOT NULL,
    is_guest BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. جدول السير الذاتية التوثيقية (Biographies)
CREATE TABLE IF NOT EXISTS public.biographies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    member_name TEXT NOT NULL,
    gender TEXT CHECK (gender IN ('male', 'female')) NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    historical_era TEXT,
    achievements TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. جدول تعليقات السيرة الذاتية (Bio Comments)
CREATE TABLE IF NOT EXISTS public.bio_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bio_id UUID NOT NULL REFERENCES public.biographies(id) ON DELETE CASCADE,
    author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    author_name TEXT NOT NULL,
    author_gender TEXT CHECK (author_gender IN ('male', 'female')) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. جدول الكتب والمراجع التاريخية (Heritage Books)
CREATE TABLE IF NOT EXISTS public.heritage_books (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    year_published TEXT,
    mention_context TEXT NOT NULL,
    cover_image TEXT,
    download_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. جدول معرض الصور التاريخي (Photo Gallery)
CREATE TABLE IF NOT EXISTS public.photo_gallery (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    era TEXT NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. جدول ذاكرة الأحياء والمحافظات (Governorates & Districts)
CREATE TABLE IF NOT EXISTS public.districts_memory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    governorate TEXT NOT NULL,
    district TEXT NOT NULL,
    frequency INT DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(governorate, district)
);

-- ============================================================================
-- تفعيل سياسات الأمان على مستوى الصف (Row Level Security - RLS)
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marriages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tree_nodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biographies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bio_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heritage_books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.photo_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.districts_memory ENABLE ROW LEVEL SECURITY;

-- السماح بالقراءة العامة للكتب والصور التراثية
CREATE POLICY "Public Read Heritage Books" ON public.heritage_books FOR SELECT USING (true);
CREATE POLICY "Public Read Photo Gallery" ON public.photo_gallery FOR SELECT USING (true);
CREATE POLICY "Public Read Districts" ON public.districts_memory FOR SELECT USING (true);

-- سياسة المنشورات: المنشور العام يراه الكل، العشائري يراه الأعضاء فقط
CREATE POLICY "Read Posts Policy" ON public.posts FOR SELECT USING (
    visibility = 'public' 
    OR (auth.role() = 'authenticated')
);

-- السماح للزوار بالتعليق على المنشورات العامة بحرية
CREATE POLICY "Allow Public Comments On Public Posts" ON public.post_comments FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.posts WHERE id = post_id AND visibility = 'public')
    OR (auth.role() = 'authenticated')
);

CREATE POLICY "Allow Reading Post Comments" ON public.post_comments FOR SELECT USING (true);
CREATE POLICY "Allow Reading Post Reactions" ON public.post_reactions FOR SELECT USING (true);

-- سياسة الستر الصارم للشجرة الجينية (Tree Nodes Gender Privacy):
-- الذكور يظهرون للجميع. الإناث لا تظهر إلا إذا كان المستخدم المسجل أنثى!
CREATE POLICY "Strict Tree Gender Policy" ON public.tree_nodes FOR SELECT USING (
    gender = 'male'
    OR (
        auth.role() = 'authenticated' 
        AND EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE profiles.auth_id = auth.uid() 
            AND profiles.gender = 'female'
        )
    )
);

-- سياسة الستر الصارم للسير الذاتية (Biographies):
-- سير الذكور يراها الأعضاء، سير الإناث تراها الإناث فقط!
CREATE POLICY "Strict Biographies Privacy" ON public.biographies FOR SELECT USING (
    gender = 'male'
    OR (
        auth.role() = 'authenticated'
        AND EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE profiles.auth_id = auth.uid() 
            AND profiles.gender = 'female'
        )
    )
);

-- سياسة الستر الصارم لتعليقات السير (Bio Comments):
CREATE POLICY "Strict Bio Comments Privacy" ON public.bio_comments FOR SELECT USING (
    author_gender = 'male'
    OR (
        auth.role() = 'authenticated'
        AND EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE profiles.auth_id = auth.uid() 
            AND profiles.gender = 'female'
        )
    )
);

-- ============================================================================
-- بذور البيانات الأولية (Seed Initial Data)
-- ============================================================================

-- 1. إضافة حساب المطور المهندس مسلم عقيل عبد الحسن العنزي
INSERT INTO public.profiles (
    email, full_name, gender, dob, mother_name, phone, governorate, district, role, is_approved, bio
) VALUES (
    'muslimakkeel@gmail.com',
    'مسلم عقيل عبد الحسن العنزي',
    'male',
    '1972-07-01',
    'محفوظة في السجل المصون',
    '+9647800000000',
    'النجف الأشرف',
    'حي الغدير',
    'developer',
    TRUE,
    'مطور المنظومة ومهندس النظم المعماري — أحد أبناء عشيرة الملالي العنزية ومؤلف إطار عمل B.R.I.C.K ومحرك الإنفاذ الحتمي'
) ON CONFLICT (email) DO UPDATE SET role = 'developer', is_approved = TRUE;

-- 2. إضافة قبيلة عنزة وعشيرة الملالي
INSERT INTO public.tribes (id, name, parent_tribe, description)
VALUES 
('a0000000-0000-0000-0000-000000000001', 'عشيرة الملالي العنزية', 'قبيلة عنزة الوائلية', 'من أعرق عشائر قبيلة عنزة في العراق، واستقرار تاريخي ممتد في النجف الأشرف والفرات الأوسط لأكثر من 300 عام.')
ON CONFLICT DO NOTHING;

-- 3. كتب تاريخية ومراجع وثقت العشيرة
INSERT INTO public.heritage_books (title, author, year_published, mention_context, cover_image)
VALUES 
('موسوعة العشائر العراقية', 'ثامر عبد الحسن العامري', '1992', 'توثيق أنساب قبيلة عنزة وتفرعات عشيرة الملالي في النجف والفرات الأوسط.', '/books/ashaer_iraq.jpg'),
('عشائر العراق', 'المحامي عباس العزاوي', '1947', 'المرجع الأمهاتي لتاريخ وأصول القبائل الوائلية والعشائر المتفرعة في العراق.', '/books/azzawi.jpg'),
('تاريخ النجف الأشرف ورجالاته', 'محمد حرز الدين', '1965', 'ذكر الأسر العنزية العريقة ودورها العلمي والاجتماعي الممتد منذ أكثر من ثلاثة قرون في النجف.', '/books/najaf_history.jpg'),
('أصدق الدلائل في أنساب بني وائل', 'عبد الله بن عبار العنزي', '1998', 'سفر جليل في أنساب عنزة وبطونها وشجراتها الممتدة في الجزيرة والعراق والشام.', '/books/bani_wael.jpg')
ON CONFLICT DO NOTHING;

-- 4. ذاكرة أولية لأحياء النجف والمحافظات العراقية
INSERT INTO public.districts_memory (governorate, district) VALUES
('النجف الأشرف', 'المدينة القديمة'),
('النجف الأشرف', 'حي الغدير'),
('النجف الأشرف', 'حي الوفاء'),
('النجف الأشرف', 'حي الأمير'),
('النجف الأشرف', 'حي الحنانة'),
('النجف الأشرف', 'الكوفة - السراي'),
('النجف الأشرف', 'الكوفة - ميسان'),
('كربلاء المقدسة', 'المركز القديم'),
('كربلاء المقدسة', 'حي الحسين'),
('كربلاء المقدسة', 'حي العباس'),
('بغداد', 'الكرخ'),
('بغداد', 'الرصافة'),
('بغداد', 'المنصور'),
('البصرة', 'العشار'),
('البصرة', 'البرجسية')
ON CONFLICT DO NOTHING;
