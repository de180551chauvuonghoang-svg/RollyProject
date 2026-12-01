"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { RollyLogo } from "@/components/common/RollyLogo";
import { APP_ROUTES } from "@/constants/routes";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { DecryptedText } from "@/components/reactbits/DecryptedText";
import { Magnet } from "@/components/reactbits/Magnet";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Send,
  CheckCircle2,
  Globe,
  ArrowUp,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function LandingFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".gsap-footer-col", {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
        y: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from(".gsap-footer-banner", {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-slate-950 text-slate-300 pt-16 sm:pt-20 pb-12 border-t border-slate-800/80 overflow-hidden"
    >
      {/* Ambient Lighting Gradients */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[350px] bg-gradient-to-b from-blue-600/15 via-amber-500/10 to-transparent blur-3xl opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 right-0 w-[400px] h-[300px] bg-gradient-to-tl from-amber-500/10 via-blue-900/10 to-transparent blur-2xl opacity-60"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top VIP Concierge / Newsletter Card */}
        <div className="gsap-footer-banner mb-14 sm:mb-16">
          <SpotlightCard
            spotlightColor="rgba(245, 158, 11, 0.15)"
            className="p-6 sm:p-8 rounded-3xl !border-slate-800/90 !bg-slate-900/95 backdrop-blur-xl shadow-2xl relative overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold tracking-wide uppercase mb-3">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <ShinyText text="Dịch vụ Tư vấn Triển khai F&B 5★" speed={4} className="text-amber-200" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug mb-2">
                  Chuẩn hóa nghiệp vụ đội ngũ &amp; tăng tốc doanh thu nhà hàng
                </h3>
                <p className="text-[13.5px] text-slate-300 leading-relaxed">
                  Đăng ký nhận bộ tài liệu <strong className="text-amber-200">20 Kịch bản Xử lý Tình huống Sommelier &amp; VIP Service</strong> chuẩn Michelin Guide 2026.
                </p>
              </div>

              {/* Quick Consultation Form */}
              <div className="flex-1 max-w-md w-full">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Cảm ơn quý khách! Đội ngũ Rolly Concierge sẽ liên hệ tư vấn trong 15 phút.");
                  }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-1.5 rounded-2xl bg-slate-950/90 border border-slate-800 focus-within:border-amber-500/50 transition-colors shadow-inner"
                >
                  <input
                    type="email"
                    required
                    placeholder="Nhập email doanh nghiệp / quản lý..."
                    className="flex-1 bg-transparent px-3.5 py-2.5 text-[13.5px] text-white placeholder-slate-500 focus:outline-none"
                  />
                  <Magnet padding={25} magnetStrength={3}>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-[13px] tracking-wide shadow-md transition-all whitespace-nowrap active:scale-95"
                    >
                      <span>Tư vấn ngay</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </Magnet>
                </form>
                <div className="flex items-center gap-4 mt-2.5 text-[11.5px] text-slate-500 px-1">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Bảo mật thông tin 100%
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Phản hồi trong 15 phút
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-slate-800/80">
          {/* Col 1: Brand & Identity (4 Cols) */}
          <div className="gsap-footer-col lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Brand Logo with Monogram 'R' */}
              <div className="mb-4">
                <RollyLogo
                  href="/"
                  size="lg"
                  theme="dark"
                  subtitle="HOSPITALITY EXCELLENCE • AI VOICE"
                />
              </div>

              <div className="text-[12.5px] text-amber-400/90 font-medium tracking-wide uppercase mb-3 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <DecryptedText
                  text="Tiên phong Đào tạo F&B bằng AI Voice Realtime"
                  speed={20}
                  maxIterations={10}
                  className="font-semibold text-amber-300"
                />
              </div>

              <p className="text-[13.5px] text-slate-400 leading-relaxed max-w-sm mb-5">
                Nền tảng Quản lý Học tập &amp; Đánh giá năng lực nghiệp vụ F&amp;B chuyên sâu. Tích hợp AI Voice đóng vai khách hàng thực tế, chuẩn hóa dịch vụ theo chuẩn mực khách sạn và nhà hàng 5 sao.
              </p>

              {/* Status Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-[11.5px] text-slate-300 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-semibold text-emerald-400">99.98% SLA</span>
                <span className="text-slate-500">•</span>
                <span>AI Voice Engine v2.4 Live</span>
              </div>
            </div>

            {/* Address & Hotline */}
            <div className="space-y-2.5 text-[12.5px] text-slate-400 pt-2 border-t border-slate-800/60">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Chi nhánh The Landmark 81 • Trụ sở chính TP. Hồ Chí Minh</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="tel:19006868"
                  className="flex items-center gap-2 hover:text-amber-400 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-500" />
                  <span className="font-semibold">Hotline: 1900 6868</span>
                </a>
                <span className="text-slate-600">•</span>
                <a
                  href="mailto:contact@rollylms.com"
                  className="flex items-center gap-2 hover:text-amber-400 transition"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-500" />
                  <span>contact@rollylms.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Học Viên (2.5 Cols) */}
          <div className="gsap-footer-col lg:col-span-3">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-1.5">
              <span>Học Viên &amp; Luyện Tập</span>
            </h4>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  href={APP_ROUTES.COURSES}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Kho khóa học SOP 5 Sao</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.ROLEPLAY}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Kịch bản Role-play AI Voice</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.COURSES}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Nghiệp vụ Sommelier &amp; Rượu vang</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.LOGIN}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Đăng nhập Cổng Học viên</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.REGISTER}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Đăng ký tài khoản luyện tập</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Doanh Nghiệp (2.5 Cols) */}
          <div className="gsap-footer-col lg:col-span-3">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-amber-400 mb-4">
              Doanh Nghiệp &amp; Quản Lý
            </h4>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  href={APP_ROUTES.CLIENT_DASHBOARD}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Bảng điều hành chi nhánh</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.CLIENT_EMPLOYEES}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Quản lý hồ sơ nhân sự (24 Sommelier)</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.CLIENT_SOP}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Thư viện SOP thương hiệu riêng</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.CLIENT_REPORTS}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Báo cáo Radar phân tích năng lực</span>
                </Link>
              </li>
              <li>
                <Link
                  href={APP_ROUTES.CLIENT_SETTINGS}
                  className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all text-slate-400 hover:text-amber-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>Cấu hình chuẩn đánh giá SOP</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Tiêu chuẩn & Chứng nhận (2 Cols) */}
          <div className="gsap-footer-col lg:col-span-2">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-amber-400 mb-4">
              Tiêu Chuẩn 5★
            </h4>
            <div className="space-y-3 text-[12px]">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-2 font-bold text-white mb-1">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Michelin SOP</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Bộ quy chuẩn phục vụ bàn tiệc cao cấp &amp; tư vấn ẩm thực chuẩn quốc tế.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-2 font-bold text-white mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>ISO 27001 Data</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Bảo mật giọng nói và dữ liệu SOP nội bộ với mã hóa đầu cuối AES-256.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[12px] text-slate-500 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© 2026 Rolly LMS Inc. Tất cả quyền được bảo lưu.</p>
            <span className="hidden sm:inline text-slate-700">•</span>
            <p className="text-slate-400">
              Kiến tạo chuẩn mực dịch vụ F&amp;B Việt Nam vươn tầm quốc tế.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[12.5px]">
            <a href="#" className="hover:text-amber-400 transition">Điều khoản sử dụng</a>
            <a href="#" className="hover:text-amber-400 transition">Chính sách bảo mật</a>
            <a href="#" className="hover:text-amber-400 transition">Tiêu chuẩn SOP</a>
            <a href="#" className="hover:text-amber-400 transition">Hỗ trợ kỹ thuật 24/7</a>

            {/* Scroll to Top Button */}
            <Magnet padding={20} magnetStrength={3}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Cuộn lên đầu trang"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800 text-slate-400 hover:text-amber-300 flex items-center justify-center transition-all ml-2"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </Magnet>
          </div>
        </div>
      </div>
    </footer>
  );
}
