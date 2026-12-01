"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { RollyLogo } from "@/components/common/RollyLogo";
import { APP_ROUTES } from "@/constants/routes";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { Magnet } from "@/components/reactbits/Magnet";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail, Send, CheckCircle2, ArrowUp } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function LandingFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(
    () => {
      gsap.from(".gsap-footer-col", {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
        y: 22,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: "power2.out",
      });
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConsult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <>
      <footer
      ref={footerRef}
      className="relative bg-slate-950 text-slate-300 pt-10 pb-7 border-t border-slate-800/80 overflow-hidden"
    >
      {/* Subtle Ambient Accent */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[640px] h-[200px] bg-gradient-to-b from-amber-500/10 to-transparent blur-3xl opacity-60"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Compact Consultation Strip */}
        <SpotlightCard
          spotlightColor="rgba(245, 158, 11, 0.12)"
          className="p-4 sm:p-5 rounded-2xl !border-slate-800/90 !bg-slate-900/90 backdrop-blur-xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Chuẩn hóa nghiệp vụ đội ngũ &amp; nâng tầm trải nghiệm 5★
              </h3>
              <p className="text-[12.5px] text-slate-400 mt-0.5">
                Nhận bộ <strong className="text-amber-300">20 kịch bản Sommelier &amp; VIP Service</strong> chuẩn Michelin Guide 2026.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[380px]">
              {submitted ? (
                <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[12.5px] font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Đã nhận thông tin! Đội ngũ Rolly sẽ liên hệ trong 15 phút.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleConsult}
                  className="flex items-center gap-2 p-1 rounded-xl bg-slate-950/90 border border-slate-800 focus-within:border-amber-500/50 transition-colors"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email doanh nghiệp / quản lý..."
                    className="flex-1 bg-transparent px-3 py-2 text-[13px] text-white placeholder-slate-500 focus:outline-none min-w-0"
                  />
                  <Magnet padding={16} magnetStrength={2}>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-[12.5px] whitespace-nowrap transition cursor-pointer"
                    >
                      <span>Tư vấn</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </Magnet>
                </form>
              )}
            </div>
          </div>
        </SpotlightCard>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800/80">
          {/* Brand & Contact */}
          <div className="gsap-footer-col lg:col-span-5 space-y-3.5">
            <RollyLogo
              href="/"
              size="md"
              theme="dark"
              subtitle="HOSPITALITY EXCELLENCE • AI VOICE"
            />
            <p className="text-[13px] text-slate-400 leading-relaxed max-w-md">
              Nền tảng đào tạo &amp; đánh giá năng lực F&amp;B bằng AI Voice, chuẩn hóa quy trình phục vụ theo tiêu chuẩn nhà hàng 5 sao.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-slate-400 pt-1">
              <span>The Landmark 81, TP.HCM</span>
              <span className="text-slate-700">•</span>
              <a
                href="tel:19006868"
                className="inline-flex items-center gap-1.5 hover:text-amber-400 transition"
              >
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>1900 6868</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href="mailto:contact@rollylms.com"
                className="inline-flex items-center gap-1.5 hover:text-amber-400 transition"
              >
                <Mail className="w-3.5 h-3.5 text-amber-500" />
                <span>contact@rollylms.com</span>
              </a>
            </div>
          </div>

          {/* Học viên */}
          <div className="gsap-footer-col lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-amber-400 mb-3">
              Học Viên &amp; Luyện Tập
            </h4>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link href={APP_ROUTES.COURSES} className="text-slate-400 hover:text-amber-200 transition">
                  Kho khóa học SOP 5 Sao
                </Link>
              </li>
              <li>
                <Link href={APP_ROUTES.ROLEPLAY} className="text-slate-400 hover:text-amber-200 transition">
                  Kịch bản Role-play AI Voice
                </Link>
              </li>
              <li>
                <Link href={APP_ROUTES.LOGIN} className="text-slate-400 hover:text-amber-200 transition">
                  Đăng nhập Cổng Học viên
                </Link>
              </li>
              <li>
                <Link href={APP_ROUTES.REGISTER} className="text-slate-400 hover:text-amber-200 transition">
                  Đăng ký tài khoản
                </Link>
              </li>
            </ul>
          </div>

          {/* Doanh nghiệp */}
          <div className="gsap-footer-col lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-amber-400 mb-3">
              Doanh Nghiệp
            </h4>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link href={APP_ROUTES.CLIENT_DASHBOARD} className="text-slate-400 hover:text-amber-200 transition">
                  Tổng quan chi nhánh
                </Link>
              </li>
              <li>
                <Link href={APP_ROUTES.CLIENT_EMPLOYEES} className="text-slate-400 hover:text-amber-200 transition">
                  Quản lý nhân sự
                </Link>
              </li>
              <li>
                <Link href={APP_ROUTES.CLIENT_SOP} className="text-slate-400 hover:text-amber-200 transition">
                  Kho SOP nhà hàng
                </Link>
              </li>
              <li>
                <Link href={APP_ROUTES.CLIENT_REPORTS} className="text-slate-400 hover:text-amber-200 transition">
                  Báo cáo &amp; Phân tích
                </Link>
              </li>
            </ul>
          </div>

          {/* Tiêu chuẩn */}
          <div className="gsap-footer-col lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-amber-400 mb-3">
              Tiêu Chuẩn
            </h4>
            <div className="space-y-2 text-[12px] text-slate-400">
              <div className="px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-white">Michelin SOP</div>
                <div className="text-[11px] text-slate-400">Chuẩn bàn tiệc 5★</div>
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-white">ISO 27001</div>
                <div className="text-[11px] text-slate-400">Mã hóa dữ liệu AES-256</div>
              </div>
            </div>
          </div>
        </div>

        {/* Single-line Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[12px] text-slate-500 gap-3">
          <p>© 2026 Rolly LMS Inc. Bảo lưu mọi quyền.</p>

          <div className="flex items-center gap-5 whitespace-nowrap">
            <a href="#" className="hover:text-amber-400 transition">Điều khoản</a>
            <a href="#" className="hover:text-amber-400 transition">Bảo mật</a>
            <a href="#" className="hover:text-amber-400 transition">Hỗ trợ 24/7</a>
          </div>
        </div>
      </div>
    </footer>

      {/* Floating Scroll-to-Top Button following the viewport */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Cuộn lên đầu trang"
        className={`fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-slate-900/85 dark:bg-slate-800/90 backdrop-blur-md border border-slate-700/80 hover:border-amber-500/70 text-slate-200 hover:text-amber-300 shadow-lg shadow-slate-950/30 flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showScrollTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </>
  );
}
