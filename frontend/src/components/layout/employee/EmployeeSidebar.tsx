"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  Bot, 
  History, 
  UserCircle, 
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

const navItems: NavItem[] = [
  { label: "Học tập & Tài liệu", href: "/courses", icon: BookOpen },
  { label: "Kịch bản Role-play", href: "/roleplay", icon: Bot, badge: 12 },
  { label: "Lịch sử & Đánh giá", href: "/history", icon: History },
  { label: "Hồ sơ cá nhân", href: "/profile", icon: UserCircle },
  { label: "Cài đặt tài khoản", href: "/settings", icon: Settings },
];

interface EmployeeSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function EmployeeSidebar({ isOpen, onClose }: EmployeeSidebarProps) {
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
          "w-64 bg-white border-r border-slate-200 flex flex-col justify-between p-4 shrink-0 transition-transform duration-300 z-50",
          "fixed inset-y-0 left-0 h-full overflow-y-auto md:static md:translate-x-0 md:min-h-screen",
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Top Section */}
        <div>
          {/* Header Row: Brand Logo + Mobile Close Button */}
          <div className="flex items-center justify-between mb-4">
            <RollyLogo href="/courses" size="md" subtitle="Cổng Học Viên" />

            {/* Mobile close button */}
            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Đóng thanh điều hướng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Branch / Store Badge */}
          <div className="mb-5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 text-[12px] text-slate-700 font-medium">
            <Store className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="truncate">The Landmark Dining</span>
          </div>

          {/* Nav Header */}
          <p className="px-3 text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400 mb-2">
            KHÓA HỌC & ĐÀO TẠO
          </p>

          {/* Nav Items */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href) || (item.href === "/courses" && pathname === "/");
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
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-700">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Curriculum Level + Switch to Client Portal shortcut */}
        <div className="space-y-3 mt-6">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold tracking-wider uppercase text-blue-700">
                TIẾN ĐỘ LỘ TRÌNH
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-100 text-blue-700">
                Level 2
              </span>
            </div>
            <h4 className="font-bold text-[14px] text-slate-900 leading-tight">
              Sommelier Level 2
            </h4>
            <p className="text-[11.5px] text-slate-500 mb-3">
              Chuyên viên Rượu vang & Bàn tiệc
            </p>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-1.5">
              <div className="bg-blue-600 h-full rounded-full transition-all duration-300" style={{ width: "68%" }}></div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span>Đã hoàn thành</span>
              <span className="text-blue-700 font-bold">68%</span>
            </div>
          </div>

          {/* Quick link to Client Portal */}
          <Link
            href={APP_ROUTES.CLIENT_DASHBOARD}
            className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-semibold flex items-center justify-between transition min-h-[42px] shadow-xs"
          >
            <span>Cổng Quản lý (Admin)</span>
            <ExternalLink className="w-3.5 h-3.5 text-blue-200" />
          </Link>
        </div>
      </aside>
    </>
  );
}
