"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Check } from "lucide-react";
import { APP_ROUTES } from "@/constants/routes";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("hoanglong.sommelier@thelandmark.com");
  const [password, setPassword] = useState("password123");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      router.push("/courses");
    }, 800);
  };

  const handleGoogleLogin = () => {
    router.push("/courses");
  };

  return (
    <section className="bg-white dark:bg-slate-900 p-5 sm:p-8 md:p-10 lg:p-12 xl:p-14 flex flex-col justify-between order-1 lg:order-2 w-full transition-colors">
      <div>
        {/* Form Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-2">
            Đăng nhập Tài khoản
          </h2>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
            Nhập thông tin tài khoản Rolly LMS để bắt đầu phiên học tập và luyện tập kỹ năng.
          </p>
        </div>

        {submitted && (
          <div className="mb-5 p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 rounded-xl text-sm flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-[13px] sm:text-sm">Đăng nhập thành công! Đang chuyển hướng vào hệ thống...</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1. Email */}
          <div>
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300 mb-1.5 sm:mb-2">
              EMAIL TÀI KHOẢN <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hoanglong.sommelier@thelandmark.com"
                className="w-full min-h-[46px] pl-10 pr-4 py-2.5 sm:py-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[14px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition"
              />
            </div>
          </div>

          {/* 2. Mật khẩu & Quên mật khẩu */}
          <div>
            <div className="flex items-center justify-between mb-1.5 sm:mb-2">
              <label className="text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300">
                MẬT KHẨU <span className="text-red-500">*</span>
              </label>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); alert("Vui lòng liên hệ Quản trị viên để đặt lại mật khẩu."); }}
                className="text-[12px] sm:text-[12.5px] font-medium text-blue-600 dark:text-blue-400 hover:underline min-h-[32px] flex items-center"
              >
                Quên mật khẩu?
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          {/* 3. Checkbox Ghi nhớ */}
          <div className="pt-0.5">
            <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer select-none">
              <div 
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-5 h-5 rounded flex items-center justify-center transition border shrink-0 ${
                  rememberMe 
                    ? "bg-blue-600 border-blue-600 text-white" 
                    : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                }`}
              >
                {rememberMe && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
              <span className="text-[13px] text-slate-600 dark:text-slate-300">
                Ghi nhớ đăng nhập trên thiết bị này
              </span>
            </label>
          </div>

          {/* 4. Nút Đăng nhập */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-full min-h-[48px] py-3.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-bold rounded-xl text-center tracking-wider text-[13.5px] uppercase transition shadow-sm cursor-pointer flex items-center justify-center"
            >
              ĐĂNG NHẬP
            </button>
          </div>

          {/* 5. Dòng phân cách OR */}
          <div className="relative my-4 sm:my-5 flex items-center justify-center">
            <div className="border-t border-slate-200 dark:border-slate-800 w-full"></div>
            <span className="bg-white dark:bg-slate-900 px-3 text-[10.5px] tracking-wider font-semibold text-slate-400 dark:text-slate-500 uppercase whitespace-nowrap">
              HOẶC ĐĂNG NHẬP VỚI
            </span>
            <div className="border-t border-slate-200 w-full"></div>
          </div>

          {/* 6. Nút Đăng nhập với Google */}
          <div>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full min-h-[48px] py-2.5 sm:py-3 px-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13.5px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-3 transition cursor-pointer shadow-2xs"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Đăng nhập với Google</span>
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Form Footer Link */}
      <div className="pt-6 sm:pt-8 text-center text-[13.5px] text-slate-500 dark:text-slate-400">
        Chưa có tài khoản học viên?{" "}
        <Link href={APP_ROUTES.REGISTER} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-block min-h-[36px] py-1">
          Đăng ký ngay
        </Link>
      </div>
    </section>
  );
}
