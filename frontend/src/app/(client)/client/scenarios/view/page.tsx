"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Pencil, FileText, Clock, MessageSquare } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { APP_ROUTES } from "@/constants/routes";

export default function ClientViewScenarioPage() {
  return (
    <div className="space-y-6">
      <ClientHeader breadcrumb="Kịch bản Role-play AI › Chi tiết kịch bản" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href={APP_ROUTES.CLIENT_SCENARIOS}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Danh sách Kịch bản</span>
        </Link>

        <Link
          href={`${APP_ROUTES.CLIENT_SCENARIOS_EDIT}?from=view`}
          className="min-h-[42px] px-4 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Pencil className="w-4 h-4" />
          <span>Chỉnh sửa kịch bản</span>
        </Link>
      </div>

      {/* Main Details Card */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="pb-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
              MÃ KỊCH BẢN: RP-09 • FINE DINING VIP
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Bàn VIP Dị ứng nấm và Đổi món
            </h1>
          </div>

          <span className="px-3 py-1 rounded-full text-[12px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 self-start sm:self-auto">
            Độ khó: Hard (Chuyên nghiệp)
          </span>
        </div>

        {/* Context & Description */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            MÔ TẢ &amp; BỐI CẢNH TÌNH HUỐNG
          </h3>
          <p className="text-[13.5px] text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            Khách VIP hạng Diamond dùng bữa tối Tasting Menu cùng đối tác quốc tế, phát hiện món sốt có thành phần nấm Truffle dù đã ghi chú dị ứng từ đầu. Học viên cần bình tĩnh nhận trách nhiệm, phối hợp ngay với Bếp trưởng để đổi món an toàn và giữ trọn trải nghiệm 5 sao cho bàn tiệc.
          </p>
        </div>

        {/* Parameters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
              KHÁCH HÀNG MÔ PHỎNG
            </div>
            <div className="font-bold text-slate-900 dark:text-white">Ngài Arthur Pendleton</div>
            <div className="text-[12px] text-amber-700 dark:text-amber-400 font-semibold mt-0.5">
              VVIP Connoisseur • Khó tính • Anh quốc
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
              THỜI LƯỢNG CHUẨN
            </div>
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>08:00 phút</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
              LƯỢT THOẠI TỐI ĐA
            </div>
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>10 lượt đối thoại</span>
            </div>
          </div>
        </div>

        {/* Attached SOP Documents */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            TÀI LIỆU SOP THAM CHIẾU (2 TÀI LIỆU)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3">
              <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-200 truncate">
                SOP-FNB-04_Khoi-tao-chai-vang-Sommelier.pdf
              </span>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3">
              <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-200 truncate">
                SOP-FNB-07_Quy-chuan-xu-ly-di-ung-thuc-pham.pdf
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
