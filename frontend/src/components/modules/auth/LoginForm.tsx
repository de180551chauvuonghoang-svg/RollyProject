"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Check, Sparkles, ArrowRight, Zap } from "lucide-react";
import { APP_ROUTES } from "@/constants/routes";

interface QuickRole {
  id: string;
  label: string;
  role: string;
  email: string;
  target: string;
}

const quickRoles: QuickRole[] = [
  {
    id: "sommelier",
    label: "🍷 Sommelier Long",
    role: "Học viên",
    email: "hoanglong.sommelier@thelandmark.com",
    target: "/courses",
  },
  {
    id: "manager",
    label: "👔 Quản lý F&B",
    role: "Quản trị",
    email: "manager@thelandmark.com",
    target: "/client/dashboard",
  },
  {
    id: "captain",
    label: "🍽️ Trưởng ca Mai Anh",
    role: "Học viên",
    email: "maianh.captain@thelandmark.com",
    target: "/courses",
  },
];

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("hoanglong.sommelier@thelandmark.com");
  const [password, setPassword] = useState("password123");
  const [selectedRole, setSelectedRole] = useState("sommelier");
  const [targetRoute, setTargetRoute] = useState("/courses");
  const [submitted, setSubmitted] = useState(false);

  const handleSelectRole = (role: QuickRole) => {
    setSelectedRole(role.id);
    setEmail(role.email);
    setPassword("password123");
    setTargetRoute(role.target);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      router.push(targetRoute);
    }, 700);
  };

  const handleGoogleLogin = () => {
    router.push(targetRoute);
  };

  return (
    <section className="p-6 sm:p-8 md:p-9 flex flex-col justify-between w-full transition-colors">
      <div>
        {/* Form Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 text-[11px] font-bold mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>HỌC VIỆN ĐÀO TẠO F&amp;B 5★</span>
          </div>

          <h2 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 dark:text-white tracking-tight mb-1.5">
            Chào mừng bạn trở lại! 👋
          </h2>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
            Đăng nhập để vào phòng luyện tập AI Voice và giáo trình SOP.
          </p>
        </div>

        {/* Quick Demo Role Selector */}
        <div className="mb-5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 transition-colors">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
            <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-bold">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Đăng nhập nhanh một chạm:
            </span>
            <span className="text-[10px] text-blue-600 dark:text-blue-400 font-medium">Bấm để tự điền</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {quickRoles.map((r) => {
              const active = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectRole(r)}
                  className={`px-2 py-1.5 rounded-xl text-[11px] font-bold text-center transition cursor-pointer truncate border ${
                    active
                      ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700"
                  }`}
                  title={`${r.label} (${r.role})`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>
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
                className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-blue-500/15 transition"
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
                className="text-[12px] font-semibold text-blue-600 dark:text-blue-400 hover:underline min-h-[28px] flex items-center"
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
                className="w-full min-h-[44px] pl-10 pr-11 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-blue-500/15 transition"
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
                    ? "bg-blue-600 border-blue-600 text-white" 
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
              className="w-full min-h-[46px] py-3 px-4 bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.99] text-white font-bold rounded-xl text-center tracking-wider text-[13px] uppercase transition shadow-md shadow-blue-500/25 cursor-pointer flex items-center justify-center gap-2 group"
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
              className="w-full min-h-[44px] py-2.5 px-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/70 border border-slate-200 dark:border-slate-700 rounded-xl text-[13px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2.5 transition cursor-pointer shadow-2xs"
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
        <Link href={APP_ROUTES.REGISTER} className="font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
          <span>Đăng ký ngay</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
