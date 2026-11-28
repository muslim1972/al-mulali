-- ============================================================================
-- إصلاح العيب القاتل (42P17 - Infinite Recursion) في سياسات RLS
-- حل حاسم يمنع التداخل اللانهائي في جداول profiles و marriages و children
-- ============================================================================

-- 1. دوال أمان بصلاحيات المعرّف (SECURITY DEFINER) تتفادى تكرار فحص RLS
CREATE OR REPLACE FUNCTION public.is_developer_or_supervisor()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE auth_id = auth.uid() AND role IN ('developer', 'supervisor')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE OR REPLACE FUNCTION public.get_current_profile_id()
RETURNS UUID AS $$
DECLARE
    pid UUID;
BEGIN
    SELECT id INTO pid FROM public.profiles WHERE auth_id = auth.uid() LIMIT 1;
    RETURN pid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- 2. إعادة تعريف سياسات جدول الملفات الشخصية (public.profiles) بشكل سليم وسريع
DROP POLICY IF EXISTS "Allow user to read profiles" ON public.profiles;
CREATE POLICY "Allow user to read profiles" ON public.profiles 
FOR SELECT USING (
    -- صاحب الحساب يرى حسابه
    auth_id = auth.uid()
    -- الحسابات المعتمدة ظاهرة
    OR is_approved = TRUE
    -- الزوار أو المطور
    OR public.is_developer_or_supervisor()
    OR auth.role() = 'anon'
);

DROP POLICY IF EXISTS "Allow user to insert profile" ON public.profiles;
CREATE POLICY "Allow user to insert profile" ON public.profiles 
FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow user to update own profile" ON public.profiles;
CREATE POLICY "Allow user to update own profile" ON public.profiles 
FOR UPDATE USING (
    auth_id = auth.uid() 
    OR email = auth.jwt() ->> 'email'
    OR public.is_developer_or_supervisor()
) WITH CHECK (
    auth_id = auth.uid() 
    OR email = auth.jwt() ->> 'email'
    OR public.is_developer_or_supervisor()
);

-- 3. إعادة تعريف سياسات جدول الزوجات (public.marriages)
DROP POLICY IF EXISTS "Allow user to read marriages" ON public.marriages;
CREATE POLICY "Allow user to read marriages" ON public.marriages 
FOR SELECT USING (
    user_id = public.get_current_profile_id()
    OR public.is_developer_or_supervisor()
);

DROP POLICY IF EXISTS "Allow user to insert marriages" ON public.marriages;
CREATE POLICY "Allow user to insert marriages" ON public.marriages 
FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow user to update own marriages" ON public.marriages;
CREATE POLICY "Allow user to update own marriages" ON public.marriages 
FOR UPDATE USING (
    user_id = public.get_current_profile_id()
    OR public.is_developer_or_supervisor()
);

DROP POLICY IF EXISTS "Allow user to delete own marriages" ON public.marriages;
CREATE POLICY "Allow user to delete own marriages" ON public.marriages 
FOR DELETE USING (
    user_id = public.get_current_profile_id()
    OR public.is_developer_or_supervisor()
);

-- 4. إعادة تعريف سياسات جدول الأبناء (public.children)
DROP POLICY IF EXISTS "Allow user to read children" ON public.children;
CREATE POLICY "Allow user to read children" ON public.children 
FOR SELECT USING (
    parent_id = public.get_current_profile_id()
    OR public.is_developer_or_supervisor()
    OR gender = 'male'
    OR auth.role() = 'authenticated'
);

DROP POLICY IF EXISTS "Allow user to insert children" ON public.children;
CREATE POLICY "Allow user to insert children" ON public.children 
FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow user to update own children" ON public.children;
CREATE POLICY "Allow user to update own children" ON public.children 
FOR UPDATE USING (
    parent_id = public.get_current_profile_id()
    OR public.is_developer_or_supervisor()
);

DROP POLICY IF EXISTS "Allow user to delete own children" ON public.children;
CREATE POLICY "Allow user to delete own children" ON public.children 
FOR DELETE USING (
    parent_id = public.get_current_profile_id()
    OR public.is_developer_or_supervisor()
);
