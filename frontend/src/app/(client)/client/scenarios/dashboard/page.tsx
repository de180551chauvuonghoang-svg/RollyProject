"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Eye, Pencil, Trash2, Download, Clock } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";

interface ScenarioRow {
  id: string;
  code: string;
  category: string;
  name: string;
  description: string;
  duration: string;
  guestName: string;
  difficulty: string;
}

const initialScenarios: ScenarioRow[] = [
  {
    id: "1",
    code: "SCN-VIP-01",
    category: "Fine Dining VIP",
    name: "Bàn VIP Dị ứng nấm và Đổi món",
    description: "Khách VIP phàn nàn món nấm Truffle do có dị ứng. Học viên cần xử lý đổi món khéo léo và phối hợp Bếp trưởng.",
    duration: "8 phút",
    guestName: "Ông Arthur Pendleton",
    difficulty: "Khó",
  },
  {
    id: "2",
    code: "SCN-WINE-04",
    category: "Sommelier Service",
    name: "Xử lý Khiếu nại Vang bị chua & Nhiệt độ sai",
    description: "Khách nhận xét chai Burgundy 2015 bị oxy hóa và phục vụ quá ấm so với tiêu chuẩn 16°C.",
    duration: "10 phút",
    guestName: "Ông Jean-Paul",
    difficulty: "Trung bình",
  },
  {
    id: "3",
    code: "SCN-UPSELL-02",
    category: "Upsell & Pairing",
    name: "Nghệ thuật Upsell Tráng miệng & Rượu Digestif",
    description: "Gợi ý khách kết hợp bánh Soufflé Chocolate với vang ngọt Sauternes hoặc Cognac cổ điển.",
    duration: "6 phút",
    guestName: "Bà Hélène",
    difficulty: "Cơ bản",
  },
];

export default function ClientScenariosDashboardPage() {
  const [scenarios, setScenarios] = useState<ScenarioRow[]>(initialScenarios);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = scenarios.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === "all" || s.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleDelete = (id: string) => {
    setScenarios((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <ClientHeader breadcrumb="Scenario Dashboard" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Scenario Dashboard
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300">
            Danh sách các kịch bản thực hành tình huống thực chiến do cơ sở cấu hình.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => alert("Đang xuất báo cáo kịch bản (.CSV)...")}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-900 text-[13px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 hover:border-amber-500/50 cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Xuất Báo cáo</span>
          </button>

          <Link
            href={APP_ROUTES.CLIENT_SCENARIOS}
            className="min-h-[42px] px-4 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Tạo kịch bản mới</span>
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            TỔNG SỐ KỊCH BẢN ĐANG ÁP DỤNG
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {scenarios.length} <span className="text-sm font-semibold text-slate-500">kịch bản chuẩn SOP</span>
          </div>
        </SpotlightCard>

        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            LƯỢT THỰC HÀNH TUẦN NÀY
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
            142 <span className="text-sm font-semibold text-slate-500">phiên luyện tập</span>
          </div>
        </SpotlightCard>
      </div>

      {/* Search & Filter */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 justify-between shadow-2xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm kịch bản theo tên hoặc mã..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13px] font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
        >
          <option value="all">Tất cả danh mục</option>
          <option value="Fine Dining VIP">Fine Dining VIP</option>
          <option value="Sommelier Service">Sommelier Service</option>
          <option value="Upsell & Pairing">Upsell &amp; Pairing</option>
        </select>
      </div>

      {/* Scenarios Table */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[10.5px] font-bold tracking-wider uppercase text-slate-400">
                <th className="py-3 px-4">Tên kịch bản</th>
                <th className="py-3 px-4">Mô tả &amp; Khách hàng</th>
                <th className="py-3 px-4 text-center">Độ khó</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="py-4 px-4 align-top max-w-xs">
                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400 mb-0.5">
                      {row.category} • {row.code}
                    </div>
                    <div className="font-bold text-slate-900 dark:text-white">{row.name}</div>
                  </td>
                  <td className="py-4 px-4 align-top max-w-md">
                    <p className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed mb-1.5">
                      {row.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-[11.5px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Thời lượng: {row.duration}
                      </span>
                      <span>•</span>
                      <span>Khách VIP: {row.guestName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center align-top">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                      {row.difficulty}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right align-top">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={APP_ROUTES.CLIENT_SCENARIOS_VIEW}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-500/50 hover:text-amber-700 transition"
                        title="Xem chi tiết"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        href={APP_ROUTES.CLIENT_SCENARIOS_EDIT}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-500/50 hover:text-amber-700 transition"
                        title="Chỉnh sửa"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(row.id)}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-red-600 hover:border-red-300 transition cursor-pointer"
                        title="Xóa kịch bản"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
