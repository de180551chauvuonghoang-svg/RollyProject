"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { 
  Mic, 
  BookOpen, 
  Bot, 
  Award, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Users, 
  BarChart3, 
  Volume2, 
  ChevronRight, 
  Play, 
  Star, 
  Check, 
  Building2, 
  GraduationCap,
  Menu,
  X
} from "lucide-react";
import { RollyLogo } from "@/components/common/RollyLogo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { SakugaButton, SakugaRating, SakugaToggle } from "@/components/sakuga";
import { LiquidVoice, LiquidTabs } from "@/components/pinui";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { DecryptedText } from "@/components/reactbits/DecryptedText";

export default function GuestHomePage() {
  const [toggleChecked, setToggleChecked] = useState(true);
  const [currentRating, setCurrentRating] = useState(5);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(() => {
    gsap.from(".gsap-hero-badge", {
      y: -20,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
    gsap.from(".gsap-hero-title", {
      y: 35,
      opacity: 0,
      duration: 0.9,
      delay: 0.1,
      ease: "power3.out",
    });
    gsap.from(".gsap-hero-subtitle", {
      y: 25,
      opacity: 0,
      duration: 0.8,
      delay: 0.25,
      ease: "power3.out",
    });
    gsap.from(".gsap-hero-cta", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      delay: 0.4,
      ease: "power2.out",
    });
    gsap.from(".gsap-hero-mockup", {
      y: 40,
      scale: 0.97,
      opacity: 0,
      duration: 1.1,
      delay: 0.45,
      ease: "power3.out",
    });
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-blue-100 dark:selection:bg-blue-900 selection:text-blue-700 dark:selection:text-blue-200 transition-colors duration-200">
      
      {/* 1. TOP NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2">
          {/* Logo */}
          <RollyLogo href="/" size="md" subtitle="Nền tảng Đào tạo F&B bằng AI" />

          {/* Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-[13.5px] font-semibold text-slate-600 dark:text-slate-300">
            <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Rolly là gì?</a>
            <a href="#features" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Tính năng cốt lõi</a>
            <a href="#workflow" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Quy trình đào tạo</a>
            <a href="#dual-portal" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Hai cổng hệ thống</a>
          </nav>

          {/* Action Buttons + Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <ThemeToggle />

            {/* Desktop Action Buttons */}
            <div className="hidden sm:flex items-center gap-2 sm:gap-3">
              <Link
                href={APP_ROUTES.LOGIN}
                className="min-h-[40px] px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-bold rounded-xl text-[13px] flex items-center justify-center shadow-xs transition"
              >
                Đăng nhập
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-4 py-5 shadow-xl space-y-4">
            <nav className="flex flex-col space-y-1">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Rolly là gì?
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Tính năng cốt lõi
              </a>
              <a
                href="#workflow"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Quy trình đào tạo
              </a>
              <a
                href="#dual-portal"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Hai cổng hệ thống
              </a>
            </nav>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2.5">
              <Link
                href={APP_ROUTES.LOGIN}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[44px] py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white rounded-xl text-[14px] font-bold flex items-center justify-center transition shadow-xs"
              >
                Đăng nhập
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-slate-900/60 dark:via-slate-950 dark:to-slate-950 transition-colors">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-100/40 via-blue-50/20 to-transparent dark:from-blue-600/10 dark:via-blue-900/5 dark:to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            {/* Pill Tag with React Bits ShinyText */}
            <div className="gsap-hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-900/80 text-blue-700 dark:text-blue-300 text-[12px] font-bold mb-6 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <ShinyText text="NỀN TẢNG ĐÀO TẠO F&B BẰNG AI VOICE ĐẦU TIÊN TẠI VIỆT NAM" speed={3.5} />
            </div>

            {/* Main Headline */}
            <h1 className="gsap-hero-title font-sans text-2xl sm:text-4xl lg:text-[54px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.2] mb-5 sm:mb-6">
              Chuẩn hóa phong thái phục vụ 5 sao cùng <span className="text-blue-600 dark:text-blue-400">AI Voice Realtime</span>
            </h1>

            {/* Subtitle */}
            <p className="gsap-hero-subtitle text-[14px] sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6 sm:mb-8 max-w-2xl mx-auto">
              Rolly giúp các nhà hàng, khách sạn và chuỗi F&amp;B huấn luyện nhân viên đối thoại trực tiếp bằng giọng nói với khách hàng ảo, chấm điểm phản xạ chuẩn SOP và cắt giảm 70% thời gian đào tạo thủ công.
            </p>

            {/* Dual Call To Action with Sakuga VFX Buttons */}
            <div className="gsap-hero-cta flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none mx-auto">
              <Link href={APP_ROUTES.ROLEPLAY} className="w-full sm:w-auto">
                <SakugaButton variant="primary" className="w-full justify-center text-center">
                  Luyện tập AI Voice ngay
                </SakugaButton>
              </Link>
              <Link href={APP_ROUTES.CLIENT_DASHBOARD} className="w-full sm:w-auto">
                <SakugaButton variant="secondary" className="w-full justify-center text-center">
                  Cổng Quản lý Nhà hàng
                </SakugaButton>
              </Link>
            </div>

            {/* Quick Proof Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 sm:mt-8 text-[12px] sm:text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[3]" />
                <span>Không cần cài đặt ứng dụng</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[3]" />
                <span>Phân tích giọng nói tiếng Việt &amp; Anh</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[3]" />
                <span>Bảo mật dữ liệu Multi-tenant</span>
              </div>
            </div>
          </div>

          {/* Interactive Hero Mockup Card with GSAP */}
          <div className="gsap-hero-mockup max-w-4xl mx-auto rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl dark:shadow-slate-950/50 overflow-hidden transition-colors">
            {/* Window bar */}
            <div className="bg-slate-50 dark:bg-slate-800/80 px-3.5 sm:px-4 py-2.5 sm:py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400 shrink-0" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400 shrink-0" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-[11px] sm:text-[12px] font-semibold text-slate-500 dark:text-slate-400 ml-1 truncate">
                  Phòng thực hành AI Voice <span className="hidden sm:inline">• Kịch bản Sommelier VVIP</span>
                </span>
              </div>
              <div className="flex items-center shrink-0">
                <SakugaToggle 
                  label="Trạng thái AI"
                  checked={toggleChecked}
                  onChange={(c) => setToggleChecked(c)}
                />
              </div>
            </div>

            {/* Mockup content */}
            <div className="p-4 sm:p-8 space-y-4 sm:space-y-6">
              {/* Simulation Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 font-bold text-sm sm:text-lg">
                    VIP
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">Mr. Arthur Vance</h4>
                      <span className="text-[10px] sm:text-[11px] font-bold px-1.5 sm:px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300">Khách sành rượu</span>
                    </div>
                    <p className="text-[11px] sm:text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">Tình huống: Khiếu nại nhiệt độ chiết vang Burgundy Grand Cru</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                  <div className="text-left sm:text-right">
                    <div className="text-[9.5px] sm:text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">ĐÁNH GIÁ PHẢN XẠ</div>
                    <SakugaRating value={currentRating} onChange={(val) => setCurrentRating(val)} />
                  </div>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm sm:text-base shrink-0">
                    92
                  </div>
                </div>
              </div>

              {/* Chat Simulation Area */}
              <div className="space-y-3 sm:space-y-3.5">
                {/* AI Guest Bubble */}
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 dark:bg-blue-600 text-white flex items-center justify-center text-[11px] sm:text-xs font-bold shrink-0 mt-0.5">
                    AI
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-sm p-3.5 sm:p-4 max-w-xl text-[12.5px] sm:text-[13.5px] text-slate-800 dark:text-slate-200 leading-relaxed shadow-2xs">
                    <p className="font-medium">
                      "Chai Burgundy này phục vụ hơi ấm so với tiêu chuẩn 16°C. Vị cồn bốc lên át mất hương quả đỏ. Sommelier giải thích thế nào về việc này?"
                    </p>
                  </div>
                </div>

                {/* Trainee Response Bubble */}
                <div className="flex items-start gap-2.5 sm:gap-3 justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm p-3.5 sm:p-4 max-w-xl text-[12.5px] sm:text-[13.5px] leading-relaxed shadow-sm">
                    <p className="font-medium">
                      "Dạ em xin chân thành cáo lỗi cùng ngài Vance. Em xin phép mang ngay đĩa ướp lạnh chuyên dụng để hạ nhiệt độ rượu về đúng chuẩn 15°C trong vòng 3 phút, hoặc em sẵn sàng đổi một chai mới bảo quản tủ chuẩn nhiệt độ để ngài thẩm định lại ạ."
                    </p>
                  </div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 flex items-center justify-center text-[11px] sm:text-xs font-bold shrink-0 mt-0.5">
                    Học viên
                  </div>
                </div>

                {/* Live Real-time Evaluation Tag */}
                <div className="ml-0 sm:ml-11 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[11.5px] sm:text-[12px] text-emerald-800 dark:text-emerald-300 font-semibold">
                  <div className="flex items-start sm:items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
                    <span className="leading-snug">Đúng chuẩn SOP xử lý khiếu nại • Phản xạ 1.8s (Dưới 3s) • Kính ngữ 100%</span>
                  </div>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 shrink-0 self-end sm:self-auto">+10 Điểm</span>
                </div>

                {/* Pin UI Liquid Voice Interactive Demo */}
                <div className="pt-3 sm:pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5 sm:mb-3">
                    <span className="text-[11.5px] sm:text-[12px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Mô phỏng thu âm AI Voice (WebGL Liquid Glass)</span>
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-900/60 self-start sm:self-auto">
                      Pin UI • Interactive
                    </span>
                  </div>
                  <div className="relative h-28 sm:h-32 w-full rounded-2xl overflow-hidden border border-blue-200/70 dark:border-blue-900/60 shadow-sm">
                    <LiquidVoice fill theme={isDark ? "dark" : "light"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: ROLLY LÀ GÌ? */}
      <section id="about" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-900/80 text-blue-800 dark:text-blue-300 text-[11px] font-bold mb-3.5">
                VỀ NỀN TẢNG ROLLY
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-5">
                Rolly là gì? Giải pháp đột phá cho bài toán nhân sự F&amp;B
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-[14.5px] sm:text-[15px] leading-relaxed mb-4">
                <strong>Rolly</strong> là hệ thống quản lý học tập (LMS) kết hợp <strong>Mô phỏng nhập vai AI Voice thời gian thực</strong>, được thiết kế chuyên biệt cho ngành Nhà hàng, Khách sạn và Dịch vụ Ẩm thực cao cấp.
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-[14.5px] sm:text-[15px] leading-relaxed mb-6">
                Thay vì chỉ đọc tài liệu giấy hoặc video thụ động, nhân sự được trò chuyện trực tiếp với AI đóng vai các kiểu khách hàng khác nhau: từ khách sành sỏi nếm rượu vang, khách dị ứng đổi món đột xuất đến khách khiếu nại bàn tiệc.
              </p>

              {/* 3 Pain points resolved */}
              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h5 className="font-bold text-[13.5px] text-slate-900 dark:text-white">Giải quyết tỷ lệ nhảy việc 30% - 40%/năm</h5>
                    <p className="text-[12.5px] text-slate-500 dark:text-slate-400">Giúp nhân viên mới thành thạo nghiệp vụ chỉ sau 3–5 ngày thay vì 3–4 tuần kèm cặp.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h5 className="font-bold text-[13.5px] text-slate-900 dark:text-white">Giải phóng 70% thời gian của Quản lý</h5>
                    <p className="text-[12.5px] text-slate-500 dark:text-slate-400">Quản lý không phải đứng diễn kịch thủ công hàng chục giờ mỗi tuần để test nhân sự.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h5 className="font-bold text-[13.5px] text-slate-900 dark:text-white">Đồng bộ chất lượng dịch vụ mọi chi nhánh</h5>
                    <p className="text-[12.5px] text-slate-500 dark:text-slate-400">Đảm bảo mọi nhân viên ở mọi ca trực đều tuân thủ 100% quy chuẩn SOP thương hiệu.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right illustration cards with React Bits SpotlightCard */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 lg:mt-0">
              <SpotlightCard className="p-5 sm:p-6 shadow-xs flex flex-col justify-between" spotlightColor="rgba(59, 130, 246, 0.16)">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3.5 sm:mb-4">
                  <Mic className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1">AI Voice Persona</h4>
                  <p className="text-[12.5px] sm:text-[13px] text-slate-500 dark:text-slate-400">16+ kịch bản mô phỏng khách thật bằng giọng nói thời gian thực.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-5 sm:p-6 shadow-xs flex flex-col justify-between" spotlightColor="rgba(16, 185, 129, 0.16)">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3.5 sm:mb-4">
                  <Award className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1">Chấm điểm Rubric</h4>
                  <p className="text-[12.5px] sm:text-[13px] text-slate-500 dark:text-slate-400">Đo lường thời gian phản xạ dưới 3s, ngữ điệu và từ khóa SOP.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-5 sm:p-6 shadow-xs flex flex-col justify-between" spotlightColor="rgba(99, 102, 241, 0.16)">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-3.5 sm:mb-4">
                  <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1">Thư viện SOP 5★</h4>
                  <p className="text-[12.5px] sm:text-[13px] text-slate-500 dark:text-slate-400">Giáo trình chuẩn hóa Sommelier, Tasting Menu và nghi thức bàn tiệc.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-5 sm:p-6 shadow-xs flex flex-col justify-between" spotlightColor="rgba(245, 158, 11, 0.16)">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-900 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3.5 sm:mb-4">
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1">Báo cáo ROI</h4>
                  <p className="text-[12.5px] sm:text-[13px] text-slate-500 dark:text-slate-400">Thống kê tỷ lệ tuân thủ, tăng doanh thu bán kèm rượu +26.4%.</p>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION: TÍNH NĂNG CỐT LÕI (WHAT ROLLY DOES) */}
      <section id="features" className="py-16 sm:py-24 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900/60">
              TÍNH NĂNG ĐỘT PHÁ
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-4">
              Rolly làm được gì cho doanh nghiệp của bạn?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-[14px] sm:text-[15px]">
              Tất cả công cụ bạn cần để đào tạo, kiểm định và nâng tầm đội ngũ phục vụ bàn tiệc đạt chuẩn Michelin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Feature 1 with React Bits SpotlightCard */}
            <SpotlightCard spotlightColor="rgba(59, 130, 246, 0.18)" className="p-6 sm:p-7 shadow-xs hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-xs">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">1. Luyện đối thoại AI Voice trực tiếp</h3>
              <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-relaxed mb-4">
                Học viên chỉ cần đeo tai nghe và nói. AI Voice phản hồi tức thì với ngữ điệu tự nhiên, ngắt lời nếu nhân viên nói ấp úng hoặc sai quy trình.
              </p>
              <ul className="space-y-2 text-[12.5px] text-slate-700 dark:text-slate-300 font-medium">
                <li className="flex items-center gap-2">✓ Giả lập khách khó tính, sành rượu, say xỉn</li>
                <li className="flex items-center gap-2">✓ Tùy chỉnh mức độ khó từ Basic đến VVIP Master</li>
              </ul>
            </SpotlightCard>

            {/* Feature 2 with React Bits SpotlightCard */}
            <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.18)" className="p-6 sm:p-7 shadow-xs hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-xs">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">2. Chấm điểm Rubric &amp; Phản xạ tự động</h3>
              <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-relaxed mb-4">
                Hệ thống AI phân tích 3 chỉ số cốt lõi: Ngữ điệu giọng nói (Tone of Voice), Độ chuẩn xác từ ngữ SOP và Thời gian phản xạ dưới 3 giây.
              </p>
              <ul className="space-y-2 text-[12.5px] text-slate-700 dark:text-slate-300 font-medium">
                <li className="flex items-center gap-2">✓ Bảng điểm chi tiết từng câu thoại</li>
                <li className="flex items-center gap-2">✓ Gợi ý câu trả lời chuẩn xác để học viên rút kinh nghiệm</li>
              </ul>
            </SpotlightCard>

            {/* Feature 3 with React Bits SpotlightCard */}
            <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.18)" className="p-6 sm:p-7 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-xs">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">3. Quản lý chi nhánh &amp; Bảo mật SOP</h3>
              <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-relaxed mb-4">
                Chủ nhà hàng có toàn quyền tải lên tài liệu thực đơn riêng, cách ly bảo mật theo từng thương hiệu thông qua Row-Level Security (RLS).
              </p>
              <ul className="space-y-2 text-[12.5px] text-slate-700 dark:text-slate-300 font-medium">
                <li className="flex items-center gap-2">✓ Theo dõi tiến độ học viên theo thời gian thực</li>
                <li className="flex items-center gap-2">✓ Báo cáo cảnh báo điểm yếu cần củng cố</li>
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 5. SECTION: QUY TRÌNH 3 BƯỚC HOẠT ĐỘNG */}
      <section id="workflow" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900/60">
              LỘ TRÌNH ĐÀO TẠO
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-4">
              Quy trình học tập 3 bước tinh gọn
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-[14px] sm:text-[15px]">
              Dễ dàng áp dụng ngay cho nhân viên mới mà không cần đào tạo sử dụng phức tạp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Step 1 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs relative">
              <span className="text-5xl font-black text-blue-100 dark:text-slate-800 absolute top-4 right-4 select-none">01</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center mb-4">
                1
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2">Học lý thuyết &amp; SOP</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Học viên xem tài liệu video hoặc PDF về quy chuẩn chiết vang, nghi thức tiếp đón VIP và quy trình xử lý dị ứng.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs relative">
              <span className="text-5xl font-black text-blue-100 dark:text-slate-800 absolute top-4 right-4 select-none">02</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center mb-4">
                2
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2">Thực chiến với AI Voice</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Vào phòng nhập vai, nói chuyện trực tiếp với AI để giải quyết tình huống bàn tiệc trong vòng 5–10 phút.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs relative">
              <span className="text-5xl font-black text-blue-100 dark:text-slate-800 absolute top-4 right-4 select-none">03</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center mb-4">
                3
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2">Nhận điểm &amp; Thăng cấp</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Hệ thống tự động chấm điểm, lưu lại lịch sử, nâng hạng từ nhân viên Junior lên Sommelier Level 2 chuyên nghiệp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION: HAI CỔNG RIÊNG BIỆT (DUAL-PORTAL) */}
      <section id="dual-portal" className="py-16 sm:py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900/60">
              HỆ SINH THÁI 2 CỔNG
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-4">
              Giao diện tối ưu cho từng vai trò
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-[14px] sm:text-[15px]">
              Tách biệt hoàn toàn trải nghiệm giữa nhân sự học tập và ban quản trị nhà hàng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Employee Portal Card */}
            <div className="bg-blue-50/50 dark:bg-blue-950/30 rounded-3xl p-6 sm:p-8 border border-blue-100 dark:border-blue-900/50 flex flex-col justify-between transition-colors">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-xs">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Cổng Học Viên / Nhân Sự</h3>
                <p className="text-slate-600 dark:text-slate-400 text-[14px] mb-6 leading-relaxed">
                  Dành cho Sommelier, Bartender, Trưởng ca và Phục vụ bàn tiệc rèn luyện hàng ngày trên điện thoại hoặc máy tính.
                </p>
                <ul className="space-y-3 text-[13px] text-slate-700 dark:text-slate-300 font-medium mb-8">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Kho 18 bài học SOP đa phương tiện trực quan</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Phòng luyện AI Voice 16 kịch bản phân cấp độ</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Lộ trình thăng tiến cấp bậc &amp; Kỷ lục điểm cá nhân</span>
                  </li>
                </ul>
              </div>
              <Link href={APP_ROUTES.COURSES} className="w-full">
                <SakugaButton variant="secondary" className="w-full text-center">
                  Khám phá Cổng Học viên
                </SakugaButton>
              </Link>
            </div>

            {/* Client Portal Card */}
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-colors">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center mb-5 shadow-xs">
                  <Building2 className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Cổng Quản Trị / Doanh Nghiệp</h3>
                <p className="text-slate-600 dark:text-slate-400 text-[14px] mb-6 leading-relaxed">
                  Dành cho Giám đốc F&amp;B, Quản lý nhà hàng và Trưởng bộ phận đào tạo giám sát chất lượng toàn diện.
                </p>
                <ul className="space-y-3 text-[13px] text-slate-700 dark:text-slate-300 font-medium mb-8">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-900 dark:text-blue-400" />
                    <span>Bảng điều hành đo lường tỷ lệ tuân thủ SOP (94.6%)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-900 dark:text-blue-400" />
                    <span>Quản lý hồ sơ, cấp bậc của 24+ nhân sự</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-900 dark:text-blue-400" />
                    <span>Tải lên SOP độc quyền &amp; Tùy chỉnh prompt kịch bản AI</span>
                  </li>
                </ul>
              </div>
              <Link href={APP_ROUTES.CLIENT_DASHBOARD} className="w-full">
                <SakugaButton variant="primary" className="w-full text-center">
                  Khám phá Cổng Quản lý
                </SakugaButton>
              </Link>
            </div>
          </div>

          {/* Interactive Activity Feed Showcase with Pin UI LiquidTabs */}
          <div className="mt-14 bg-slate-50 dark:bg-slate-900/50 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 transition-colors">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900/60">
                  CẬP NHẬT THỜI GIAN THỰC
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Theo dõi mọi tiến độ &amp; đánh giá tức thì
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-[14px] leading-relaxed">
                  Mọi kết quả luyện tập AI Voice, nhận xét của Quản lý và cập nhật SOP mới đều được đồng bộ tức thì qua trung tâm thông báo trực quan.
                </p>
              </div>
              <div className="lg:col-span-7 flex justify-center w-full min-w-0 overflow-hidden">
                <div className="w-full max-w-md min-w-0">
                  <LiquidTabs rows={4} corner={24} theme={isDark ? "dark" : "light"} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CTA SECTION */}
      <section className="py-16 sm:py-20 bg-blue-600 dark:bg-blue-700 text-white relative overflow-hidden transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Sẵn sàng nâng tầm dịch vụ nhà hàng chuẩn 5 sao?
          </h2>
          <p className="text-blue-100 text-[15px] sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Bắt đầu trải nghiệm ngay hôm nay để tạo ra đội ngũ nhân sự tự tin, phản xạ sắc bén và am hiểu sâu sắc quy chuẩn phục vụ.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none mx-auto">
            <Link href={APP_ROUTES.REGISTER} className="w-full sm:w-auto">
              <SakugaButton variant="secondary" className="w-full justify-center text-center">
                Đăng ký tài khoản miễn phí
              </SakugaButton>
            </Link>
            <Link href={APP_ROUTES.COURSES} className="w-full sm:w-auto">
              <SakugaButton variant="primary" className="w-full justify-center text-center">
                Xem danh mục bài giảng
              </SakugaButton>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 border-t border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            {/* Col 1: Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                  R
                </div>
                <span className="text-xl font-extrabold text-white">Rolly LMS</span>
              </div>
              <p className="text-[13px] text-slate-400 max-w-sm leading-relaxed mb-4">
                Hệ thống đào tạo &amp; đánh giá nhân sự F&amp;B bằng AI Voice thời gian thực. Giải pháp chuyển đổi số đào tạo chuẩn mực Michelin cho nhà hàng và khách sạn.
              </p>
              <div className="text-[12px] text-slate-500">
                Chi nhánh The Landmark • Trụ sở chính TP. Hồ Chí Minh
              </div>
            </div>

            {/* Col 2: Navigation */}
            <div>
              <h5 className="text-[12px] font-bold text-white uppercase tracking-wider mb-3">Học Viên</h5>
              <ul className="space-y-2 text-[13px]">
                <li><Link href={APP_ROUTES.COURSES} className="hover:text-white transition">Kho khóa học SOP</Link></li>
                <li><Link href={APP_ROUTES.ROLEPLAY} className="hover:text-white transition">Kịch bản Role-play AI</Link></li>
                <li><Link href={APP_ROUTES.LOGIN} className="hover:text-white transition">Đăng nhập tài khoản</Link></li>
                <li><Link href={APP_ROUTES.REGISTER} className="hover:text-white transition">Đăng ký mới</Link></li>
              </ul>
            </div>

            {/* Col 3: Enterprise */}
            <div>
              <h5 className="text-[12px] font-bold text-white uppercase tracking-wider mb-3">Doanh Nghiệp</h5>
              <ul className="space-y-2 text-[13px]">
                <li><Link href={APP_ROUTES.CLIENT_DASHBOARD} className="hover:text-white transition">Bảng điều hành chi nhánh</Link></li>
                <li><Link href={APP_ROUTES.CLIENT_EMPLOYEES} className="hover:text-white transition">Quản lý 24 nhân sự</Link></li>
                <li><Link href={APP_ROUTES.CLIENT_SOP} className="hover:text-white transition">Kho tài liệu SOP nội bộ</Link></li>
                <li><Link href={APP_ROUTES.CLIENT_REPORTS} className="hover:text-white transition">Báo cáo phân tích hiệu suất</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[12px] text-slate-500 gap-3">
            <p>© 2026 Rolly LMS Platform • Bản quyền thuộc về Đội ngũ Rolly Project</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-slate-400 transition">Điều khoản sử dụng</a>
              <a href="#" className="hover:text-slate-400 transition">Chính sách bảo mật</a>
              <a href="#" className="hover:text-slate-400 transition">Hỗ trợ kỹ thuật</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
