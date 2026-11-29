"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Bot, 
  BarChart3, 
  Settings, 
  Store,
  X,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_ROUTES } from "@/constants/routes";
import { RollyLogo } from "@/components/common/RollyLogo";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

const clientNavItems: NavItem[] = [
  { label: "Tổng quan chi nhánh", href: APP_ROUTES.CLIENT_DASHBOARD, icon: LayoutDashboard },
  { label: "Quản lý nhân sự", href: APP_ROUTES.CLIENT_EMPLOYEES, icon: Users, badge: 24 },
  { label: "Kho SOP nhà hàng", href: APP_ROUTES.CLIENT_SOP, icon: FileText, badge: 18 },
  { label: "Kịch bản Role-play AI", href: APP_ROUTES.CLIENT_SCENARIOS, icon: Bot, badge: 16 },
  { label: "Báo cáo & Phân tích", href: APP_ROUTES.CLIENT_REPORTS, icon: BarChart3 },
  { label: "Cài đặt & Phân quyền", href: APP_ROUTES.CLIENT_SETTINGS, icon: Settings },
];

interface ClientSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function ClientSidebar({ isOpen, onClose }: ClientSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={cn(
          "w-64 bg-white border-r border-slate-200 text-slate-700 flex flex-col justify-between p-4 shrink-0 transition-transform duration-300 z-50",
          "fixed inset-y-0 left-0 h-full overflow-y-auto md:static md:translate-x-0 md:min-h-screen",
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Top Section */}
        <div>
          {/* Header Row: Brand Logo + Mobile Close Button */}
          <div className="flex items-center justify-between mb-4">
            <RollyLogo href={APP_ROUTES.CLIENT_DASHBOARD} size="md" subtitle="Cổng Quản Lý" />

            {/* Mobile close button */}
            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Đóng thanh điều hướng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Branch / Multi-unit Selector */}
          <div className="mb-5 p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-[12px] text-slate-700 font-medium">
            <div className="flex items-center gap-2 truncate">
              <Store className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="truncate">The Landmark Dining</span>
            </div>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 border border-blue-200">
              Active
            </span>
          </div>

          {/* Nav Header */}
          <p className="px-3 text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400 mb-2">
            HỆ THỐNG QUẢN TRỊ
          </p>

          {/* Nav Items */}
          <nav className="space-y-1">
            {clientNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium transition min-h-[44px]",
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-2xs"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-blue-600" : "text-slate-400")} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[11px] font-bold",
                      isActive ? "bg-blue-200 text-blue-800" : "bg-slate-100 text-slate-600"
                    )}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Plan Status & Switch to Employee Portal */}
        <div className="space-y-3 mt-6">
          <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                GÓI DOANH NGHIỆP
              </span>
              <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 rounded">
                Standard
              </span>
            </div>
            <div className="text-[12px] font-bold text-slate-900 mb-1">
              Chi nhánh Landmark 01
            </div>
            <div className="text-[11px] text-slate-500">
              Đang hoạt động: 24/50 Học viên
            </div>
          </div>

          <Link
            href={APP_ROUTES.COURSES}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[12px] font-semibold flex items-center justify-between transition min-h-[42px]"
          >
            <span>Vào Cổng Học Viên</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </Link>
        </div>
      </aside>
    </>
  );
}
