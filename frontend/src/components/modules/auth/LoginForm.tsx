"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Check, ArrowRight } from "lucide-react";
import { APP_ROUTES } from "@/constants/routes";
import { RollyLogo } from "@/components/common/RollyLogo";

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
    const target = email.toLowerCase().includes("manager") ? "/client/dashboard" : "/courses";
    setTimeout(() => {
      router.push(target);
    }, 600);
  };

  const handleGoogleLogin = () => {
    router.push("/courses");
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
              5★ AI
            </span>
          </div>

          <p className="text-[13px] text-slate-500 dark:text-slate-400 font-medium max-w-[340px] leading-relaxed">
            Nền tảng Đào tạo F&amp;B bằng AI Voice Realtime
          </p>
        </div>

        {submitted && (
          <div className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 rounded-xl text-[12.5px] font-medium flex items-center gap-2 animate-in fade-in duration-200">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Đăng nhập thành công! Đang chuyển hướng vào hệ thống...</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1. Email */}
          <div>
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300 mb-1.5">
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
                className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-amber-500/15 transition"
              />
            </div>
          </div>

          {/* 2. Mật khẩu & Quên mật khẩu */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300">
                MẬT KHẨU <span className="text-red-500">*</span>
              </label>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); alert("Vui lòng liên hệ Quản trị viên để đặt lại mật khẩu."); }}
                className="text-[12px] font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:underline min-h-[28px] flex items-center"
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

          {/* 3. Checkbox Ghi nhớ */}
          <div className="pt-0.5">
            <label className="min-h-[36px] flex items-center gap-2.5 cursor-pointer select-none">
              <div 
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-4.5 h-4.5 rounded-md flex items-center justify-center transition border shrink-0 ${
                  rememberMe 
                    ? "bg-gradient-to-r from-amber-500 to-amber-600 dark:from-amber-400 dark:to-amber-500 border-amber-600 dark:border-amber-400 text-slate-950" 
                    : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                }`}
              >
                {rememberMe && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[12.5px] text-slate-600 dark:text-slate-300">
                Ghi nhớ đăng nhập trên thiết bị này
              </span>
            </label>
          </div>

          {/* 4. Nút Đăng nhập */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-full min-h-[48px] py-3.5 px-5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 font-extrabold rounded-xl text-center tracking-wider text-[13px] uppercase transition shadow-lg shadow-amber-600/20 dark:shadow-amber-500/25 border border-amber-600/30 dark:border-amber-300/40 cursor-pointer flex items-center justify-center gap-2 group active:scale-[0.99]"
            >
              <span>VÀO PHÒNG ĐÀO TẠO</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* 5. Dòng phân cách OR */}
          <div className="relative my-3.5 flex items-center justify-center">
            <div className="border-t border-slate-200 dark:border-slate-800 w-full"></div>
            <span className="bg-white dark:bg-slate-900 px-3 text-[10px] tracking-wider font-semibold text-slate-400 dark:text-slate-500 uppercase whitespace-nowrap">
              HOẶC TIẾP TỤC VỚI
            </span>
            <div className="border-t border-slate-200 dark:border-slate-800 w-full"></div>
          </div>

          {/* 6. Nút Đăng nhập với Google */}
          <div>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full min-h-[44px] py-2.5 px-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/70 border border-slate-200 dark:border-slate-700 hover:border-amber-500/30 dark:hover:border-amber-400/30 rounded-xl text-[13px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2.5 transition cursor-pointer shadow-2xs"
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
              <span>Đăng nhập với Google Workspace</span>
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Form Footer Link */}
      <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 text-center text-[12.5px] text-slate-500 dark:text-slate-400">
        Chưa có tài khoản học viên?{" "}
        <Link href={APP_ROUTES.REGISTER} className="font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:underline inline-flex items-center gap-1">
          <span>Đăng ký ngay</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
