"use client";

import React from "react";

export function Footer() {
  return (
    <footer className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-4 text-[12px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left border-t border-slate-200 mt-2">
      <p className="break-words">© 2026 Rolly LMS • Nền tảng Đào tạo F&amp;B &amp; Đánh giá Năng lực Trực tuyến</p>
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        <a href="#" className="hover:text-blue-600 transition py-1">Chính sách bảo mật</a>
        <a href="#" className="hover:text-blue-600 transition py-1">Quy chuẩn nghiệp vụ SOP</a>
        <a href="#" className="hover:text-blue-600 transition py-1">Trợ giúp kỹ thuật</a>
      </div>
    </footer>
  );
}
