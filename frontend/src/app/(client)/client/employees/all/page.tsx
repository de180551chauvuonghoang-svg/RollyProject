"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, ChevronRight, Download } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { APP_ROUTES } from "@/constants/routes";

const allEmployees = [
  { id: "1", code: "EMP-2024-089", name: "Lê Bảo Trâm", role: "Sommelier Apprentice", branch: "The Landmark Q.1", progress: "16/20", score: 85.0, status: "Đang hoạt động" },
  { id: "2", code: "EMP-2024-012", name: "Nguyễn Hoàng Long", role: "Head Sommelier", branch: "The Landmark Q.1", progress: "18/20", score: 91.2, status: "Đang hoạt động" },
  { id: "3", code: "EMP-2024-015", name: "Trần Mai Anh", role: "Captain (Trưởng ca)", branch: "The Landmark Q.1", progress: "17/20", score: 88.5, status: "Đang hoạt động" },
  { id: "4", code: "EMP-2024-023", name: "Lê Quốc Bảo", role: "Bartender Specialist", branch: "Bistro Trung tâm", progress: "14/20", score: 79.0, status: "Đang đào tạo" },
  { id: "5", code: "EMP-2024-031", name: "Phạm Thùy Linh", role: "Hostess Trưởng", branch: "The Landmark Q.1", progress: "19/20", score: 93.0, status: "Đang hoạt động" },
  { id: "6", code: "EMP-2024-044", name: "Võ Minh Đức", role: "Food Runner", branch: "Grand Heritage Lounge", progress: "9/20", score: 74.5, status: "Đang đào tạo" },
];

export default function ClientAllEmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");

  const filtered = allEmployees.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBranch = branchFilter === "all" || e.branch === branchFilter;
    return matchesSearch && matchesBranch;
  });

  return (
    <div className="space-y-6">
      <ClientHeader breadcrumb="Toàn bộ nhân sự cơ sở" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <Link
            href={APP_ROUTES.CLIENT_EMPLOYEES}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại Phê duyệt nhân sự</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Danh bạ Toàn bộ Nhân sự (24 Chuyên viên)
          </h1>
        </div>

        <button
          type="button"
          onClick={() => alert("Đang xuất báo cáo danh sách 24 nhân sự (.CSV)...")}
          className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-900 text-[13px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 hover:border-amber-500/50 cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>Xuất báo cáo</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 justify-between shadow-2xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo tên, mã thẻ NV hoặc chức danh..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <select
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13px] font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
        >
          <option value="all">Tất cả chi nhánh</option>
          <option value="The Landmark Q.1">The Landmark Q.1</option>
          <option value="Bistro Trung tâm">Bistro Trung tâm</option>
          <option value="Grand Heritage Lounge">Grand Heritage Lounge</option>
        </select>
      </div>

      {/* Full Roster Table */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[10.5px] font-bold tracking-wider uppercase text-slate-400">
                <th className="py-3 px-4">Mã NV &amp; Họ tên</th>
                <th className="py-3 px-4">Chức danh</th>
                <th className="py-3 px-4">Chi nhánh</th>
                <th className="py-3 px-4 text-center">SOP</th>
                <th className="py-3 px-4 text-center">Điểm TB</th>
                <th className="py-3 px-4 text-right">Hồ sơ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{emp.name}</div>
                    <div className="text-[11.5px] text-slate-400">{emp.code}</div>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300">{emp.role}</td>
                  <td className="py-3.5 px-4 text-amber-700 dark:text-amber-400 font-semibold text-[12.5px]">{emp.branch}</td>
                  <td className="py-3.5 px-4 text-center font-semibold text-slate-700 dark:text-slate-200">{emp.progress}</td>
                  <td className="py-3.5 px-4 text-center font-bold text-slate-900 dark:text-white">{emp.score}/100</td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      href={APP_ROUTES.CLIENT_EMPLOYEES_DETAIL}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-400 inline-flex items-center gap-1 transition"
                    >
                      <span>Xem &amp; Nhận xét</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
