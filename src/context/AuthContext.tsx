"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { UserProfile, UserRole, Gender, WifeEntry, ChildEntry } from "@/lib/types";
import { createClient } from "@/utils/supabase/client";

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  isApproved: boolean;
  gender: Gender;
  isDeveloper: boolean;
  isSupervisor: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string; message?: string }>;
  logout: () => Promise<void>;
  submitRegistration: (data: {
    fullName: string;
    email: string;
    password?: string;
    gender: Gender;
    dob: string;
    motherName: string;
    phone: string;
    governorate: string;
    district: string;
    wives: WifeEntry[];
    children: ChildEntry[];
  }) => Promise<{ success: boolean; message?: string; error?: string }>;
  changePassword: (newPassword: string) => Promise<{ success: boolean; error?: string }>;
  updateProfileData: (
    data: Partial<UserProfile>,
    wives?: WifeEntry[],
    children?: ChildEntry[]
  ) => Promise<{ success: boolean; error?: string }>;
  loadFamilyDetails: (profileId: string) => Promise<{ wives: WifeEntry[]; children: ChildEntry[] }>;
  testSwitchRole: (newRole: UserRole, gender?: Gender) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const supabase = createClient();

  // جلب الملف الشخصي المطابق من Supabase
  const fetchUserProfile = useCallback(async (authId: string, email?: string): Promise<UserProfile | null> => {
    try {
      let query = supabase.from("profiles").select("*");
      if (email) {
        query = query.or(`auth_id.eq.${authId},email.eq.${email.toLowerCase()}`);
      } else {
        query = query.eq("auth_id", authId);
      }

      const { data, error } = await query.maybeSingle();

      if (error) {
        console.error("خطأ استرجاع الملف الشخصي:", error);
        return null;
      }

      if (data) {
        // تحديث auth_id إذا لم يكن مرتبطاً
        if (!data.auth_id && authId) {
          await supabase.from("profiles").update({ auth_id: authId }).eq("id", data.id);
          data.auth_id = authId;
        }

        const profile: UserProfile = {
          id: data.id,
          email: data.email,
          full_name: data.full_name,
          gender: data.gender,
          dob: data.dob,
          mother_name: data.mother_name,
          phone: data.phone || "",
          governorate: data.governorate,
          district: data.district,
          role: data.role as UserRole,
          is_approved: data.is_approved,
          avatar_url: data.avatar_url,
          bio: data.bio,
          created_at: data.created_at
        };

        setUser(profile);
        if (typeof window !== "undefined") {
          localStorage.setItem("almulali_active_user", JSON.stringify(profile));
        }
        return profile;
      }
    } catch (err) {
      console.error("فشل معالجة استرجاع الملف الشخصي:", err);
    }
    return null;
  }, [supabase]);

  // إدارة الجلسة الحقيقية فقط بدون أي جلسات وهمية
  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user && isMounted) {
          await fetchUserProfile(session.user.id, session.user.email);
        } else if (isMounted) {
          // إذا لم تكن هناك جلسة نشطة حقيقية في Supabase، نضمن أن الحالة زائر غير مسجل
          setUser(null);
          if (typeof window !== "undefined") {
            localStorage.removeItem("almulali_active_user");
          }
        }
      } catch (err) {
        console.error("خطأ تهيئة الجلسة:", err);
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        if (session?.user) {
          await fetchUserProfile(session.user.id, session.user.email);
        }
      } else if (event === "SIGNED_OUT") {
        setUser(null);
        if (typeof window !== "undefined") {
          localStorage.removeItem("almulali_active_user");
        }
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase, fetchUserProfile]);

  // تسجيل الدخول الحقيقي عبر Supabase Auth مع رسائل عربية كريمة
  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string; message?: string }> => {
    try {
      const cleanEmail = email.trim().toLowerCase();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: pass,
      });

      if (error) {
        let arabicMessage = "بيانات الدخول غير صحيحة. يرجى التأكد من البريد الإلكتروني وكلمة المرور.";
        if (error.message.toLowerCase().includes("invalid login credentials")) {
          arabicMessage = "البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التأكد من كتابتها بشكل صحيح.";
        } else if (error.message.toLowerCase().includes("email not confirmed")) {
          arabicMessage = "البريد الإلكتروني بانتظار التأكيد.";
        } else if (error.message.toLowerCase().includes("rate limit")) {
          arabicMessage = "تم تجاوز عدد المحاولات المسموح بها، يرجى الانتظار قليلاً ثم إعادة المحاولة.";
        }
        return { success: false, error: arabicMessage };
      }

      if (data.user) {
        const profile = await fetchUserProfile(data.user.id, data.user.email);
        if (profile) {
          if (!profile.is_approved && profile.role !== "developer") {
            return {
              success: true,
              message: "تم تسجيل الدخول بنجاح! حسابك قيد مراجعة المشرفين وسيتفعل بالكامل قريباً."
            };
          }
          return { success: true };
        }
        return { success: true };
      }

      return { success: false, error: "تعذر استرجاع بيانات الحساب." };
    } catch (err: any) {
      return { success: false, error: err.message || "حدث خطأ غير متوقع أثناء تسجيل الدخول." };
    }
  };

  // تسجيل الخروج التام
  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    } finally {
      setUser(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem("almulali_active_user");
      }
    }
  };

  // إنشاء حساب وتقديم طلب انتساب جديد
  const submitRegistration = async (data: {
    fullName: string;
    email: string;
    password?: string;
    gender: Gender;
    dob: string;
    motherName: string;
    phone: string;
    governorate: string;
    district: string;
    wives: WifeEntry[];
    children: ChildEntry[];
  }): Promise<{ success: boolean; message?: string; error?: string }> => {
    try {
      const cleanEmail = data.email.trim().toLowerCase();
      const isDev = cleanEmail === "muslimakkeel@gmail.com";

      // 1. إنشاء الحساب في Supabase Auth إذا تم توفير كلمة مرور
      let authUserId: string | null = null;
      if (data.password) {
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email: cleanEmail,
          password: data.password,
        });

        if (authError) {
          if (!authError.message.toLowerCase().includes("already registered")) {
            return { success: false, error: authError.message };
          }
        } else {
          authUserId = authData.user?.id || null;
        }
      }

      // 2. إدراج أو تحديث الملف الشخصي في public.profiles
      const profilePayload = {
        auth_id: authUserId,
        email: cleanEmail,
        full_name: data.fullName.trim(),
        gender: data.gender,
        dob: data.dob,
        mother_name: data.motherName.trim(),
        phone: data.phone.trim(),
        governorate: data.governorate,
        district: data.district.trim(),
        role: isDev ? "developer" : "member",
        is_approved: isDev,
        bio: isDev
          ? "مطور المنظومة ومهندس النظم المعماري — أحد أبناء عشيرة الملالي ومؤلف إطار عمل B.R.I.C.K ومحرك الإنفاذ الحتمي."
          : "أحد أبناء عشيرة الملالي العنزية بالنجف الأشرف."
      };

      const { data: profileRow, error: profError } = await supabase
        .from("profiles")
        .upsert(profilePayload, { onConflict: "email" })
        .select()
        .single();

      if (profError) {
        return { success: false, error: "تعذر حفظ بيانات الملف الشخصي في قاعدة البيانات: " + profError.message };
      }

      const profileId = profileRow.id;

      // 3. إدراج الزوجات في جدول public.marriages
      if (profileId && data.wives && data.wives.length > 0) {
        const validWives = data.wives
          .filter(w => w.wife_name && w.wife_name.trim().length > 0)
          .map((w, idx) => ({
            user_id: profileId,
            wife_number: idx + 1,
            wife_name: w.wife_name.trim(),
            wife_tribe: w.wife_tribe.trim(),
            marriage_date: w.marriage_date || null
          }));

        if (validWives.length > 0) {
          await supabase.from("marriages").delete().eq("user_id", profileId);
          await supabase.from("marriages").insert(validWives);
        }
      }

      // 4. إدراج الأبناء في جدول public.children
      if (profileId && data.children && data.children.length > 0) {
        const validChildren = data.children
          .filter(c => c.name && c.name.trim().length > 0)
          .map((c, idx) => ({
            parent_id: profileId,
            child_order: idx + 1,
            name: c.name.trim(),
            gender: c.gender,
            dob: c.dob || "2000-01-01",
            is_married: c.is_married || false,
            children_count: c.children_count || 0
          }));

        if (validChildren.length > 0) {
          await supabase.from("children").delete().eq("parent_id", profileId);
          await supabase.from("children").insert(validChildren);
        }
      }

      if (isDev) {
        setUser(profileRow as UserProfile);
        if (typeof window !== "undefined") {
          localStorage.setItem("almulali_active_user", JSON.stringify(profileRow));
        }
      }

      return {
        success: true,
        message: isDev
          ? "تم توثيق وتفعيل حساب مطور المنظومة فوراً! مرحباً بك يا م. مسلم."
          : "تم حفظ طلب انتسابك وربط بياناتك بنجاح! طلبك الآن بانتظار اعتماد المشرفين ليتم تفعيل حسابك."
      };
    } catch (err: any) {
      return { success: false, error: err.message || "حدث خطأ غير متوقع أثناء إرسال الطلب." };
    }
  };

  // تغيير كلمة المرور عبر Supabase Auth
  const changePassword = async (newPassword: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || "فشل تغيير كلمة المرور." };
    }
  };

  // تحديث بيانات الملف الشخصي والزوجات والأبناء
  const updateProfileData = async (
    data: Partial<UserProfile>,
    wives?: WifeEntry[],
    children?: ChildEntry[]
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "لا يوجد مستخدم مسجل حالياً." };

    try {
      const updatePayload: Record<string, any> = {};
      if (data.full_name !== undefined) updatePayload.full_name = data.full_name.trim();
      if (data.dob !== undefined) updatePayload.dob = data.dob;
      if (data.mother_name !== undefined) updatePayload.mother_name = data.mother_name.trim();
      if (data.phone !== undefined) updatePayload.phone = data.phone.trim();
      if (data.governorate !== undefined) updatePayload.governorate = data.governorate;
      if (data.district !== undefined) updatePayload.district = data.district.trim();
      if (data.bio !== undefined) updatePayload.bio = data.bio;
      updatePayload.updated_at = new Date().toISOString();

      const { data: updatedRow, error: updateError } = await supabase
        .from("profiles")
        .update(updatePayload)
        .eq("id", user.id)
        .select()
        .single();

      if (updateError) {
        return { success: false, error: "فشل تحديث البيانات في قاعدة البيانات: " + updateError.message };
      }

      // تحديث الزوجات
      if (wives !== undefined) {
        await supabase.from("marriages").delete().eq("user_id", user.id);
        const validWives = wives
          .filter(w => w.wife_name && w.wife_name.trim().length > 0)
          .map((w, idx) => ({
            user_id: user.id,
            wife_number: idx + 1,
            wife_name: w.wife_name.trim(),
            wife_tribe: w.wife_tribe.trim(),
            marriage_date: w.marriage_date || null
          }));
        if (validWives.length > 0) {
          await supabase.from("marriages").insert(validWives);
        }
      }

      // تحديث الأبناء
      if (children !== undefined) {
        await supabase.from("children").delete().eq("parent_id", user.id);
        const validChildren = children
          .filter(c => c.name && c.name.trim().length > 0)
          .map((c, idx) => ({
            parent_id: user.id,
            child_order: idx + 1,
            name: c.name.trim(),
            gender: c.gender,
            dob: c.dob || "2000-01-01",
            is_married: c.is_married || false,
            children_count: c.children_count || 0
          }));
        if (validChildren.length > 0) {
          await supabase.from("children").insert(validChildren);
        }
      }

      const newProfile: UserProfile = { ...user, ...updatedRow };
      setUser(newProfile);
      if (typeof window !== "undefined") {
        localStorage.setItem("almulali_active_user", JSON.stringify(newProfile));
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || "حدث خطأ غير متوقع أثناء تحديث البيانات." };
    }
  };

  // جلب تفاصيل الزوجات والأبناء من Supabase
  const loadFamilyDetails = async (profileId: string): Promise<{ wives: WifeEntry[]; children: ChildEntry[] }> => {
    try {
      const [wivesRes, childrenRes] = await Promise.all([
        supabase.from("marriages").select("*").eq("user_id", profileId).order("wife_number"),
        supabase.from("children").select("*").eq("parent_id", profileId).order("child_order")
      ]);

      const wives: WifeEntry[] = (wivesRes.data || []).map((w: any) => ({
        id: w.id,
        wife_number: w.wife_number,
        wife_name: w.wife_name,
        wife_tribe: w.wife_tribe,
        marriage_date: w.marriage_date || ""
      }));

      const children: ChildEntry[] = (childrenRes.data || []).map((c: any) => ({
        id: c.id,
        child_order: c.child_order,
        name: c.name,
        gender: c.gender,
        dob: c.dob,
        is_married: c.is_married,
        children_count: c.children_count
      }));

      return { wives, children };
    } catch (err) {
      console.error("خطأ تحميل تفاصيل الأسرة:", err);
      return { wives: [], children: [] };
    }
  };

  // محاكاة سريعة عند الطلب فقط
  const testSwitchRole = (newRole: UserRole, targetGender: Gender = "male") => {
    if (newRole === "visitor") {
      setUser(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem("almulali_active_user");
      }
      return;
    }

    const previewProfile: UserProfile = {
      id: "preview-" + newRole,
      email: `${newRole}@almulali.iq`,
      full_name: newRole === "developer" 
        ? "م. مسلم عقيل عبد الحسن العنزي (مطور المنظومة)"
        : newRole === "sheikh"
        ? "الشيخ العام لعشيرة الملالي"
        : newRole === "trustee"
        ? "معتمد العشيرة للأنساب والتوثيق"
        : newRole === "supervisor"
        ? "مشرف التدقيق والاعتماد"
        : targetGender === "female"
        ? "ابنة كريمة من عشيرة الملالي"
        : "عضو كريم من عشيرة الملالي",
      gender: targetGender,
      dob: "1980-01-01",
      mother_name: targetGender === "female" ? "السيدة الكريمة فاطمة" : "محجوبة في السجل المصون",
      phone: "+9647801234567",
      governorate: "النجف الأشرف",
      district: "حي الغدير",
      role: newRole,
      is_approved: true,
      bio: "معاينة تجريبية لاختبار الصلاحيات والستر النسوي في منصة عشيرة الملالي."
    };

    setUser(previewProfile);
  };

  const role = user ? user.role : "visitor";
  const isApproved = user ? user.is_approved : false;
  const currentGender = user ? user.gender : "male";
  const isDeveloper = role === "developer";
  const isSupervisor = role === "supervisor" || role === "developer" || role === "sheikh" || role === "trustee";

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isApproved,
        gender: currentGender,
        isDeveloper,
        isSupervisor,
        isLoading,
        login,
        logout,
        submitRegistration,
        changePassword,
        updateProfileData,
        loadFamilyDetails,
        testSwitchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
