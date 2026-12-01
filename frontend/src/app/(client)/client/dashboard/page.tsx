"use client";

import React from "react";
import Link from "next/link";
import { 
  Users, 
  FileText, 
  Bot, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  ArrowUpRight,
  Shield,
  Download,
  Filter,
  BarChart3
} from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { APP_ROUTES } from "@/constants/routes";

export function ClientDashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <ClientHeader breadcrumb="Tổng quan chi nhánh" />

      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-sans text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Bảng điều hành Chi nhánh
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed">
            Giám sát chất lượng đào tạo, tỷ lệ tuân thủ tiêu chuẩn SOP và tiến độ rèn luyện AI của toàn bộ đội ngũ nhân sự.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => alert("Xuất báo cáo định dạng PDF/Excel")}
            className="min-h-[42px] px-3.5 py-2 bg-[#f6f7f9] dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-[12.5px] font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2 shadow-2xs transition cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>Xuất báo cáo</span>
          </button>
          <Link
            href={APP_ROUTES.CLIENT_SOP}
            className="min-h-[42px] px-4 py-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 font-bold rounded-xl text-[12.5px] flex items-center gap-1.5 shadow-sm transition"
          >
            <span>+ Tải lên SOP mới</span>
          </Link>
        </div>
      </div>

      {/* 2. 4 Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[10.5px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              NHÂN SỰ ĐANG ĐÀO TẠO
            </span>
            <div className="text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-white mt-1">
              24 <span className="text-sm font-medium text-slate-400 dark:text-slate-500">thành viên</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>100% tài khoản kích hoạt</span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[10.5px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              TỶ LỆ TUÂN THỦ SOP
            </span>
            <div className="text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-white mt-1">
              94.6%
            </div>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>+3.8% so với tháng trước</span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
            <Shield className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[10.5px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              TỔNG GIỜ LUYỆN TẬP AI
            </span>
            <div className="text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-white mt-1">
              186.4 <span className="text-sm font-medium text-slate-400 dark:text-slate-500">giờ</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Trung bình 7.7h / nhân viên
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
            <Bot className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[10.5px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              KHO SOP HIỆN HÀNH
            </span>
            <div className="text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-white mt-1">
              18 <span className="text-sm font-medium text-slate-400 dark:text-slate-500">quy chuẩn</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              4 quy trình mới tháng này
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
            <FileText className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 3. Main Dashboard Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Left 2 Cols: Leaderboard */}
        <div className="lg:col-span-2 bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white">
                Bảng Xếp Hạng Năng Lực Học Viên
              </h3>
              <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
                Top nhân sự hoàn thành xuất sắc các bài kiểm tra thực cảnh AI tuần này.
              </p>
            </div>
            <Link
              href={APP_ROUTES.CLIENT_EMPLOYEES}
              className="text-[12.5px] font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>Xem tất cả 24 nhân sự</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10.5px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
                  <th className="py-2.5 px-3">Học viên</th>
                  <th className="py-2.5 px-3">Vị trí</th>
                  <th className="py-2.5 px-3 text-center">Tiến độ</th>
                  <th className="py-2.5 px-3 text-center">Điểm TB</th>
                  <th className="py-2.5 px-3 text-right">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="py-3 px-3 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 font-bold text-[11px] flex items-center justify-center">1</span>
                    <span>Nguyễn Hoàng Long</span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">Head Sommelier</td>
                  <td className="py-3 px-3 text-center font-medium text-slate-700 dark:text-slate-300">78%</td>
                  <td className="py-3 px-3 text-center font-bold text-slate-900 dark:text-white">84.2/100</td>
                  <td className="py-3 px-3 text-right">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">
                      Xuất sắc
                    </span>
                  </td>
                </tr>

                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="py-3 px-3 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[11px] flex items-center justify-center">2</span>
                    <span>Trần Mai Anh</span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">Captain (Trưởng ca)</td>
                  <td className="py-3 px-3 text-center font-medium text-slate-700 dark:text-slate-300">85%</td>
                  <td className="py-3 px-3 text-center font-bold text-slate-900 dark:text-white">82.0/100</td>
                  <td className="py-3 px-3 text-right">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">
                      Đạt chuẩn
                    </span>
                  </td>
                </tr>

                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="py-3 px-3 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[11px] flex items-center justify-center">3</span>
                    <span>Lê Quốc Bảo</span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">Bartender Specialist</td>
                  <td className="py-3 px-3 text-center font-medium text-slate-700 dark:text-slate-300">62%</td>
                  <td className="py-3 px-3 text-center font-bold text-slate-900 dark:text-white">76.5/100</td>
                  <td className="py-3 px-3 text-right">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                      Đang học
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Col: Cảnh báo sự cố SOP & Quick Actions */}
        <div className="space-y-4">
          <div className="bg-amber-50/60 dark:bg-amber-950/40 rounded-2xl p-4 sm:p-5 border border-amber-200 dark:border-amber-900 shadow-xs transition-colors">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-[14px] mb-2">
              <AlertCircle className="w-4 h-4" />
              <span>Điểm cần củng cố tuần này</span>
            </div>
            <p className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
              Kịch bản <strong className="text-slate-800 dark:text-slate-100">SOP-FNB-07: Xử lý dị ứng nấm</strong> ghi nhận tỷ lệ phản xạ trễ &gt; 3 giây ở 4 học viên mới. Nên tổ chức phiên role-play nhóm để ôn luyện.
            </p>
            <Link
              href={APP_ROUTES.CLIENT_SCENARIOS}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-amber-700 dark:text-amber-400 hover:underline"
            >
              <span>Xem cấu hình kịch bản này</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-2xs transition-colors">
            <h4 className="font-bold text-[14px] text-slate-900 dark:text-white mb-2">
              Lối tắt tác vụ Quản lý
            </h4>
            <div className="space-y-2">
              <Link
                href={APP_ROUTES.CLIENT_EMPLOYEES}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 hover:bg-amber-50/50 dark:hover:bg-slate-800/60 transition flex items-center justify-between text-[13px] text-slate-700 dark:text-slate-200"
              >
                <span>Thêm nhân sự mới vào hệ thống</span>
                <Users className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              </Link>
              <Link
                href={APP_ROUTES.CLIENT_SOP}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 hover:bg-amber-50/50 dark:hover:bg-slate-800/60 transition flex items-center justify-between text-[13px] text-slate-700 dark:text-slate-200"
              >
                <span>Cập nhật Menu Tasting &amp; Wine List</span>
                <FileText className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              </Link>
              <Link
                href={APP_ROUTES.CLIENT_REPORTS}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 hover:bg-amber-50/50 dark:hover:bg-slate-800/60 transition flex items-center justify-between text-[13px] text-slate-700 dark:text-slate-200"
              >
                <span>Phân tích dữ liệu giọng nói AI Voice</span>
                <BarChart3 className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientDashboardPage;
