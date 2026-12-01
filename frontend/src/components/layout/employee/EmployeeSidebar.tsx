"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { 
  X,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_ROUTES } from "@/constants/routes";
import { RollyLogo } from "@/components/common/RollyLogo";

interface NavItem {
  label: string;
  href: string;
  badge?: string | number;
}

const navItems: NavItem[] = [
  { label: "Học tập & Tài liệu", href: "/courses" },
  { label: "Kịch bản Role-play", href: "/roleplay", badge: 12 },
  { label: "Lịch sử & Đánh giá", href: "/history" },
  { label: "Hồ sơ cá nhân", href: "/profile" },
  { label: "Cài đặt tài khoản", href: "/settings" },
];

function EmployeeNavLinks({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const fromHistory =
    pathname.startsWith("/roleplay/feedback") && searchParams.get("from") === "history";

  return (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const isActive = fromHistory
          ? item.href === "/history"
          : pathname.startsWith(item.href) || (item.href === "/courses" && pathname === "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              "group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13.5px] transition-all duration-200 min-h-[42px]",
              isActive
                ? "bg-amber-500/[0.11] dark:bg-amber-400/[0.12] text-amber-900 dark:text-amber-200 font-semibold"
                : "text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white hover:translate-x-0.5"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-200",
                  isActive
                    ? "bg-amber-600 dark:bg-amber-400 scale-100"
                    : "bg-slate-300 dark:bg-slate-600 scale-75 group-hover:bg-amber-500/70 group-hover:scale-100"
                )}
                aria-hidden="true"
              />
              <span className="truncate">{item.label}</span>
            </div>
            {item.badge && (
              <span
                className={cn(
                  "px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors",
                  isActive
                    ? "bg-amber-500/20 text-amber-900 dark:text-amber-200"
                    : "bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                )}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

interface EmployeeSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function EmployeeSidebar({ isOpen, onClose }: EmployeeSidebarProps) {

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 md:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={cn(
          "w-64 bg-[#f5f7fa] dark:bg-slate-900 border-r border-slate-200/90 dark:border-slate-800 flex flex-col justify-between p-4 shrink-0 transition-all duration-300 z-50",
          "fixed inset-y-0 left-0 h-full overflow-y-auto md:sticky md:top-0 md:h-screen md:translate-x-0 md:self-start md:z-30",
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
              className="md:hidden p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Đóng thanh điều hướng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Branch / Store Badge */}
          <div className="mb-5 px-3 py-2 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center text-[12px] text-slate-700 dark:text-slate-300 font-medium">
            <span className="truncate">The Landmark Dining</span>
          </div>

          {/* Nav Header */}
          <p className="px-3 text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400 dark:text-slate-500 mb-2">
            KHÓA HỌC & ĐÀO TẠO
          </p>

          {/* Nav Items */}
          <Suspense fallback={<div className="h-52" />}>
            <EmployeeNavLinks onClose={onClose} />
          </Suspense>
        </div>

        {/* Bottom Section: Curriculum Level + Switch to Client Portal shortcut */}
        <div className="space-y-3 mt-6">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold tracking-wider uppercase text-amber-700 dark:text-amber-400">
                TIẾN ĐỘ LỘ TRÌNH
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900/50">
                Level 2
              </span>
            </div>
            <h4 className="font-bold text-[14px] text-slate-900 dark:text-white leading-tight">
              Sommelier Level 2
            </h4>
            <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mb-3">
              Chuyên viên Rượu vang &amp; Bàn tiệc
            </p>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mb-1.5">
              <div className="bg-amber-500 h-full rounded-full transition-all duration-300" style={{ width: "68%" }}></div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span>Đã hoàn thành</span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">68%</span>
            </div>
          </div>

          {/* Quick link to Client Portal */}
          <Link
            href={APP_ROUTES.CLIENT_DASHBOARD}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 text-[12px] font-bold flex items-center justify-between transition min-h-[42px] shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40"
          >
            <span>Cổng Quản lý (Admin)</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </Link>
        </div>
      </aside>
    </>
  );
}
