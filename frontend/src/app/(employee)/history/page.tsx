"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Clock,
  MessageSquare,
  RotateCcw,
  FileText,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface PracticeSession {
  id: string;
  sopCode: string;
  title: string;
  date: string;
  duration: string;
  turns: number;
  score: number;
  status: "passed" | "needs_review";
  hasManagerFeedback: boolean;
  managerName?: string;
  managerComment?: string;
  ratings?: { attitude: string; knowledge: string; resolution: string };
}

const sessionsData: PracticeSession[] = [
  {
    id: "1",
    sopCode: "SOP-FNB-04",
    title: "Xử lý Khiếu nại Vang bị chua & Nhiệt độ sai",
    date: "24/10/2024 • 16:10",
    duration: "04:26",
    turns: 8,
    score: 88,
    status: "passed",
    hasManagerFeedback: true,
    managerName: "Jean-Marc Vasseur",
    managerComment:
      "Thái độ nhận lỗi nhanh và chuyên nghiệp. Cần giải thích sâu hơn quy trình kiểm tra lỗi nút bần TCA ở lượt thoại thứ 3.",
    ratings: { attitude: "9.5/10", knowledge: "9.0/10", resolution: "8.5/10" },
  },
  {
    id: "2",
    sopCode: "SOP-FNB-02",
    title: "Bàn VIP Dị ứng nấm & Đổi món đột xuất",
    date: "22/10/2024 • 14:30",
    duration: "06:12",
    turns: 10,
    score: 92,
    status: "passed",
    hasManagerFeedback: true,
    managerName: "Jean-Marc Vasseur",
    managerComment:
      "Phối hợp tốt với Bếp trưởng, xác nhận lại thành phần dị ứng rõ ràng trước khi lên món thay thế.",
    ratings: { attitude: "9.5/10", knowledge: "9.2/10", resolution: "9.0/10" },
  },
  {
    id: "3",
    sopCode: "SOP-UPSELL-02",
    title: "Nghệ thuật Upsell Tráng miệng & Rượu Digestif",
    date: "20/10/2024 • 10:15",
    duration: "05:04",
    turns: 7,
    score: 91,
    status: "passed",
    hasManagerFeedback: false,
  },
  {
    id: "4",
    sopCode: "SOP-FNB-01",
    title: "Nghi thức Đón tiếp & Khách VVIP Trễ hẹn",
    date: "18/10/2024 • 09:40",
    duration: "03:55",
    turns: 6,
    score: 76,
    status: "needs_review",
    hasManagerFeedback: false,
  },
];

export default function EmployeeHistoryPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [feedbackFilter, setFeedbackFilter] = useState("all");

  useGSAP(
    () => {
      gsap.from(".gsap-hist-item", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  const filtered = sessionsData.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sopCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.managerName || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      feedbackFilter === "all" ||
      (feedbackFilter === "manager" && item.hasManagerFeedback) ||
      (feedbackFilter === "system" && !item.hasManagerFeedback);
    return matchesSearch && matchesFilter;
  });

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb="Lịch sử & Đánh giá" />

      {/* Top KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="gsap-hist-item p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
            TỔNG SỐ PHIÊN THỰC HÀNH
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            28 <span className="text-sm font-semibold text-slate-500">phiên</span>
          </div>
          <div className="text-[12px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
            +6 phiên trong tuần này
          </div>
        </SpotlightCard>

        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="gsap-hist-item p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
            ĐIỂM SỐ TRUNG BÌNH
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">
            89.3 <span className="text-sm font-semibold text-slate-400">/ 100</span>
          </div>
          <div className="text-[12px] font-semibold text-slate-600 dark:text-slate-300 mt-1">
            Xếp hạng: Haute Silver Distinction
          </div>
        </SpotlightCard>

        <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="gsap-hist-item p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
              PHIÊN MỚI NHẤT
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Có nhận xét từ Quản lý
            </div>
          </div>
          <Link
            href={APP_ROUTES.ROLEPLAY}
            className="mt-3 w-full min-h-[40px] px-4 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 flex items-center justify-center transition"
          >
            Luyện tập kịch bản mới
          </Link>
        </SpotlightCard>
      </div>

      {/* Filter & Search Bar */}
      <div className="gsap-hist-item bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm theo tên kịch bản, mã SOP hoặc quản lý..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="relative w-full md:w-56">
          <select
            value={feedbackFilter}
            onChange={(e) => setFeedbackFilter(e.target.value)}
            className="w-full min-h-[42px] appearance-none pl-3.5 pr-9 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[13px] font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="all">Phản hồi: Tất cả</option>
            <option value="manager">Có nhận xét Quản lý</option>
            <option value="system">Chỉ đánh giá Hệ thống</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Practice Sessions List */}
      <div className="space-y-4">
        {filtered.map((session) => (
          <div
            key={session.id}
            className="gsap-hist-item bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    {session.sopCode}
                  </span>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">
                    {session.date}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {session.duration} (~{session.turns} lượt)
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {session.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-[10px] font-bold uppercase text-slate-400">ĐÁNH GIÁ</div>
                  <div
                    className={`text-base font-black ${
                      session.score >= 85
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {session.score}/100
                  </div>
                </div>

                <Link
                  href={APP_ROUTES.EMPLOYEE_ROLEPLAY_FEEDBACK}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-800 hover:border-amber-500/50 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Xem báo cáo</span>
                </Link>

                <Link
                  href={APP_ROUTES.EMPLOYEE_ROLEPLAY_SESSION}
                  className="min-h-[40px] px-4 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center gap-1.5 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Luyện tập lại</span>
                </Link>
              </div>
            </div>

            {session.hasManagerFeedback && (
              <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[12.5px] font-bold text-slate-900 dark:text-white">
                    <MessageSquare className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Nhận xét từ Quản lý {session.managerName}</span>
                  </div>
                  {session.ratings && (
                    <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                      <span className="px-2 py-0.5 rounded bg-[#f6f7f9] dark:bg-slate-900 border border-amber-200 dark:border-amber-800 font-semibold text-slate-700 dark:text-slate-300">
                        Thái độ: <strong className="text-amber-700 dark:text-amber-400">{session.ratings.attitude}</strong>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#f6f7f9] dark:bg-slate-900 border border-amber-200 dark:border-amber-800 font-semibold text-slate-700 dark:text-slate-300">
                        Kiến thức: <strong className="text-amber-700 dark:text-amber-400">{session.ratings.knowledge}</strong>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#f6f7f9] dark:bg-slate-900 border border-amber-200 dark:border-amber-800 font-semibold text-slate-700 dark:text-slate-300">
                        Xử lý khiếu nại: <strong className="text-amber-700 dark:text-amber-400">{session.ratings.resolution}</strong>
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  “{session.managerComment}”
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
