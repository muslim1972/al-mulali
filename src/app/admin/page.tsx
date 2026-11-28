"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  ShieldCheck, 
  UserCheck, 
  Check, 
  X, 
  Clock, 
  MapPin, 
  Phone, 
  Heart, 
  Users, 
  AlertTriangle,
  Crown,
  Search,
  Filter
} from "lucide-react";
import { UserProfile, WifeEntry, ChildEntry, UserRole } from "@/lib/types";

interface PendingRequest {
  profile: UserProfile;
  wives: WifeEntry[];
  children: ChildEntry[];
  submittedAt: string;
}

export default function AdminApprovalPage() {
  const { user, role, isSupervisor, isDeveloper } = useAuth();

  const [pendingRequests, setPendingRequests] = useState<PendingRequest[]>([
    {
      profile: {
        id: "req-1",
        email: "ahmed.almulali@gmail.com",
        full_name: "أحمد عقيل عبد الحسن العنزي",
        gender: "male",
        dob: "1975-04-12",
        mother_name: "فاطمة حسن العنزي",
        phone: "+9647801122334",
        governorate: "النجف الأشرف",
        district: "حي الغدير",
        role: "member",
        is_approved: false,
        bio: "من أبناء العشيرة المستقرين في النجف الأشرف."
      },
      wives: [
        { wife_number: 1, wife_name: "سناء جبار", wife_tribe: "الجبورية", marriage_date: "2000-05-10" }
      ],
      children: [
        { child_order: 1, name: "حسين أحمد عقيل", gender: "male", dob: "2002-01-15", is_married: false, children_count: 0 },
        { child_order: 2, name: "زينب أحمد عقيل", gender: "female", dob: "2005-08-20", is_married: false, children_count: 0 }
      ],
      submittedAt: "اليوم 09:30 ص"
    }
  ]);

  const [approvedUsers, setApprovedUsers] = useState<UserProfile[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<PendingRequest | null>(null);
  const [roleToAssign, setRoleToAssign] = useState<UserRole>("member");
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("almulali_pending_requests");
        if (stored) {
          const list = JSON.parse(stored);
          if (list.length > 0) {
            setPendingRequests(list);
          }
        }
      } catch {
        // fallback
      }
    }
  }, []);

  if (!isSupervisor) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-600 dark:text-rose-400 mx-auto flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold font-amiri text-stone-900 dark:text-stone-100">
          منطقة محصورة بإشراف العشيرة
        </h2>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          هذه اللوحة مخصصة للمطور (م. مسلم عقيل)، وشيخ العشيرة، ومعتمد الأنساب، والمشرفين لمراجعة واعتماد طلبات الانتساب.
        </p>
      </div>
    );
  }

  const handleApprove = (req: PendingRequest) => {
    const updatedProfile: UserProfile = {
      ...req.profile,
      role: roleToAssign,
      is_approved: true
    };

    setApprovedUsers([...approvedUsers, updatedProfile]);
    
    const remaining = pendingRequests.filter(r => r.profile.id !== req.profile.id);
    setPendingRequests(remaining);
    
    if (typeof window !== "undefined") {
      localStorage.setItem("almulali_pending_requests", JSON.stringify(remaining));
      
      const storedUsers = localStorage.getItem("almulali_registered_users");
      const list = storedUsers ? JSON.parse(storedUsers) : [];
      list.push(updatedProfile);
      localStorage.setItem("almulali_registered_users", JSON.stringify(list));
    }

    setNotification(`تمت الموافقة بنجاح وتفعيل حساب ${req.profile.full_name} برتبة [${roleToAssign}].`);
    setSelectedRequest(null);
  };

  const handleReject = (req: PendingRequest) => {
    const remaining = pendingRequests.filter(r => r.profile.id !== req.profile.id);
    setPendingRequests(remaining);
    if (typeof window !== "undefined") {
      localStorage.setItem("almulali_pending_requests", JSON.stringify(remaining));
    }
    setNotification(`تم رفض طلب الانتساب لـ ${req.profile.full_name}.`);
    setSelectedRequest(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* الترويسة */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-6 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-400 text-xs font-bold mb-2">
            <ShieldCheck className="w-4 h-4" /> مجلس الإشراف والحوكمة
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-amiri text-stone-900 dark:text-stone-100">
            لوحة تدقيق واعتماد طلبات الانتساب العشائري
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
            صلاحيات التدقيق والمطابقة وتحديد الرتب (مطور، شيخ العشيرة، معتمد العشيرة، مشرف، عضو).
          </p>
        </div>

        <div className="p-3 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 text-xs flex items-center gap-2 text-amber-800 dark:text-amber-300 shadow-sm">
          <Crown className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>المسؤول الحالي: <strong>{user?.full_name}</strong> ({role})</span>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/50 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-between">
          <span>{notification}</span>
          <button onClick={() => setNotification(null)} className="text-stone-400 hover:text-stone-800 dark:hover:text-white">✕</button>
        </div>
      )}

      {/* قائمة الطلبات المعلقة */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-stone-600 dark:text-stone-400 font-bold">
          <span>الطلبات الواردة بانتظار الاعتماد ({pendingRequests.length} طلب):</span>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 text-xs space-y-2">
            <Check className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
            <p className="text-stone-900 dark:text-stone-200 font-bold">لا توجد طلبات معلقة حالياً.</p>
            <p>كافة طلبات الانتساب تمت مراجعتها ومطابقتها مع السجل العشائري.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingRequests.map((req) => (
              <div
                key={req.profile.id}
                className="p-5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/40 space-y-4 transition-all shadow-sm dark:shadow-xl"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="font-bold text-stone-900 dark:text-stone-100 text-sm">{req.profile.full_name}</span>
                    <div className="text-[11px] text-stone-600 dark:text-stone-400 flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      <span>{req.profile.governorate} — {req.profile.district}</span>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-400 font-mono border border-amber-500/20">
                    {req.submittedAt}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] bg-stone-50 dark:bg-stone-950 p-3 rounded-2xl border border-stone-200 dark:border-stone-800">
                  <div>
                    <span className="text-stone-500 block">الجنس والمواليد:</span>
                    <span className="text-stone-800 dark:text-stone-200">{req.profile.gender === "female" ? "أنثى" : "ذكر"} ({req.profile.dob})</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">الهاتف:</span>
                    <span className="text-stone-800 dark:text-stone-200 font-mono">{req.profile.phone}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">الزوجات والأبناء:</span>
                    <span className="text-amber-700 dark:text-amber-400 font-bold">
                      {req.wives.length} زوجات • {req.children.length} أبناء
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">اسم الأم (المصون):</span>
                    <span className="text-rose-700 dark:text-rose-300 font-medium">{req.profile.mother_name}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedRequest(req)}
                    className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition shadow-sm"
                  >
                    تدقيق الطلب واعتماده
                  </button>
                  <button
                    onClick={() => handleReject(req)}
                    className="py-2 px-3 rounded-xl bg-stone-100 hover:bg-rose-50 dark:bg-stone-800 dark:hover:bg-rose-950/50 text-stone-600 dark:text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 text-xs transition"
                  >
                    رفض
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* نافذة التدقيق الكامل */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-amber-500/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-xs">
            <button
              onClick={() => setSelectedRequest(null)}
              className="absolute top-4 left-4 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-100 rounded-full bg-stone-100 dark:bg-stone-800"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-amber-700 dark:text-amber-400 font-bold">تدقيق بيانات طلب الانتساب الشجري</span>
              <h2 className="text-xl font-bold font-amiri text-stone-900 dark:text-stone-100">{selectedRequest.profile.full_name}</h2>
              <p className="text-stone-600 dark:text-stone-400">البريد الإلكتروني: {selectedRequest.profile.email}</p>
            </div>

            {selectedRequest.wives.length > 0 && (
              <div className="space-y-2 bg-stone-50 dark:bg-stone-950 p-4 rounded-2xl border border-stone-200 dark:border-stone-800">
                <strong className="text-amber-800 dark:text-amber-300 block">سجل الزوجات ({selectedRequest.wives.length}):</strong>
                {selectedRequest.wives.map((w) => (
                  <div key={w.wife_number} className="text-stone-700 dark:text-stone-300 flex justify-between border-b border-stone-200 dark:border-stone-900 pb-1">
                    <span>الزوجة #{w.wife_number}: {w.wife_name} (عشيرة {w.wife_tribe})</span>
                    <span className="text-stone-500 font-mono">تاريخ الاقتران: {w.marriage_date || "غير محدد"}</span>
                  </div>
                ))}
              </div>
            )}

            {selectedRequest.children.length > 0 && (
              <div className="space-y-2 bg-stone-50 dark:bg-stone-950 p-4 rounded-2xl border border-stone-200 dark:border-stone-800">
                <strong className="text-amber-800 dark:text-amber-300 block">جدول الأبناء ({selectedRequest.children.length}):</strong>
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {selectedRequest.children.map((c) => (
                    <div key={c.child_order} className="text-stone-700 dark:text-stone-300 flex justify-between border-b border-stone-200 dark:border-stone-900 pb-1">
                      <span>#{c.child_order} — {c.name} ({c.gender === "male" ? "ذكر" : "أنثى"})</span>
                      <span className="text-stone-500 dark:text-stone-400">
                        مواليد: {c.dob} {c.is_married ? `• متزوج (أبناؤه: ${c.children_count})` : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* تحديد الرتبة */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-600/30 space-y-2">
              <label className="font-bold text-amber-900 dark:text-amber-300 block">
                تحديد رتبة العضو في المنظومة العشائرية (Role Assignment):
              </label>
              <select
                value={roleToAssign}
                onChange={(e) => setRoleToAssign(e.target.value as UserRole)}
                className="w-full bg-white dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-stone-900 dark:text-stone-100 font-semibold focus:outline-none focus:border-amber-500"
              >
                <option value="member">عضو العشيرة (Member)</option>
                <option value="supervisor">مشرف المنصة (Supervisor)</option>
                <option value="trustee">معتمد العشيرة للأنساب (Trustee)</option>
                <option value="sheikh">شيخ العشيرة (Sheikh)</option>
                {isDeveloper && <option value="developer">مطور المنظومة (Developer - كامل الصلاحيات)</option>}
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => handleApprove(selectedRequest)}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-stone-950 font-bold text-xs transition shadow-md"
              >
                اعتماد وتفعيل الحساب فوراً ✓
              </button>
              <button
                onClick={() => setSelectedRequest(null)}
                className="py-3 px-5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
