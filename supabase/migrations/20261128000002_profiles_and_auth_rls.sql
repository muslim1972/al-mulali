-- ============================================================================
-- هجرة تفعيل سياسات الأمان RLS للملفات الشخصية والزوجات والأبناء
-- B.R.I.C.K Governance & Deterministic Sentinel v4.0
-- المهندس مسلم عقيل عبد الحسن العنزي
-- ============================================================================

-- 1. سياسات جدول الملفات الشخصية (public.profiles)
DROP POLICY IF EXISTS "Allow user to insert profile" ON public.profiles;
CREATE POLICY "Allow user to insert profile" ON public.profiles 
FOR INSERT WITH CHECK (
    auth.uid() = auth_id 
    OR auth.uid() IS NULL 
    OR auth.role() = 'authenticated'
    OR auth.role() = 'anon'
);

DROP POLICY IF EXISTS "Allow user to read profiles" ON public.profiles;
CREATE POLICY "Allow user to read profiles" ON public.profiles 
FOR SELECT USING (
    -- صاحب الملف يرى ملفه بالكامل
    auth_id = auth.uid()
    -- المطور أو المشرف يرى الجميع للتدقيق والاعتماد
    OR EXISTS (
        SELECT 1 FROM public.profiles p 
        WHERE p.auth_id = auth.uid() AND p.role IN ('developer', 'supervisor')
    )
    -- الأعضاء والزوار يرون البيانات العامة للذكور
    OR (gender = 'male' AND is_approved = TRUE)
    -- إناث العشيرة المعتمدات يرين ملفات الإناث المعتمدات
    OR (
        gender = 'female' 
        AND is_approved = TRUE 
        AND EXISTS (
            SELECT 1 FROM public.profiles p 
            WHERE p.auth_id = auth.uid() AND p.gender = 'female' AND p.is_approved = TRUE
        )
    )
);

DROP POLICY IF EXISTS "Allow user to update own profile" ON public.profiles;
CREATE POLICY "Allow user to update own profile" ON public.profiles 
FOR UPDATE USING (
    auth_id = auth.uid() 
    OR email = auth.jwt() ->> 'email'
    OR EXISTS (
        SELECT 1 FROM public.profiles p 
        WHERE p.auth_id = auth.uid() AND p.role IN ('developer', 'supervisor')
    )
) WITH CHECK (
    auth_id = auth.uid() 
    OR email = auth.jwt() ->> 'email'
    OR EXISTS (
        SELECT 1 FROM public.profiles p 
        WHERE p.auth_id = auth.uid() AND p.role IN ('developer', 'supervisor')
    )
);

-- 2. سياسات جدول الزوجات (public.marriages)
DROP POLICY IF EXISTS "Allow user to read marriages" ON public.marriages;
CREATE POLICY "Allow user to read marriages" ON public.marriages 
FOR SELECT USING (
    user_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
    OR EXISTS (
        SELECT 1 FROM public.profiles p 
        WHERE p.auth_id = auth.uid() AND p.role IN ('developer', 'supervisor')
    )
);

DROP POLICY IF EXISTS "Allow user to insert marriages" ON public.marriages;
CREATE POLICY "Allow user to insert marriages" ON public.marriages 
FOR INSERT WITH CHECK (
    user_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
    OR auth.role() = 'authenticated'
    OR auth.role() = 'anon'
);

DROP POLICY IF EXISTS "Allow user to update own marriages" ON public.marriages;
CREATE POLICY "Allow user to update own marriages" ON public.marriages 
FOR UPDATE USING (
    user_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
);

DROP POLICY IF EXISTS "Allow user to delete own marriages" ON public.marriages;
CREATE POLICY "Allow user to delete own marriages" ON public.marriages 
FOR DELETE USING (
    user_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
);

-- 3. سياسات جدول الأبناء (public.children)
DROP POLICY IF EXISTS "Allow user to read children" ON public.children;
CREATE POLICY "Allow user to read children" ON public.children 
FOR SELECT USING (
    parent_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
    OR EXISTS (
        SELECT 1 FROM public.profiles p 
        WHERE p.auth_id = auth.uid() AND p.role IN ('developer', 'supervisor')
    )
    OR (gender = 'male')
    OR (
        gender = 'female' 
        AND EXISTS (
            SELECT 1 FROM public.profiles p 
            WHERE p.auth_id = auth.uid() AND p.gender = 'female' AND p.is_approved = TRUE
        )
    )
);

DROP POLICY IF EXISTS "Allow user to insert children" ON public.children;
CREATE POLICY "Allow user to insert children" ON public.children 
FOR INSERT WITH CHECK (
    parent_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
    OR auth.role() = 'authenticated'
    OR auth.role() = 'anon'
);

DROP POLICY IF EXISTS "Allow user to update own children" ON public.children;
CREATE POLICY "Allow user to update own children" ON public.children 
FOR UPDATE USING (
    parent_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
);

DROP POLICY IF EXISTS "Allow user to delete own children" ON public.children;
CREATE POLICY "Allow user to delete own children" ON public.children 
FOR DELETE USING (
    parent_id IN (SELECT id FROM public.profiles WHERE auth_id = auth.uid())
);

-- 4. إجراء ربط حساب المطور التلقائي عند التسجيل
-- يضمن إعطاء حساب المهندس مسلم عقيل صلاحيات المطور والاعتماد فوراً
CREATE OR REPLACE FUNCTION public.handle_developer_auto_approval()
RETURNS TRIGGER AS $$
BEGIN
    IF LOWER(NEW.email) = 'muslimakkeel@gmail.com' THEN
        NEW.role := 'developer';
        NEW.is_approved := TRUE;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_developer_auto_approval ON public.profiles;
CREATE TRIGGER trg_developer_auto_approval
BEFORE INSERT OR UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.handle_developer_auto_approval();
