"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Clock,
  CheckCircle2,
  BookOpen,
  FileText,
  ArrowRight,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const sections = [
  {
    id: 1,
    title: "Phần 1: Chuẩn bị dụng cụ & Kiểm tra bàn phục vụ",
    summary: "Chuẩn bị khay Guéridon, bình Decanter pha lê cổ rộng, nhiệt kế hồng ngoại không tiếp xúc và khăn lót sạch.",
    content: [
      "Trước khi tiếp cận bàn khách, Sommelier phải kiểm tra độ trong suốt và không mùi của bình Decanter pha lê.",
      "Chuẩn bị dụng cụ mở vang chuyên dụng (Sommelier knife hoặc kẹp hai chấu The Durand đối với các chai niên vụ cổ trên 15 năm).",
      "Đặt đĩa lót và nến soi cặn sẵn sàng trên xe đẩy phục vụ (Guéridon) trong tầm quan sát tự nhiên của thực khách.",
    ],
  },
  {
    id: 2,
    title: "Phần 2: Quy chuẩn nhiệt độ & Điều kiện hầm rượu",
    summary: "Kiểm soát nghiêm ngặt nhiệt độ hầm rượu 14.5°C, độ ẩm 70% RH và nhiệt độ rót chuẩn từng dòng vang.",
    content: [
      "Nhiệt độ tiêu chuẩn tại hầm rượu The Landmark: duy trì ổn định 14.5°C và độ ẩm 70% RH.",
      "Vang đỏ Burgundy Grand Cru phục vụ ở 15°C – 16°C; vang đỏ Bordeaux cấu trúc dày ở 16°C – 18°C.",
      "Nếu phát hiện chai vang vượt ngưỡng nhiệt độ cho phép, tuyệt đối không dùng đá trực tiếp mà sử dụng xô ướp chuyên dụng hạ nhiệt trong 3–5 phút.",
    ],
  },
  {
    id: 3,
    title: "Phần 3: Kỹ thuật cắt vỏ bọc (Capsule) & Xử lý nút bần",
    summary: "Thao tác cắt gọn dưới vành gờ cổ chai và kiểm tra lỗi nút bần (TCA / Cork Taint).",
    content: [
      "Cắt vỏ bọc kim loại ngay dưới vành gờ thứ hai của cổ chai để rượu không tiếp xúc với phần kim loại khi rót.",
      "Lau sạch miệng chai bằng khăn trắng trước và sau khi rút nút bần.",
      "Kiểm tra mùi trên mặt dưới nút bần nhằm phát hiện sớm lỗi nút bần (mùi ẩm mốc TCA) trước khi rót thử.",
    ],
  },
  {
    id: 4,
    title: "Phần 4: Thao tác soi nến lọc cặn (Decanting)",
    summary: "Gạn rượu nhẹ nhàng qua ánh nến để tách hoàn toàn trầm tích tự nhiên của vang lâu năm.",
    content: [
      "Đặt cổ chai phía trên ngọn nến khoảng 10–15cm với góc nghiêng đều tay, không lắc mạnh.",
      "Quan sát dòng chảy trong suốt; ngay khi thấy vệt cặn đầu tiên tiến sát vai chai, lập tức dừng thao tác rót.",
    ],
  },
  {
    id: 5,
    title: "Phần 5: Thứ tự ưu tiên phục vụ tại bàn VIP",
    summary: "Tuân thủ nghi thức thử vang của chủ tiệc và thứ tự rót kính trọng thực khách.",
    content: [
      "Rót một lượng nhỏ (khoảng 30ml) cho người gọi rượu (Host) thẩm định trước.",
      "Sau khi nhận được cái gật đầu xác nhận, phục vụ theo thứ tự ưu tiên: khách nữ lớn tuổi, khách nữ, khách nam, và cuối cùng là chủ tiệc.",
    ],
  },
];

export default function CourseLessonPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(1);

  useGSAP(
    () => {
      gsap.from(".gsap-lesson-el", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  const current = sections.find((s) => s.id === activeSection) || sections[0];

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb="Chi tiết bài học SOP" />

      {/* Top Action Bar */}
      <div className="gsap-lesson-el flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href={APP_ROUTES.COURSES}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách bài học</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => alert("Đang tải xuống tài liệu SOP-FNB-04.pdf (3.4 MB)...")}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-900 hover:border-amber-500/50 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 transition cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Tải PDF gốc (3.4 MB)</span>
          </button>

          <Link
            href={APP_ROUTES.EMPLOYEE_QUIZ}
            className="min-h-[40px] px-4 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center gap-1.5 shadow-sm transition"
          >
            <span>Làm bài kiểm tra Quiz</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lesson Header Card */}
      <div className="gsap-lesson-el bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            SOP-FNB-04
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            Thời lượng: 12 phút đọc
          </span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <span className="text-[12px] font-medium text-slate-600 dark:text-slate-300">
            Kiểm duyệt: <strong>Master Sommelier Jean-Luc Bernard</strong>
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          Quy trình Khai mở, Chiết vang Decanter &amp; Kiểm soát Nhiệt độ phục vụ
        </h1>
      </div>

      {/* 2-Column TOC + Reading Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left TOC */}
        <div className="gsap-lesson-el lg:col-span-4 space-y-4">
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                Mục lục SOP
              </h3>
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                5 phần
              </span>
            </div>

            <div className="space-y-1.5">
              {sections.map((sec) => {
                const isActive = sec.id === activeSection;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSection(sec.id)}
                    className={`w-full text-left p-3 rounded-xl text-[12.5px] transition cursor-pointer border ${
                      isActive
                        ? "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-bold border-amber-200 dark:border-amber-800"
                        : "bg-slate-50/50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {sec.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cellar Standard Box */}
          <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              TIÊU CHUẨN HẦM RƯỢU THE LANDMARK
            </div>
            <div className="text-lg font-black text-slate-900 dark:text-white">
              14.5°C • 70% RH
            </div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
              “Đối với các chai vang niên vụ cổ (trên 15 năm tuổi), bắt buộc phải dựng đứng chai tối thiểu 24 giờ trước giờ phục vụ để toàn bộ trầm tích lắng gọn về đáy.”
            </p>
          </div>
        </div>

        {/* Right Reading Content */}
        <div className="gsap-lesson-el lg:col-span-8 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                NỘI DUNG CHI TIẾT • PHẦN {current.id}/5
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                {current.title}
              </h2>
              <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
                {current.summary}
              </p>
            </div>

            <div className="space-y-3.5">
              {current.content.map((paragraph, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-[13.5px] text-slate-700 dark:text-slate-200 leading-relaxed">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Khuyến nghị từ Master Sommelier
              </div>
              <p className="text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                Luôn giữ bình tĩnh và giao tiếp bằng ánh mắt tự tin với khách hàng trong suốt quá trình thao tác trên bàn phụ Guéridon.
              </p>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeSection === 1}
              onClick={() => setActiveSection((prev) => Math.max(1, prev - 1))}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12.5px] font-semibold text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
            >
              Phần trước
            </button>

            <div className="flex items-center gap-2.5">
              {activeSection < sections.length ? (
                <button
                  type="button"
                  onClick={() => setActiveSection((prev) => Math.min(sections.length, prev + 1))}
                  className="min-h-[40px] px-5 py-2 rounded-xl text-[12.5px] font-bold bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 cursor-pointer"
                >
                  Phần tiếp theo
                </button>
              ) : (
                <Link
                  href={APP_ROUTES.EMPLOYEE_ROLEPLAY_SESSION}
                  className="min-h-[40px] px-5 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:text-slate-950"
                >
                  Thực hành tình huống ngay
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
