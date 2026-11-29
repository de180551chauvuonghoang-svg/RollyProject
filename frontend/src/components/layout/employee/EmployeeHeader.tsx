"use client";

import React from "react";
import { ChevronRight, User, Menu, Bell } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

interface EmployeeHeaderProps {
  breadcrumb: string;
  onOpenSidebar?: () => void;
}

export function EmployeeHeader({ breadcrumb, onOpenSidebar }: EmployeeHeaderProps) {
  const { openSidebar } = useSidebar();
  const handleOpen = onOpenSidebar || openSidebar;

  return (
    <header className="h-16 px-4 sm:px-6 md:px-8 bg-white border border-slate-200 rounded-2xl flex items-center justify-between shrink-0 shadow-xs">
      {/* Left: Mobile Menu Toggle & Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={handleOpen}
          className="md:hidden p-2 -ml-1 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 cursor-pointer"
          aria-label="Mở thanh điều hướng"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-[14px] font-medium text-slate-800 truncate">
          <span className="text-blue-600 font-semibold hidden sm:inline">Học viện Rolly</span>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="truncate text-slate-900 font-semibold">{breadcrumb}</span>
        </div>
      </div>

      {/* Right: Notifications & User Profile */}
      <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
        <button 
          type="button"
          className="p-2 text-slate-500 hover:text-blue-600 rounded-xl hover:bg-blue-50 transition min-h-[40px] min-w-[40px] flex items-center justify-center relative cursor-pointer"
          aria-label="Thông báo"
        >
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-blue-600 absolute top-2 right-2 ring-2 ring-white"></span>
        </button>

        <div className="flex items-center gap-2.5">
          <div className="text-right hidden sm:block">
            <div className="text-[13px] sm:text-[13.5px] font-bold text-slate-900 leading-tight">
              Nguyễn Hoàng Long
            </div>
            <div className="text-[11px] text-blue-600 font-medium">
              Học viên • Sommelier Level 2
            </div>
          </div>
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs ring-2 ring-blue-100 shadow-xs shrink-0">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </header>
  );
}
