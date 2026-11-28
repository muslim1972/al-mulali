-- ============================================================================
-- تثبيت كلمة المرور وتأكيد الحساب السيادي للمهندس مسلم عقيل
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- 1. التأكد من وجود وتأكيد حساب المطور في auth.users وتعيين كلمة المرور 123456
UPDATE auth.users 
SET 
    encrypted_password = extensions.crypt('123456', extensions.gen_salt('bf')),
    email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
    updated_at = NOW(),
    raw_app_meta_data = '{"provider":"email","providers":["email"]}',
    raw_user_meta_data = '{"full_name":"مسلم عقيل عبد الحسن العنزي","role":"developer"}'
WHERE LOWER(email) = 'muslimakkeel@gmail.com';

-- 2. ربط معرف auth_id في جدول الملفات الشخصية public.profiles
UPDATE public.profiles 
SET 
    auth_id = (SELECT id FROM auth.users WHERE LOWER(email) = 'muslimakkeel@gmail.com' LIMIT 1),
    role = 'developer',
    is_approved = TRUE,
    updated_at = NOW()
WHERE LOWER(email) = 'muslimakkeel@gmail.com';
