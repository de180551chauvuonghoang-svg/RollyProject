"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, Eye, EyeOff, ChevronDown, Check, ArrowRight } from "lucide-react";
import { APP_ROUTES } from "@/constants/routes";
import { RollyLogo } from "@/components/common/RollyLogo";

export function RegisterForm() {
  const router = useRouter();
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
    setTimeout(() => {
      router.push("/courses");
    }, 700);
  };

  return (
    <section className="p-6 sm:p-8 md:p-9 flex flex-col justify-between w-full transition-colors">
      <div>
        {/* Form Header with Web Logo & Web Name */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3.5 transform transition-transform duration-300 hover:scale-105">
            <RollyLogo variant="icon" size="xl" />
          </div>

          <div className="flex items-center justify-center gap-2 mb-1.5">
            <h1 className="text-2xl sm:text-[28px] font-black tracking-tight text-slate-900 dark:text-white">
              Rolly
            </h1>
            <span className="font-sans font-bold text-[11px] sm:text-xs text-amber-700 dark:text-amber-200 bg-amber-500/10 dark:bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-500/20 dark:border-amber-400/25 tracking-wider uppercase shadow-2xs">
              LMS
            </span>
            <span className="text-slate-300 dark:text-slate-700 font-light">•</span>
            <span className="text-[11px] font-bold tracking-widest uppercase text-slate-500 dark:text-slate-400">
              Đăng Ký
            </span>
          </div>

          <p className="text-[13px] text-slate-500 dark:text-slate-400 font-medium max-w-[340px] leading-relaxed">
            Khởi tạo tài khoản Học viên &amp; Lộ trình Đào tạo SOP
          </p>
        </div>

        {submitted && (
          <div className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 rounded-xl text-[12.5px] font-medium flex items-center gap-2 animate-in fade-in duration-200">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Đăng ký thành công! Đang chuyển hướng vào hệ thống...</span>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
          {/* 1. Họ và tên */}
          <div>
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300 mb-1.5">
              HỌ VÀ TÊN NHÂN VIÊN <span className="text-red-500">*</span>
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
                className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-amber-500/15 transition"
              />
            </div>
          </div>

          {/* 2. Email */}
          <div>
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300 mb-1.5">
              EMAIL CÔNG VIỆC <span className="text-red-500">*</span>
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
                className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-amber-500/15 transition"
              />
            </div>
          </div>

          {/* 3. Chi nhánh & Vị trí chuyên môn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300 mb-1.5">
                CHI NHÁNH <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  className="w-full min-h-[44px] appearance-none pl-3 pr-8 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[12.5px] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-amber-500/15 transition truncate cursor-pointer"
                >
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">The Landmark Dining</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Bistro Trung tâm</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Grand Heritage Lounge</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Le Bistro Saigon</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300 mb-1.5">
                VỊ TRÍ <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full min-h-[44px] appearance-none pl-3 pr-8 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[12.5px] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-amber-500/15 transition truncate cursor-pointer"
                >
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Sommelier (Chuyên gia Rượu)</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Captain (Trưởng ca)</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Bartender / Mixologist</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Hostess (Tiếp tân Trưởng)</option>
                  <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Phục vụ bàn tiệc (Server)</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* 4. Mật khẩu */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300">
                MẬT KHẨU <span className="text-red-500">*</span>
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
                className="w-full min-h-[44px] pl-10 pr-11 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-amber-500/15 transition"
              />
              <button
                type="button"
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 w-10 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 5. Checkbox cam kết */}
          <div className="pt-0.5">
            <label className="min-h-[36px] flex items-start gap-2.5 cursor-pointer select-none py-0.5">
              <div 
                onClick={() => setAgreed(!agreed)}
                className={`w-4.5 h-4.5 rounded-md mt-0.5 flex items-center justify-center transition border shrink-0 ${
                  agreed 
                    ? "bg-gradient-to-r from-amber-500 to-amber-600 dark:from-amber-400 dark:to-amber-500 border-amber-600 dark:border-amber-400 text-slate-950" 
                    : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                }`}
              >
                {agreed && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[12px] text-slate-600 dark:text-slate-300 leading-snug">
                Tôi đồng ý tuân thủ quy chuẩn đào tạo và bảo mật tài liệu SOP nội bộ.
              </span>
            </label>
          </div>

          {/* 6. Nút Đăng ký */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-full min-h-[48px] py-3.5 px-5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 font-extrabold rounded-xl text-center tracking-wider text-[13px] uppercase transition shadow-lg shadow-amber-600/20 dark:shadow-amber-500/25 border border-amber-600/30 dark:border-amber-300/40 cursor-pointer flex items-center justify-center gap-2 group active:scale-[0.99]"
            >
              <span>HOÀN TẤT ĐĂNG KÝ HỌC VIÊN</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Form Footer Link */}
      <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 text-center text-[12.5px] text-slate-500 dark:text-slate-400">
        Đã có tài khoản học viên?{" "}
        <Link href={APP_ROUTES.LOGIN} className="font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:underline inline-flex items-center gap-1">
          <span>Đăng nhập ngay</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
