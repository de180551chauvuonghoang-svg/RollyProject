"use client";

import React from "react";
import { ChevronRight, User, Menu, Bell, Building2 } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { ThemeToggle } from "@/components/common/ThemeToggle";

interface ClientHeaderProps {
  breadcrumb: string;
  onOpenSidebar?: () => void;
}

export function ClientHeader({ breadcrumb, onOpenSidebar }: ClientHeaderProps) {
  const { openSidebar } = useSidebar();
  const handleOpen = onOpenSidebar || openSidebar;

  return (
    <header className="h-16 px-4 sm:px-6 md:px-8 bg-[#f5f7fa] dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl flex items-center justify-between shrink-0 shadow-xs transition-colors">
      {/* Left: Mobile Menu Toggle & Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={handleOpen}
          className="md:hidden p-2 -ml-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 cursor-pointer"
          aria-label="Mở thanh điều hướng quản trị"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-[14px] font-medium text-slate-800 dark:text-slate-200 truncate">
          <span className="text-amber-700 dark:text-amber-400 font-bold hidden sm:inline">Quản lý Doanh nghiệp</span>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="truncate text-slate-900 dark:text-white font-semibold">{breadcrumb}</span>
        </div>
      </div>

      {/* Right: Branch badge + ThemeToggle + Notification + Manager Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/50 rounded-lg text-[12px] font-medium text-amber-800 dark:text-amber-300">
          <Building2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Chi nhánh: The Landmark (Trụ sở)</span>
        </div>

        <ThemeToggle />

        <button 
          type="button"
          className="p-2 text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-xl hover:bg-amber-50 dark:hover:bg-slate-800 transition min-h-[40px] min-w-[40px] flex items-center justify-center relative cursor-pointer"
          aria-label="Thông báo"
        >
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-2 right-2 ring-2 ring-white dark:ring-slate-900"></span>
        </button>

        <div className="flex items-center gap-2.5">
          <div className="text-right hidden sm:block">
            <div className="text-[13px] sm:text-[13.5px] font-bold text-slate-900 dark:text-white leading-tight">
              Giám đốc F&amp;B / Quản lý
            </div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
              Quản trị viên
            </div>
          </div>
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 dark:from-amber-400 dark:to-amber-600 text-white dark:text-slate-950 flex items-center justify-center font-bold text-xs ring-2 ring-amber-100 dark:ring-amber-900/50 shadow-xs shrink-0">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
}
