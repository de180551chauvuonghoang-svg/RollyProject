"use client";

import React from "react";
import { RollyLogo } from "@/components/common/RollyLogo";

export function Footer() {
  return (
    <footer className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-5 text-[12px] text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3.5 text-center sm:text-left border-t border-slate-200 dark:border-slate-800/80 mt-auto transition-colors">
      <div className="flex items-center gap-2.5">
        <RollyLogo variant="icon" size="sm" />
        <p className="break-words">
          © 2026 Rolly LMS • Nền tảng Đào tạo F&amp;B &amp; Đánh giá Năng lực Trực tuyến Chuẩn 5★
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
        <a href="#" className="hover:text-amber-600 dark:hover:text-amber-400 transition py-0.5">Chính sách bảo mật</a>
        <a href="#" className="hover:text-amber-600 dark:hover:text-amber-400 transition py-0.5">Quy chuẩn nghiệp vụ SOP</a>
        <a href="#" className="hover:text-amber-600 dark:hover:text-amber-400 transition py-0.5">Trợ giúp kỹ thuật</a>
      </div>
    </footer>
  );
}
