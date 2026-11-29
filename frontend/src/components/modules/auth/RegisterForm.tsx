"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Mail, Lock, Eye, EyeOff, ChevronDown, Check } from "lucide-react";
import { APP_ROUTES } from "@/constants/routes";

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "Nguyễn Hoàng Long",
    email: "hoanglong.sommelier@thelandmark.com",
    branch: "The Landmark Dining Lounge",
    position: "Head Sommelier (Chuyên gia Rượu)",
    password: "••••••••••••",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert("Vui lòng đồng ý với cam kết bảo mật SOP để tiếp tục!");
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="bg-white dark:bg-slate-900 p-5 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between order-1 lg:order-2 w-full transition-colors">
      <div>
        {/* Form Header */}
        <div className="mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1.5">
            Tạo tài khoản Học viên
          </h2>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
            Đăng ký tài khoản để truy cập phòng luyện tập AI và giáo trình SOP của cơ sở.
          </p>
        </div>

        {submitted && (
          <div className="mb-5 p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 rounded-xl text-sm flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-[13px] sm:text-sm">Đăng ký thành công! Đang chuyển hướng vào hệ thống đào tạo...</span>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
          {/* 1. Họ và tên */}
          <div>
            <label className="block text-[12px] sm:text-[13px] font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Họ và tên nhân viên <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Nguyễn Hoàng Long"
                className="w-full min-h-[46px] pl-10 pr-4 py-2.5 sm:py-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[14px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition"
              />
            </div>
          </div>

          {/* 2. Email */}
          <div>
            <label className="block text-[12px] sm:text-[13px] font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email công việc <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="hoanglong.sommelier@thelandmark.com"
                className="w-full min-h-[46px] pl-10 pr-4 py-2.5 sm:py-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[14px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition"
              />
            </div>
          </div>

          {/* 3. Chi nhánh & Vị trí chuyên môn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[12px] sm:text-[13px] font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Chi nhánh công tác <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  className="w-full min-h-[46px] appearance-none pl-3.5 pr-8 py-2.5 sm:py-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13px] sm:text-[13.5px] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition truncate cursor-pointer"
                >
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">The Landmark Dining Lounge</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Bistro Trung tâm</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Grand Heritage Lounge</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Le Bistro Saigon</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[12px] sm:text-[13px] font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Vị trí chuyên môn <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full min-h-[46px] appearance-none pl-3.5 pr-8 py-2.5 sm:py-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13px] sm:text-[13.5px] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition truncate cursor-pointer"
                >
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Head Sommelier (Chuyên gia Rượu)</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Captain (Trưởng ca Phục vụ)</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Bartender / Mixologist</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Hostess (Tiếp tân Trưởng)</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Food Runner / Phụ bàn</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* 4. Mật khẩu */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[12px] sm:text-[13px] font-medium text-slate-700 dark:text-slate-300">
                Mật khẩu <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                Tối thiểu 8 ký tự
              </span>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••••••"
                className="w-full min-h-[46px] pl-10 pr-11 py-2.5 sm:py-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[14px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition"
              />
              <button
                type="button"
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 w-11 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 5. Checkbox cam kết */}
          <div className="pt-0.5">
            <label className="min-h-[44px] flex items-start gap-2.5 cursor-pointer select-none py-1">
              <div 
                onClick={() => setAgreed(!agreed)}
                className={`w-5 h-5 rounded mt-0.5 flex items-center justify-center transition border shrink-0 ${
                  agreed 
                    ? "bg-blue-600 border-blue-600 text-white" 
                    : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                }`}
              >
                {agreed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
              <span className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-snug break-words">
                Tôi đồng ý tuân thủ quy chuẩn đào tạo và cam kết bảo mật tài liệu SOP nội bộ của cơ sở.
              </span>
            </label>
          </div>

          {/* 6. Nút Đăng ký */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-full min-h-[48px] py-3.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-bold rounded-xl text-center tracking-wider text-[13.5px] uppercase transition shadow-sm cursor-pointer flex items-center justify-center"
            >
              HOÀN TẤT ĐĂNG KÝ HỌC VIÊN
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Form Footer Link */}
      <div className="pt-6 text-center text-[13.5px] text-slate-500 dark:text-slate-400">
        Đã có tài khoản học viên?{" "}
        <Link href={APP_ROUTES.LOGIN} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-block min-h-[36px] py-1">
          Đăng nhập ngay
        </Link>
      </div>
    </section>
  );
}
