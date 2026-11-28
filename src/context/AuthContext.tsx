"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, UserRole, Gender, WifeEntry, ChildEntry } from "@/lib/types";
import { createClient } from "@/utils/supabase/client";

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  isApproved: boolean;
  gender: Gender;
  isDeveloper: boolean;
  isSupervisor: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  submitRegistration: (data: {
    fullName: string;
    email: string;
    gender: Gender;
    dob: string;
    motherName: string;
    phone: string;
    governorate: string;
    district: string;
    wives: WifeEntry[];
    children: ChildEntry[];
  }) => Promise<{ success: boolean; message: string }>;
  testSwitchRole: (newRole: UserRole, gender?: Gender) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// حساب المطور الافتراضي للمهندس مسلم عقيل
const DEFAULT_DEV_PROFILE: UserProfile = {
  id: "dev-muslim-1972",
  email: "muslimakkeel@gmail.com",
  full_name: "م. مسلم عقيل عبد الحسن العنزي",
  gender: "male",
  dob: "1972-07-01",
  mother_name: "محفوظة في السجل المصون",
  phone: "+9647800000000",
  governorate: "النجف الأشرف",
  district: "حي الغدير",
  role: "developer",
  is_approved: true,
  avatar_url: "/avatars/eng_muslim.jpg",
  bio: "مطور المنظومة ومهندس النظم المعماري — باحث مستقل ومؤلف إطار عمل B.R.I.C.K ومحرك الإنفاذ الحتمي."
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("almulali_active_user");
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return DEFAULT_DEV_PROFILE; // المهندس مسلم مسجل افتراضياً بصلاحيات المطور
  });

  const supabase = createClient();

  useEffect(() => {
    if (user && typeof window !== "undefined") {
      localStorage.setItem("almulali_active_user", JSON.stringify(user));
    }
  }, [user]);

  const login = async (email: string, pass: string) => {
    // التحقق التجريبي بدون تحقق ايميل كما طلب المهندس مسلم
    if (email.toLowerCase().includes("muslim") || email === "muslimakkeel@gmail.com") {
      setUser(DEFAULT_DEV_PROFILE);
      return { success: true };
    }

    // فحص المستخدمين المسجلين في الذاكرة المحلية أو سوبابيس
    try {
      const storedUsers = localStorage.getItem("almulali_registered_users");
      if (storedUsers) {
        const list: UserProfile[] = JSON.parse(storedUsers);
        const found = list.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (found) {
          if (!found.is_approved) {
            return { success: false, error: "حسابك لا يزال قيد مراجعة المشرفين وسيتم إشعارك فور تفعيله." };
          }
          setUser(found);
          return { success: true };
        }
      }
    } catch {
      // fallback
    }

    // مستخدم افتراضي للتجربة
    const demoUser: UserProfile = {
      id: "demo-user-" + Date.now(),
      email,
      full_name: "عضو تجريبي من عشيرة الملالي",
      gender: "male",
      dob: "1990-01-01",
      mother_name: "أم العضو",
      phone: "+9647800000000",
      governorate: "النجف الأشرف",
      district: "حي الغدير",
      role: "member",
      is_approved: true,
      bio: "أحد أبناء عشيرة الملالي الكرام."
    };
    setUser(demoUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("almulali_active_user");
    }
  };

  const submitRegistration = async (data: {
    fullName: string;
    email: string;
    gender: Gender;
    dob: string;
    motherName: string;
    phone: string;
    governorate: string;
    district: string;
    wives: WifeEntry[];
    children: ChildEntry[];
  }) => {
    const newProfile: UserProfile = {
      id: "pending-" + Date.now(),
      email: data.email,
      full_name: data.fullName,
      gender: data.gender,
      dob: data.dob,
      mother_name: data.motherName,
      phone: data.phone,
      governorate: data.governorate,
      district: data.district,
      role: "member",
      is_approved: false, // انتظار الموافقة
      bio: "طلب تسجيل جديد لعشيرة الملالي العنزية"
    };

    // حفظ في قاعدة البيانات المحلية والسحابية
    if (typeof window !== "undefined") {
      const storedPending = localStorage.getItem("almulali_pending_requests");
      const list = storedPending ? JSON.parse(storedPending) : [];
      list.push({ profile: newProfile, wives: data.wives, children: data.children, submittedAt: new Date().toISOString() });
      localStorage.setItem("almulali_pending_requests", JSON.stringify(list));
    }

    try {
      await supabase.from("profiles").insert({
        email: data.email,
        full_name: data.fullName,
        gender: data.gender,
        dob: data.dob,
        mother_name: data.motherName,
        phone: data.phone,
        governorate: data.governorate,
        district: data.district,
        role: "member",
        is_approved: false
      });
    } catch {
      // Offline fallback
    }

    return {
      success: true,
      message: "تم حفظ وإرسال طلب تسجيلك بنجاح! طلبك الآن بانتظار موافقة مشرفي العشيرة ليتم تفعيل حسابك."
    };
  };

  const testSwitchRole = (newRole: UserRole, gender: Gender = "male") => {
    if (newRole === "visitor") {
      setUser(null);
      return;
    }
    const updated: UserProfile = {
      id: "role-test-" + newRole,
      email: `${newRole}@almulali.iq`,
      full_name: newRole === "developer" 
        ? "م. مسلم عقيل عبد الحسن العنزي (مطور المنظومة)"
        : newRole === "sheikh"
        ? "الشيخ العام لعشيرة الملالي"
        : newRole === "trustee"
        ? "معتمد العشيرة للأنساب"
        : newRole === "supervisor"
        ? "مشرف التدقيق والاعتماد"
        : gender === "female"
        ? "ابنة كريمة من عشيرة الملالي"
        : "عضو كريم من عشيرة الملالي",
      gender: gender,
      dob: "1980-01-01",
      mother_name: gender === "female" ? "السيدة الكريمة فاطمة" : "محجوبة في السجل المصون",
      phone: "+9647801234567",
      governorate: "النجف الأشرف",
      district: "حي الغدير",
      role: newRole,
      is_approved: true,
      bio: "سيرة ذاتية موثقة في المنصة الرسمية."
    };
    setUser(updated);
  };

  const role = user ? user.role : "visitor";
  const isApproved = user ? user.is_approved : false;
  const gender = user ? user.gender : "male";
  const isDeveloper = role === "developer";
  const isSupervisor = role === "supervisor" || role === "developer" || role === "sheikh" || role === "trustee";

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isApproved,
        gender,
        isDeveloper,
        isSupervisor,
        login,
        logout,
        submitRegistration,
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
