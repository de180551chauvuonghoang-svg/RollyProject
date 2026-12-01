"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  MessageSquare,
  Award,
  Clock,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const radarMetrics = [
  { label: "Tuân thủ SOP", score: 92 },
  { label: "Kiểm soát Cảm xúc", score: 88 },
  { label: "Giải pháp Nghiệp vụ", score: 85 },
  { label: "Ngữ điệu (130 wpm)", score: 90 },
  { label: "Tốc độ Phản xạ", score: 84 },
];

export default function RoleplayFeedbackPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showManagerFeedback, setShowManagerFeedback] = useState(true);

  useGSAP(
    () => {
      gsap.from(".gsap-fb-card", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb="Báo cáo kết quả Role-play" />

      {/* Top Action & Variant Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href={APP_ROUTES.EMPLOYEE_HISTORY}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Lịch sử thực hành</span>
        </Link>

        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowManagerFeedback(false)}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition cursor-pointer ${
              !showManagerFeedback
                ? "bg-[#f6f7f9] dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Báo cáo Hệ thống
          </button>
          <button
            type="button"
            onClick={() => setShowManagerFeedback(true)}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition cursor-pointer ${
              showManagerFeedback
                ? "bg-[#f6f7f9] dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-2xs"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Kèm Nhận xét Quản lý
          </button>
        </div>
      </div>

      {/* Main Assessment Summary Banner */}
      <SpotlightCard
        spotlightColor="rgba(245, 158, 11, 0.12)"
        className="gsap-fb-card p-6 sm:p-8 shadow-2xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                SOP-FNB-04
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                ĐẠT TIÊU CHUẨN
              </span>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Xếp hạng: Haute Silver Distinction
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Xử lý Khiếu nại Vang bị chua &amp; Nhiệt độ sai
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-slate-600 dark:text-slate-400 pt-1">
              <span>Học viên: <strong className="text-slate-900 dark:text-white">Nguyễn Hoàng Long</strong> (Head Sommelier)</span>
              <span>•</span>
              <span>Khách VVIP: <strong className="text-slate-900 dark:text-white">Jean-Paul</strong></span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                04:31 (8 lượt thoại)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
            <div className="text-left lg:text-right">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                ĐIỂM TỔNG HỢP
              </div>
              <div className="text-3xl sm:text-4xl font-black text-amber-600 dark:text-amber-400">
                88 <span className="text-base font-semibold text-slate-400">/ 100</span>
              </div>
            </div>
            <Link
              href={APP_ROUTES.EMPLOYEE_ROLEPLAY_SESSION}
              className="min-h-[42px] px-4 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center gap-2 shadow-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Luyện tập lại</span>
            </Link>
          </div>
        </div>
      </SpotlightCard>

      {/* Radar Chart + Pillar Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Clean SVG Radar Chart */}
        <div className="gsap-fb-card lg:col-span-5 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Biểu đồ Năng lực 5 Trụ cột
            </h3>
            <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>

          <svg viewBox="0 0 260 240" className="w-full max-w-[260px] my-2">
            {/* Grid Pentagons */}
            {[1, 0.75, 0.5, 0.25].map((scale, idx) => (
              <polygon
                key={idx}
                points="130,30 215,92 183,192 77,192 45,92"
                fill="none"
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
                transform={`translate(${130 * (1 - scale)}, ${115 * (1 - scale)}) scale(${scale})`}
              />
            ))}
            {/* Data Polygon */}
            <polygon
              points="130,38 205,95 175,182 82,180 56,96"
              fill="rgba(245, 158, 11, 0.22)"
              stroke="#d97706"
              strokeWidth="2"
            />
            {/* Axis Labels */}
            <text x="130" y="18" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
              SOP (92)
            </text>
            <text x="232" y="95" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
              Cảm xúc (88)
            </text>
            <text x="195" y="212" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
              Giải pháp (85)
            </text>
            <text x="65" y="212" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
              Ngữ điệu (90)
            </text>
            <text x="26" y="95" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
              Phản xạ (84)
            </text>
          </svg>

          <div className="w-full space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            {radarMetrics.map((m) => (
              <div key={m.label} className="flex items-center justify-between text-[12.5px]">
                <span className="text-slate-600 dark:text-slate-300">{m.label}</span>
                <span className="font-bold text-slate-900 dark:text-white">{m.score} / 100</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Strengths & Improvements */}
        <div className="gsap-fb-card lg:col-span-7 space-y-5">
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs">
            <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-4 h-4" />
              Điểm sáng thực hiện
            </h3>
            <ul className="space-y-3 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>
                <strong className="text-slate-900 dark:text-white">Mở đầu tinh tế &amp; hiếu khách chuẩn mực:</strong> “Dạ kính thưa quý khách, em rất lấy làm tiếc về trải nghiệm vị giác chưa hoàn hảo này...”
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Nắm vững quy chuẩn kỹ thuật SOP-FNB-04:</strong> Đề xuất kiểm tra nhiệt độ bằng nhiệt kế hồng ngoại laser không tiếp xúc ngay tại bàn trước mặt khách.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Ngữ điệu ổn định, phong thái đĩnh đạc:</strong> Tốc độ phát âm duy trì 130 wpm chuẩn sommelier quốc tế, không bị ngập ngừng khi khách truy vấn.
              </li>
            </ul>
          </div>

          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs">
            <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4" />
              Điểm cần cải thiện &amp; Lời khuyên thực chiến
            </h3>
            <ul className="space-y-3 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>
                <strong className="text-slate-900 dark:text-white">Giải thích quy trình thử nút bần (Cork Taint / TCA) chưa đủ sâu:</strong> Cần bổ sung bước mời khách xác nhận tình trạng nút bần hoặc mở chai thứ hai nếu khách chưa hoàn toàn an tâm về niên vụ.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Thời gian phản hồi lượt chốt (3.2 giây):</strong> Vượt nhẹ ngưỡng phản xạ tiêu chuẩn (&lt; 2 giây). Nên chủ động dùng câu dẫn lịch thiệp trong lúc xử lý thao tác.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Manager Feedback Variant Section (SCR-EMP-04 with Manager's Feedback) */}
      {showManagerFeedback && (
        <div className="gsap-fb-card bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-6 shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-4 border-b border-amber-200/80 dark:border-amber-800/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                JM
              </div>
              <div>
                <div className="text-[13.5px] font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Nhận xét từ Quản lý: Jean-Marc Vasseur</span>
                  <MessageSquare className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="text-[11.5px] text-slate-500 dark:text-slate-400">
                  Quản lý sảnh Grand Dining • Thẩm định lúc 16:10 • 24/10/2024
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[12px]">
              <span className="px-2.5 py-1 rounded-lg bg-[#f6f7f9] dark:bg-slate-900 border border-amber-200 dark:border-amber-800 font-semibold text-slate-700 dark:text-slate-200">
                Thái độ: <strong className="text-amber-700 dark:text-amber-400">9.5/10</strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#f6f7f9] dark:bg-slate-900 border border-amber-200 dark:border-amber-800 font-semibold text-slate-700 dark:text-slate-200">
                Kiến thức: <strong className="text-amber-700 dark:text-amber-400">9.0/10</strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#f6f7f9] dark:bg-slate-900 border border-amber-200 dark:border-amber-800 font-semibold text-slate-700 dark:text-slate-200">
                Xử lý khiếu nại: <strong className="text-amber-700 dark:text-amber-400">8.5/10</strong>
              </span>
            </div>
          </div>

          <p className="text-[13.5px] text-slate-700 dark:text-slate-200 leading-relaxed">
            “Hoàng Long giữ được sự điềm tĩnh rất tốt khi khách phàn nàn về nhiệt độ chai Burgundy. Tuy nhiên ở lượt thoại thứ 3, em cần giải thích rõ hơn bước kiểm tra lỗi nút bần TCA để khách VVIP thấy được sự am hiểu chuyên môn của Sommelier tại Grand Dining.”
          </p>
        </div>
      )}
    </div>
  );
}
