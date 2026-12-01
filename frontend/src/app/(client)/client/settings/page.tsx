"use client";

import React, { useState } from "react";
import { Shield, Save, CheckCircle2 } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SelectDropdown } from "@/components/common/SelectDropdown";

export function ClientSettingsPage() {
  const [branchName, setBranchName] = useState("The Landmark Dining Lounge");
  const [aiStandard, setAiStandard] = useState("5_star");
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <ClientHeader breadcrumb="Cài đặt & Phân quyền" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-sans text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Cài Đặt Chi Nhánh &amp; Phân Quyền
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300">
            Thiết lập thông tin thương hiệu, phân quyền Quản lý cơ sở và cấu hình bảo mật cách ly dữ liệu nhiều chi nhánh.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="min-h-[44px] px-4 py-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 font-bold rounded-xl text-[13px] flex items-center gap-2 transition self-start sm:self-auto cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Lưu cài đặt</span>
        </button>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[13px] font-semibold flex items-center gap-2 max-w-3xl">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Đã lưu thiết lập chi nhánh thành công.</span>
        </div>
      )}

      {/* Settings Form Card */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs max-w-3xl space-y-5 transition-colors">
        <div>
          <label className="block text-[12.5px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
            TÊN CƠ SỞ / CHI NHÁNH NHÀ HÀNG
          </label>
          <input
            type="text"
            value={branchName}
            onChange={(e) => setBranchName(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[14px] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 dark:focus:ring-amber-900/40 transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[12.5px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              MÃ ĐỊNH DANH TENANT (RLS KEY)
            </label>
            <input
              type="text"
              readOnly
              value="tenant_landmark_001"
              className="w-full min-h-[44px] px-4 py-2.5 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-[13px] text-slate-500 dark:text-slate-400 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-[12.5px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              TIÊU CHUẨN ĐÁNH GIÁ AI
            </label>
            <SelectDropdown
              value={aiStandard}
              onChange={setAiStandard}
              ariaLabel="Tiêu chuẩn đánh giá AI"
              options={[
                { value: "5_star", label: "Tiêu chuẩn 5 sao (Nghiêm ngặt)" },
                { value: "bistro", label: "Boutique Luxury Bistro (Tiêu chuẩn)" },
                { value: "casual", label: "Premium Casual Dining (Cơ bản)" },
              ]}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 text-slate-600 dark:text-slate-400 text-[13px]">
          <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>Bảo mật Row-Level Security (RLS) đã kích hoạt trên toàn bộ bảng dữ liệu nhân sự và kịch bản.</span>
        </div>
      </div>
    </div>
  );
}

export default ClientSettingsPage;
