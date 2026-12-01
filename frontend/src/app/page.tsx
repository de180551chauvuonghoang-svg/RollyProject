"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { 
  Check, 
  Menu,
  X,
  ArrowRight
} from "lucide-react";
import { RollyLogo } from "@/components/common/RollyLogo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { LandingFooter } from "@/components/common/LandingFooter";
import { LiquidTabs } from "@/components/pinui";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { DecryptedText } from "@/components/reactbits/DecryptedText";

export default function GuestHomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(() => {
    gsap.from(".gsap-hero-title", {
      y: 28,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
    });
    gsap.from(".gsap-hero-subtitle", {
      y: 20,
      opacity: 0,
      duration: 0.75,
      delay: 0.15,
      ease: "power3.out",
    });
    gsap.from(".gsap-hero-mockup", {
      y: 32,
      opacity: 0,
      duration: 0.95,
      delay: 0.3,
      ease: "power3.out",
    });
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div className="min-h-screen bg-[#eaedf2] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-amber-100 dark:selection:bg-amber-900 selection:text-amber-800 dark:selection:text-amber-200 transition-colors duration-200">
      
      {/* 1. TOP NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#eaedf2]/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-300/60 dark:border-slate-800 transition-colors">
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
                className="min-h-[40px] px-5 py-2 rounded-xl text-[13px] font-bold tracking-wide flex items-center justify-center transition-all duration-200 active:scale-[0.98] bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 dark:border-amber-300/40 dark:shadow-md dark:shadow-amber-500/25"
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
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-[14px] font-bold tracking-wide flex items-center justify-center transition-all duration-200 active:scale-[0.98] bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 dark:border-amber-300/40 dark:shadow-md dark:shadow-amber-500/25"
              >
                Đăng nhập
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#e1e5ec] via-[#eaedf2] to-[#eaedf2] dark:from-slate-900/60 dark:via-slate-950 dark:to-slate-950 transition-colors">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-100/20 via-slate-300/15 to-transparent dark:from-amber-500/5 dark:via-slate-900/5 dark:to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            {/* Main Headline */}
            <h1 className="gsap-hero-title font-sans text-2xl sm:text-4xl lg:text-[52px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.2] mb-5 sm:mb-6">
              Chuẩn hóa phong thái phục vụ 5 sao cùng <span className="text-amber-600 dark:text-amber-400">Hệ thống Đào tạo Rolly LMS</span>
            </h1>

            {/* Subtitle */}
            <p className="gsap-hero-subtitle text-[14px] sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6 sm:mb-8 max-w-2xl mx-auto">
              Rolly giúp các nhà hàng, khách sạn và chuỗi F&amp;B chuẩn hóa giáo trình SOP, đào tạo nhân viên bài bản và đánh giá năng lực định kỳ, cắt giảm 70% thời gian đào tạo thủ công.
            </p>

            {/* Quick Proof Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 mt-4 text-[12px] sm:text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
                <span>Truy cập trực tiếp trên trình duyệt</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
                <span>Giáo trình song ngữ Việt &amp; Anh</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
                <span>Quản lý phân quyền nhiều chi nhánh</span>
              </div>
            </div>
          </div>

          {/* Classic Simple LMS Preview Card */}
          <div className="gsap-hero-mockup max-w-4xl mx-auto rounded-xl border border-slate-300/80 dark:border-slate-800 bg-[#f6f7f9] dark:bg-slate-900 shadow-lg dark:shadow-slate-950/50 overflow-hidden transition-colors">
            {/* Classic LMS Course Header Bar */}
            <div className="bg-slate-100 dark:bg-slate-800/90 px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  MÃ KHÓA HỌC: SOP-FD-01
                </div>
                <div className="text-[13.5px] sm:text-[14.5px] font-bold text-slate-900 dark:text-white truncate">
                  Nghiệp vụ Phục vụ Rượu vang &amp; Bàn tiệc 5 Sao
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-[12px] font-semibold text-slate-600 dark:text-slate-300">
                  Tiến độ: <span className="text-slate-900 dark:text-white font-bold">2/4 Bài</span> (50%)
                </div>
                <div className="w-24 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div className="w-1/2 h-full bg-amber-500 rounded-full" />
                </div>
              </div>
            </div>

            {/* Classic 2-Column LMS Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
              {/* Left Column: Traditional Curriculum List */}
              <div className="md:col-span-5 bg-slate-50/70 dark:bg-slate-900/50 p-4 sm:p-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Nội dung khóa học
                </div>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-semibold text-slate-800 dark:text-slate-200 truncate">
                        1. Nghi thức đón tiếp &amp; xếp bàn
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">15 phút • Tài liệu SOP</div>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-900 shrink-0">
                      Hoàn thành
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700/60 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-slate-900 dark:text-white truncate">
                        2. Kiểm soát nhiệt độ vang Burgundy
                      </div>
                      <div className="text-[11px] text-amber-800 dark:text-amber-300 mt-0.5">20 phút • Bài giảng &amp; Quiz</div>
                    </div>
                    <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-700 shrink-0">
                      Đang học
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 opacity-75">
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-medium text-slate-700 dark:text-slate-300 truncate">
                        3. Xử lý khiếu nại &amp; dị ứng thực phẩm
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">25 phút • Tình huống</div>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                      Chưa mở
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 opacity-75">
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-medium text-slate-700 dark:text-slate-300 truncate">
                        4. Bài kiểm tra tổng hợp cuối khóa
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">30 phút • Đánh giá đạt chuẩn</div>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                      Chưa mở
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Classic Lesson Content & Multiple-Choice Check */}
              <div className="md:col-span-7 p-4 sm:p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                    Bài 2 • Nội dung trọng tâm
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Quy chuẩn nhiệt độ phục vụ vang đỏ Burgundy Grand Cru
                  </h4>
                  <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed pb-4 border-b border-slate-200 dark:border-slate-800">
                    Nhiệt độ tiêu chuẩn khi phục vụ vang đỏ Burgundy là <strong>15°C – 16°C</strong>. Khi rượu bị ấm hơn mức chuẩn, hơi cồn bốc mạnh sẽ lấn át hương quả đỏ tự nhiên và làm giảm trải nghiệm của thực khách.
                  </p>
                </div>

                {/* Classic Quiz Check */}
                <div className="space-y-2.5">
                  <div className="text-[12.5px] font-bold text-slate-800 dark:text-slate-200">
                    Câu hỏi kiểm tra nhanh: Khi khách phản ánh chai vang hơi ấm, nhân viên cần xử lý bước đầu như thế nào?
                  </div>

                  <div className="space-y-2 text-[12.5px]">
                    <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full border border-slate-400 dark:border-slate-500 shrink-0" />
                      <span>A. Giải thích với khách rằng nhiệt độ phòng hiện tại là bình thường.</span>
                    </div>
                    <div className="p-2.5 rounded-lg border border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full border-4 border-emerald-600 dark:border-emerald-400 bg-white shrink-0" />
                      <span>B. Xin lỗi lịch sự, mang xô đá ướp lạnh hạ về 15°C trong 3 phút hoặc đề nghị đổi chai chuẩn nhiệt độ.</span>
                    </div>
                    <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full border border-slate-400 dark:border-slate-500 shrink-0" />
                      <span>C. Đề nghị khách thêm đá viên trực tiếp vào ly rượu vang.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[12px]">
                  <span className="text-slate-500 dark:text-slate-400">
                    Trạng thái đánh giá: <strong className="text-emerald-700 dark:text-emerald-400">Đạt chuẩn SOP</strong>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded border border-slate-200 dark:border-slate-700">
                    Điểm bài kiểm tra: 92 / 100
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: ROLLY LÀ GÌ? */}
      <section id="about" className="py-16 sm:py-24 bg-[#e3e7ee] dark:bg-slate-900/40 border-y border-slate-300/70 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-700 dark:text-amber-400 mb-2.5">
                VỀ NỀN TẢNG ROLLY
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-5">
                Rolly là gì? Giải pháp chuẩn hóa đào tạo nhân sự F&amp;B
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-[14.5px] sm:text-[15px] leading-relaxed mb-4">
                <strong>Rolly</strong> là hệ thống quản lý học tập (LMS) chuyên biệt cho ngành Nhà hàng, Khách sạn và Dịch vụ Ẩm thực cao cấp, giúp số hóa toàn bộ tài liệu SOP và quy trình kiểm tra năng lực.
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-[14.5px] sm:text-[15px] leading-relaxed mb-6">
                Thay vì đào tạo thủ công rời rạc bằng tài liệu giấy, nhân viên được học theo lộ trình bài bản và kiểm tra xử lý tình huống thực tế như tiếp đón VIP, tư vấn rượu vang và giải quyết khiếu nại bàn tiệc.
              </p>

              {/* 3 Pain points resolved - Classic Clean List */}
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl overflow-hidden">
                <div className="p-4">
                  <h5 className="font-bold text-[13.5px] text-slate-900 dark:text-white mb-0.5">
                    01. Giảm tỷ lệ nhảy việc 30% – 40%/năm
                  </h5>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
                    Giúp nhân viên mới nắm vững quy trình phục vụ chỉ sau 3–5 ngày thay vì 3–4 tuần kèm cặp thủ công.
                  </p>
                </div>

                <div className="p-4">
                  <h5 className="font-bold text-[13.5px] text-slate-900 dark:text-white mb-0.5">
                    02. Tiết kiệm 70% thời gian của Quản lý
                  </h5>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
                    Quản lý không phải trực tiếp kiểm tra miệng từng nhân viên mới hàng chục giờ mỗi tuần.
                  </p>
                </div>

                <div className="p-4">
                  <h5 className="font-bold text-[13.5px] text-slate-900 dark:text-white mb-0.5">
                    03. Đồng bộ chất lượng mọi chi nhánh
                  </h5>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
                    Đảm bảo mọi nhân sự ở mọi ca trực đều tuân thủ thống nhất 100% quy chuẩn SOP thương hiệu.
                  </p>
                </div>
              </div>
            </div>

            {/* Right classic structured summary grid with React Bits SpotlightCard (no AI icons) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 lg:mt-0">
              <SpotlightCard className="p-6 shadow-2xs flex flex-col justify-between" spotlightColor="rgba(245, 158, 11, 0.12)">
                <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mb-3">16+</div>
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white mb-1">Kịch bản Thực hành</h4>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400">Hệ thống tình huống sát thực tế tại nhà hàng từ cơ bản đến VIP.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6 shadow-2xs flex flex-col justify-between" spotlightColor="rgba(245, 158, 11, 0.12)">
                <div className="text-2xl font-black text-slate-900 dark:text-white mb-3">Rubric</div>
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white mb-1">Chấm điểm Tiêu chuẩn</h4>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400">Đánh giá minh bạch dựa trên tốc độ phản xạ, thái độ và từ khóa SOP.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6 shadow-2xs flex flex-col justify-between" spotlightColor="rgba(245, 158, 11, 0.12)">
                <div className="text-2xl font-black text-slate-900 dark:text-white mb-3">18+</div>
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white mb-1">Thư viện SOP 5★</h4>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400">Giáo trình chuẩn hóa Sommelier, Tasting Menu và nghi thức bàn tiệc.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6 shadow-2xs flex flex-col justify-between" spotlightColor="rgba(245, 158, 11, 0.12)">
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mb-3">+26.4%</div>
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white mb-1">Hiệu quả Doanh thu</h4>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400">Thống kê tỷ lệ tuân thủ và mức tăng trưởng doanh thu bán kèm.</p>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION: TÍNH NĂNG CỐT LÕI (WHAT ROLLY DOES) */}
      <section id="features" className="py-16 sm:py-24 bg-[#eaedf2] dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-700 dark:text-amber-400 mb-2">
              TÍNH NĂNG CỐT LÕI
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Rolly làm được gì cho doanh nghiệp của bạn?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-[14px] sm:text-[15px]">
              Tất cả công cụ quản lý học tập cần thiết để đào tạo, kiểm định và nâng tầm đội ngũ phục vụ bàn tiệc.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Feature 1 */}
            <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.14)" className="p-6 sm:p-7 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition">
              <div className="text-xs font-extrabold tracking-widest uppercase text-amber-600 dark:text-amber-400 mb-3">
                PHÂN HỆ 01
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">1. Kho bài giảng &amp; Thực hành tình huống</h3>
              <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-relaxed mb-4">
                Học viên tiếp cận giáo trình trực quan và luyện tập xử lý các tình huống giao tiếp tại bàn tiệc theo từng cấp độ nghiệp vụ.
              </p>
              <ul className="space-y-1.5 text-[12.5px] text-slate-700 dark:text-slate-300 font-medium border-t border-slate-100 dark:border-slate-800 pt-3">
                <li>• Tình huống tiếp đón khách sành rượu &amp; VVIP</li>
                <li>• Tùy chỉnh mức độ khó từ Cơ bản đến Nâng cao</li>
              </ul>
            </SpotlightCard>

            {/* Feature 2 */}
            <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.14)" className="p-6 sm:p-7 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition">
              <div className="text-xs font-extrabold tracking-widest uppercase text-amber-600 dark:text-amber-400 mb-3">
                PHÂN HỆ 02
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">2. Đánh giá Rubric &amp; Chấm điểm tự động</h3>
              <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-relaxed mb-4">
                Hệ thống phân tích 3 tiêu chí cốt lõi: Thái độ kính ngữ, Độ chính xác quy trình SOP và Thời gian phản hồi chuẩn.
              </p>
              <ul className="space-y-1.5 text-[12.5px] text-slate-700 dark:text-slate-300 font-medium border-t border-slate-100 dark:border-slate-800 pt-3">
                <li>• Bảng điểm chi tiết theo từng bài kiểm tra</li>
                <li>• Lưu trữ lịch sử và gợi ý câu trả lời mẫu</li>
              </ul>
            </SpotlightCard>

            {/* Feature 3 */}
            <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.14)" className="p-6 sm:p-7 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition">
              <div className="text-xs font-extrabold tracking-widest uppercase text-amber-600 dark:text-amber-400 mb-3">
                PHÂN HỆ 03
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">3. Quản lý chi nhánh &amp; Bảo mật SOP</h3>
              <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-relaxed mb-4">
                Chủ nhà hàng toàn quyền tải lên tài liệu thực đơn riêng, cách ly bảo mật dữ liệu theo từng thương hiệu thông qua phân quyền RLS.
              </p>
              <ul className="space-y-1.5 text-[12.5px] text-slate-700 dark:text-slate-300 font-medium border-t border-slate-100 dark:border-slate-800 pt-3">
                <li>• Theo dõi tiến độ học tập của từng nhân sự</li>
                <li>• Báo cáo tổng hợp kỹ năng còn yếu cần bồi dưỡng</li>
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 5. SECTION: QUY TRÌNH 3 BƯỚC HOẠT ĐỘNG */}
      <section id="workflow" className="py-16 sm:py-24 bg-[#e3e7ee] dark:bg-slate-900/40 border-t border-slate-300/70 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold tracking-wider uppercase text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800/60">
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
              <span className="text-5xl font-black text-amber-100 dark:text-slate-800 absolute top-4 right-4 select-none">01</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-800/50 font-bold flex items-center justify-center mb-4">
                1
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2">Học lý thuyết &amp; SOP</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Học viên xem tài liệu video hoặc PDF về quy chuẩn chiết vang, nghi thức tiếp đón VIP và quy trình xử lý dị ứng.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs relative">
              <span className="text-5xl font-black text-amber-100 dark:text-slate-800 absolute top-4 right-4 select-none">02</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-800/50 font-bold flex items-center justify-center mb-4">
                2
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2">Thực chiến với AI Voice</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Vào phòng nhập vai, nói chuyện trực tiếp với AI để giải quyết tình huống bàn tiệc trong vòng 5–10 phút.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs relative">
              <span className="text-5xl font-black text-amber-100 dark:text-slate-800 absolute top-4 right-4 select-none">03</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-800/50 font-bold flex items-center justify-center mb-4">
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
      <section id="dual-portal" className="py-16 sm:py-24 bg-[#eaedf2] dark:bg-slate-950 border-t border-slate-300/70 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-700 dark:text-amber-400 mb-2">
              HỆ SINH THÁI 2 CỔNG
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Giao diện tối ưu cho từng vai trò
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-[14px] sm:text-[15px]">
              Tách biệt hoàn toàn trải nghiệm giữa nhân sự học tập và ban quản trị nhà hàng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Employee Portal Card */}
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-colors">
              <div>
                <div className="text-[11px] font-bold tracking-widest uppercase text-amber-700 dark:text-amber-400 mb-2">
                  PORTAL 01 • NHÂN SỰ
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Cổng Học Viên / Nhân Sự</h3>
                <p className="text-slate-600 dark:text-slate-400 text-[14px] mb-6 leading-relaxed">
                  Dành cho Sommelier, Bartender, Trưởng ca và Phục vụ bàn tiệc rèn luyện hàng ngày trên điện thoại hoặc máy tính.
                </p>
                <ul className="space-y-2.5 text-[13px] text-slate-700 dark:text-slate-300 font-medium mb-8 border-t border-slate-200 dark:border-slate-800 pt-5">
                  <li>• Kho 18 bài học SOP đa phương tiện trực quan</li>
                  <li>• Phòng thực hành 16 kịch bản phân cấp độ</li>
                  <li>• Lộ trình thăng tiến cấp bậc &amp; Kỷ lục điểm cá nhân</li>
                </ul>
              </div>
              <Link
                href={APP_ROUTES.COURSES}
                className="w-full min-h-[46px] py-3 px-5 rounded-xl text-[13.5px] font-bold tracking-wide flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-800 dark:border-slate-700 shadow-sm"
              >
                <span>Khám phá Cổng Học viên</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Client Portal Card */}
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-colors">
              <div>
                <div className="text-[11px] font-bold tracking-widest uppercase text-amber-700 dark:text-amber-400 mb-2">
                  PORTAL 02 • DOANH NGHIỆP
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Cổng Quản Trị / Doanh Nghiệp</h3>
                <p className="text-slate-600 dark:text-slate-400 text-[14px] mb-6 leading-relaxed">
                  Dành cho Giám đốc F&amp;B, Quản lý nhà hàng và Trưởng bộ phận đào tạo giám sát chất lượng toàn diện.
                </p>
                <ul className="space-y-2.5 text-[13px] text-slate-700 dark:text-slate-300 font-medium mb-8 border-t border-slate-200 dark:border-slate-800 pt-5">
                  <li>• Bảng điều hành đo lường tỷ lệ tuân thủ SOP (94.6%)</li>
                  <li>• Quản lý hồ sơ, cấp bậc của 24+ nhân sự</li>
                  <li>• Tải lên SOP độc quyền &amp; Cấu hình tiêu chí đánh giá</li>
                </ul>
              </div>
              <Link
                href={APP_ROUTES.CLIENT_DASHBOARD}
                className="w-full min-h-[46px] py-3 px-5 rounded-xl text-[13.5px] font-bold tracking-wide flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 dark:border-amber-300/40 dark:shadow-md dark:shadow-amber-500/25"
              >
                <span>Khám phá Cổng Quản lý</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Interactive Activity Feed Showcase with Pin UI LiquidTabs */}
          <div className="mt-14 bg-slate-50 dark:bg-slate-900/50 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 transition-colors">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-700 dark:text-amber-400">
                  CẬP NHẬT THỜI GIAN THỰC
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Theo dõi mọi tiến độ &amp; đánh giá tức thì
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-[14px] leading-relaxed">
                  Mọi kết quả luyện tập, nhận xét của Quản lý và cập nhật SOP mới đều được đồng bộ tức thì qua trung tâm thông báo trực quan.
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
      <section className="py-16 sm:py-20 bg-slate-900 dark:bg-slate-900/80 text-white relative overflow-hidden border-t border-slate-800 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Sẵn sàng nâng tầm dịch vụ nhà hàng chuẩn 5 sao?
          </h2>
          <p className="text-slate-300 text-[15px] sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Bắt đầu trải nghiệm ngay hôm nay để tạo ra đội ngũ nhân sự tự tin, phản xạ sắc bén và am hiểu sâu sắc quy chuẩn phục vụ.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none mx-auto">
            <Link
              href={APP_ROUTES.REGISTER}
              className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl text-[13.5px] font-bold tracking-wide flex items-center justify-center transition-all duration-200 active:scale-[0.98] bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 border border-amber-300/40 shadow-md shadow-amber-500/25"
            >
              Đăng ký tài khoản miễn phí
            </Link>
            <Link
              href={APP_ROUTES.COURSES}
              className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl text-[13.5px] font-bold tracking-wide flex items-center justify-center transition-all duration-200 active:scale-[0.98] bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
            >
              Xem danh mục bài giảng
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <LandingFooter />
    </div>
  );
}
