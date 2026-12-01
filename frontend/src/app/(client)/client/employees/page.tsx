"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, UserPlus, Check, X, ChevronRight, Users } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";

interface StaffMember {
  id: string;
  code: string;
  name: string;
  role: string;
  department: string;
  level: string;
  email: string;
  completedLessons: number;
  totalLessons: number;
  avgScore: number;
  requestedAt?: string;
  status: "active" | "pending" | "disabled";
}

const initialStaff: StaffMember[] = [
  { id: "p1", code: "LMD-2024-089", name: "Lê Bảo Trâm", role: "Sommelier Apprentice", department: "The Landmark Q.1", level: "Palace Standard Level 2", email: "tram.le@landmarkdining.vn", completedLessons: 16, totalLessons: 20, avgScore: 85.0, requestedAt: "2 giờ trước", status: "pending" },
  { id: "p2", code: "LMD-2024-090", name: "Nguyễn Minh Quân", role: "Waitstaff", department: "The Landmark Q.1", level: "Junior Staff", email: "quan.nguyen@landmarkdining.vn", completedLessons: 4, totalLessons: 20, avgScore: 78.0, requestedAt: "5 giờ trước", status: "pending" },
  { id: "1", code: "LMD-2024-012", name: "Nguyễn Hoàng Long", role: "Head Sommelier", department: "The Landmark Q.1", level: "Sommelier Level 2", email: "hoanglong.sommelier@thelandmark.com", completedLessons: 14, totalLessons: 18, avgScore: 84.2, status: "active" },
  { id: "2", code: "LMD-2024-015", name: "Trần Mai Anh", role: "Captain (Trưởng ca)", department: "The Landmark Q.1", level: "Senior Service", email: "maianh.captain@thelandmark.com", completedLessons: 15, totalLessons: 18, avgScore: 82.0, status: "active" },
  { id: "3", code: "LMD-2024-023", name: "Lê Quốc Bảo", role: "Bartender Specialist", department: "Bistro Trung tâm", level: "Mixology Lead", email: "quocbao.bar@thelandmark.com", completedLessons: 11, totalLessons: 18, avgScore: 76.5, status: "active" },
  { id: "4", code: "LMD-2024-031", name: "Phạm Thùy Linh", role: "Hostess Trưởng", department: "The Landmark Q.1", level: "Front of House", email: "thuylinh.host@thelandmark.com", completedLessons: 12, totalLessons: 18, avgScore: 88.0, status: "active" },
  { id: "5", code: "LMD-2023-008", name: "Võ Minh Đức", role: "Food Runner / Phụ bàn", department: "Grand Heritage Lounge", level: "Junior Staff", email: "minhduc.runner@thelandmark.com", completedLessons: 6, totalLessons: 18, avgScore: 71.0, status: "disabled" },
];

export function ClientEmployeesPage() {
  const [staffList, setStaffList] = useState<StaffMember[]>(initialStaff);
  const [activeTab, setActiveTab] = useState<"pending" | "active" | "disabled">("pending");
  const [searchTerm, setSearchTerm] = useState("");

  const pendingCount = staffList.filter((s) => s.status === "pending").length;
  const activeCount = staffList.filter((s) => s.status === "active").length;
  const disabledCount = staffList.filter((s) => s.status === "disabled").length;

  const handleDecision = (id: string, decision: "active" | "disabled") => {
    setStaffList((prev) => prev.map((s) => (s.id === id ? { ...s, status: decision } : s)));
  };

  const filtered = staffList.filter(
    (s) =>
      s.status === activeTab &&
      (s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.code.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-5 sm:space-y-6">
      <ClientHeader breadcrumb="Phê duyệt & Quản lý nhân sự" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-sans text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Quản trị Nhân sự &amp; Phê duyệt Hồ sơ
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300">
            Xét duyệt nhân viên mới gia nhập chi nhánh, theo dõi tiến độ học tập và đánh giá năng lực 1-1.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <Link
            href={APP_ROUTES.CLIENT_EMPLOYEES_ALL}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-900 hover:border-amber-500/50 text-[13px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 transition"
          >
            <Users className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Xem tất cả nhân sự</span>
          </Link>

          <button
            type="button"
            onClick={() => alert("Đã mở biểu mẫu mời nhân sự qua Email nội bộ.")}
            className="min-h-[42px] px-4 py-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 font-bold rounded-xl text-[13px] flex items-center gap-2 transition cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Mời nhân sự qua Email</span>
          </button>
        </div>
      </div>

      {/* KPI Row (SCR-CLI-03B) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            HỒ SƠ CHỜ PHÊ DUYỆT
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
            {pendingCount} <span className="text-sm font-semibold text-slate-500">yêu cầu mới</span>
          </div>
          <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">Cần phản hồi trong 24h</div>
        </SpotlightCard>

        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            ĐANG HOẠT ĐỘNG TRÊN SÀN
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            24 <span className="text-sm font-semibold text-slate-500">chuyên viên</span>
          </div>
          <div className="text-[12px] text-emerald-600 dark:text-emerald-400 mt-1">100% hồ sơ định danh chuẩn</div>
        </SpotlightCard>

        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            TỶ LỆ ĐẠT CHUẨN SOP
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            89% <span className="text-sm font-semibold text-slate-500">đạt chuẩn</span>
          </div>
          <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">Hoàn thành bài tập định kỳ</div>
        </SpotlightCard>
      </div>

      {/* Tabs + Search Bar */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 self-start">
          <button
            type="button"
            onClick={() => setActiveTab("pending")}
            className={`px-3.5 py-2 rounded-lg text-[12.5px] font-bold transition cursor-pointer ${
              activeTab === "pending"
                ? "bg-[#f6f7f9] dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-2xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            Đang chờ duyệt ({pendingCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("active")}
            className={`px-3.5 py-2 rounded-lg text-[12.5px] font-bold transition cursor-pointer ${
              activeTab === "active"
                ? "bg-[#f6f7f9] dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            Đang hoạt động ({activeCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("disabled")}
            className={`px-3.5 py-2 rounded-lg text-[12.5px] font-bold transition cursor-pointer ${
              activeTab === "disabled"
                ? "bg-[#f6f7f9] dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            Vô hiệu hóa ({disabledCount})
          </button>
        </div>

        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo tên ứng viên, email nội bộ hoặc mã thẻ NV..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[13px] text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition"
          />
        </div>
      </div>

      {/* Staff List: Mobile Cards + Desktop Table */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        {/* Mobile Cards View */}
        <div className="md:hidden p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-slate-500 dark:text-slate-400 text-[13px]">
              Không có hồ sơ nào trong mục này.
            </div>
          ) : (
            filtered.map((staff) => (
              <div
                key={staff.id}
                className="p-4 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-[14px] text-slate-900 dark:text-white truncate">
                      {staff.name}
                    </div>
                    <div className="text-[11.5px] text-slate-400 truncate">
                      {staff.email} • {staff.code}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 text-[11px] font-semibold whitespace-nowrap shrink-0">
                    {staff.department}
                  </span>
                </div>

                <div className="text-[12.5px] font-medium text-slate-700 dark:text-slate-300">
                  {staff.role}
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-700/60 text-[12px]">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-500 dark:text-slate-400">Tiến độ SOP</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {staff.completedLessons}/{staff.totalLessons}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-600 h-full rounded-full"
                        style={{ width: `${(staff.completedLessons / staff.totalLessons) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[11px] text-slate-400">
                      {activeTab === "pending" ? "Yêu cầu" : "Điểm TB"}
                    </div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {activeTab === "pending" ? staff.requestedAt || "Hôm nay" : `${staff.avgScore}/100`}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  {activeTab === "pending" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleDecision(staff.id, "disabled")}
                        className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[12px] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Từ chối</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecision(staff.id, "active")}
                        className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[12px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Phê duyệt</span>
                      </button>
                    </>
                  ) : (
                    <Link
                      href={APP_ROUTES.CLIENT_EMPLOYEES_DETAIL}
                      className="w-full min-h-[38px] px-3 py-1.5 text-slate-700 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-amber-500/50 transition inline-flex items-center justify-center gap-1 text-[12px] font-semibold"
                    >
                      <span>Hồ sơ năng lực</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[10.5px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
                <th className="py-3 px-4">Nhân viên</th>
                <th className="py-3 px-4">Bộ phận &amp; Chức danh</th>
                <th className="py-3 px-4 text-center">Tiến độ SOP</th>
                <th className="py-3 px-4 text-center">{activeTab === "pending" ? "Thời gian yêu cầu" : "Điểm TB"}</th>
                <th className="py-3 px-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-500 dark:text-slate-400 text-[13px]">
                    Không có hồ sơ nào trong mục này.
                  </td>
                </tr>
              ) : (
                filtered.map((staff) => (
                  <tr key={staff.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                    <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white">
                      <div>{staff.name}</div>
                      <div className="text-[11.5px] text-slate-400 font-normal">
                        {staff.email} • Mã NV: {staff.code}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                      <div className="font-medium">{staff.role}</div>
                      <div className="text-[11.5px] text-amber-600 dark:text-amber-400 font-semibold">
                        {staff.department}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {staff.completedLessons}/{staff.totalLessons}
                      </span>
                      <div className="w-24 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mx-auto mt-1 overflow-hidden">
                        <div
                          className="bg-amber-600 h-full rounded-full"
                          style={{ width: `${(staff.completedLessons / staff.totalLessons) * 100}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {activeTab === "pending" ? (
                        <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">
                          {staff.requestedAt || "Hôm nay"}
                        </span>
                      ) : (
                        <>
                          <span className="font-bold text-slate-900 dark:text-white">{staff.avgScore}</span>
                          <span className="text-[11px] text-slate-400">/100</span>
                        </>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {activeTab === "pending" ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleDecision(staff.id, "active")}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer transition"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Phê duyệt</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDecision(staff.id, "disabled")}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-700 dark:text-slate-300 hover:text-red-600 text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer transition"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Từ chối</span>
                          </button>
                        </div>
                      ) : (
                        <Link
                          href={APP_ROUTES.CLIENT_EMPLOYEES_DETAIL}
                          className="px-3 py-1.5 text-slate-700 dark:text-slate-200 hover:text-amber-700 dark:hover:text-amber-400 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-amber-500/50 transition inline-flex items-center gap-1 text-[12px] font-semibold"
                        >
                          <span>Hồ sơ năng lực</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ClientEmployeesPage;
