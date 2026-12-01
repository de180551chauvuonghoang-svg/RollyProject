"use client";

import React from "react";
import Link from "next/link";
import { Plus, Sliders } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { APP_ROUTES } from "@/constants/routes";

export function ClientScenariosPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <ClientHeader breadcrumb="Kịch bản Role-play AI" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-sans text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Quản Lý Kịch Bản AI &amp; Voice Persona (16)
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300">
            Cấu hình tính cách khách hàng ảo (khách sành rượu, khách vội vàng, khách VIP khó tính) và thiết lập độ khó luyện tập.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <Link
            href={APP_ROUTES.CLIENT_SCENARIOS_DASHBOARD}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-900 hover:border-amber-500/50 text-[13px] font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2 transition"
          >
            <span>Scenario Dashboard</span>
          </Link>

          <Link
            href={APP_ROUTES.CLIENT_SCENARIOS_EDIT}
            className="min-h-[44px] px-4 py-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 font-bold rounded-xl text-[13px] flex items-center gap-2 shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Tạo kịch bản mới</span>
          </Link>
        </div>
      </div>

      {/* Scenarios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md transition">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                Độ khó: VVIP Khắt khe
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">8 - 10 phút</span>
            </div>
            <h3 className="font-sans font-bold text-[16px] text-slate-900 dark:text-white mb-1">
              Bàn VIP Dị ứng nấm &amp; Đổi món đột xuất
            </h3>
            <p className="text-[12px] text-amber-600 dark:text-amber-400 font-semibold mb-3">
              Nhân vật: Mr. Arthur Vance (Doanh nhân Anh Quốc)
            </p>
            <p className="text-[13px] text-slate-600 dark:text-slate-300 line-clamp-3 mb-4">
              Khách dùng tiệc Set Menu Tasting phát hiện món sốt Truffle dù đã lưu ý dị ứng. Yêu cầu đổi món ngay lập tức.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-[12px] text-slate-500 dark:text-slate-400">24 lượt thực hành</span>
            <Link
              href={APP_ROUTES.CLIENT_SCENARIOS_EDIT}
              className="text-[12px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Chỉnh cấu hình</span>
            </Link>
          </div>
        </div>

        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md transition">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                Độ khó: Chuyên viên Nếm rượu
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">10 - 12 phút</span>
            </div>
            <h3 className="font-sans font-bold text-[16px] text-slate-900 dark:text-white mb-1">
              Khiếu nại Vang bị chua &amp; Nhiệt độ sai
            </h3>
            <p className="text-[12px] text-amber-600 dark:text-amber-400 font-semibold mb-3">
              Nhân vật: Jean-Paul (Chuyên gia nếm rượu Pháp)
            </p>
            <p className="text-[13px] text-slate-600 dark:text-slate-300 line-clamp-3 mb-4">
              Khách nhận xét chai Burgundy 2015 bị oxy hóa và chua gắt. Yêu cầu kiểm tra quy trình phục vụ rượu vang chuẩn.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-[12px] text-slate-500 dark:text-slate-400">18 lượt thực hành</span>
            <Link
              href={APP_ROUTES.CLIENT_SCENARIOS_EDIT}
              className="text-[12px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Chỉnh cấu hình</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientScenariosPage;
