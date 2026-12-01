"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Mail,
  MapPin,
  Mic,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const certificates = [
  {
    code: "CERT-FNB-01",
    title: "Nghi thức Đón tiếp & Tiễn khách VVIP",
    date: "12/09/2024",
    score: "94/100",
  },
  {
    code: "CERT-FNB-02",
    title: "An toàn Dị ứng Thực phẩm & Đổi món Khẩn cấp",
    date: "04/10/2024",
    score: "92/100",
  },
  {
    code: "CERT-WINE-04",
    title: "Phục vụ Rượu vang Cổ điển & Xử lý Nút bần TCA",
    date: "24/10/2024",
    score: "88/100",
  },
];

const competencyBars = [
  { label: "Tuân thủ quy chuẩn SOP", value: 92 },
  { label: "Kiểm soát cảm xúc & Kính ngữ", value: 90 },
  { label: "Kiến thức Rượu vang & Thực đơn", value: 88 },
  { label: "Tốc độ phản xạ (< 3 giây)", value: 84 },
];

export default function EmployeeProfilePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".gsap-prof-card", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb="Hồ sơ cá nhân" />

      {/* Top Profile Banner */}
      <SpotlightCard
        spotlightColor="rgba(245, 158, 11, 0.14)"
        className="gsap-prof-card p-6 sm:p-8 shadow-2xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-white flex items-center justify-center text-2xl font-black shadow-md shadow-amber-600/20 shrink-0">
              NHL
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  Sommelier Level 2
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Đang hoạt động
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Nguyễn Hoàng Long
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  The Landmark Dining • Chi nhánh TP.HCM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  long.nguyen@landmarkdining.vn
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  0908 ••• 412
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={APP_ROUTES.EMPLOYEE_HISTORY}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-500/50 text-[13px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 transition"
            >
              <TrendingUp className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Xem lịch sử đánh giá</span>
            </Link>
            <Link
              href={APP_ROUTES.ROLEPLAY}
              className="min-h-[42px] px-4 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:text-slate-950 inline-flex items-center gap-2 transition"
            >
              <Mic className="w-4 h-4" />
              <span>Luyện tập Role-play</span>
            </Link>
          </div>
        </div>
      </SpotlightCard>

      {/* Metrics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="gsap-prof-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            TIẾN ĐỘ LỘ TRÌNH LEVEL 2
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">68%</div>
          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-2.5">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600 w-[68%]" />
          </div>
        </div>

        <div className="gsap-prof-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            TÀI LIỆU SOP ĐÃ HOÀN THÀNH
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            16 <span className="text-sm font-semibold text-slate-500">/ 20 tài liệu</span>
          </div>
          <div className="text-[12px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            Đạt chuẩn kỳ kiểm tra tuần
          </div>
        </div>

        <div className="gsap-prof-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            XẾP HẠNG HIỆN TẠI
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Haute Silver
          </div>
          <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">
            Điểm Role-play TB: 89.3 / 100
          </div>
        </div>
      </div>

      {/* Competency & Certificates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="gsap-prof-card lg:col-span-6 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
          <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">
            Hồ sơ năng lực cá nhân
          </h2>
          <div className="space-y-4">
            {competencyBars.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {item.label}
                  </span>
                  <span className="font-bold text-amber-700 dark:text-amber-400">
                    {item.value}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gsap-prof-card lg:col-span-6 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Chứng chỉ SOP đã đạt</span>
            </h2>
            <span className="text-[12px] font-semibold text-slate-500">
              {certificates.length} chứng chỉ
            </span>
          </div>

          <div className="space-y-3">
            {certificates.map((cert) => (
              <div
                key={cert.code}
                className="p-4 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    {cert.code} • {cert.date}
                  </div>
                  <div className="text-[13.5px] font-bold text-slate-900 dark:text-white truncate mt-0.5">
                    {cert.title}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[12px] font-bold inline-flex items-center gap-1 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {cert.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
