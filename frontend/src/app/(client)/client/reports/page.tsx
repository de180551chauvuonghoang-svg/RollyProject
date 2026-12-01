"use client";

import React from "react";
import { BarChart3, TrendingUp, Download, Calendar, Award } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";

export function ClientReportsPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <ClientHeader breadcrumb="Báo cáo & Phân tích" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-sans text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Báo Cáo Phân Tích Hiệu Suất Đào Tạo
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300">
            Đo lường thời gian phản xạ giao tiếp, chỉ số tuân thủ SOP và sự tiến bộ của đội ngũ theo từng ca làm việc.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert("Xuất dữ liệu báo cáo PDF/Excel")}
          className="min-h-[44px] px-4 py-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 font-bold rounded-xl text-[13px] flex items-center gap-2 shadow-xs transition self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4 text-white" />
          <span>Tải báo cáo tháng này</span>
        </button>
      </div>

      {/* Analytics Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-amber-300 dark:hover:border-amber-700 transition">
          <span className="text-[10.5px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            THỜI GIAN PHẢN XẠ TRUNG BÌNH
          </span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white mt-1">2.4 giây</div>
          <p className="text-[12px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            Đạt chuẩn phản xạ chuẩn (&lt; 3.0 giây)
          </p>
        </div>

        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-amber-300 dark:hover:border-amber-700 transition">
          <span className="text-[10.5px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            TỶ LỆ UPSELL THÀNH CÔNG
          </span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white mt-1">+26.4%</div>
          <p className="text-[12px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            Nhờ kỹ năng kết hợp rượu vang &amp; tráng miệng
          </p>
        </div>

        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-amber-300 dark:hover:border-amber-700 transition">
          <span className="text-[10.5px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            CHỈ SỐ HÀI LÒNG KHÁCH HÀNG
          </span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white mt-1">4.92 / 5.0</div>
          <p className="text-[12px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            Dựa trên khảo sát thực tế tại bàn ăn
          </p>
        </div>
      </div>
    </div>
  );
}

export default ClientReportsPage;
