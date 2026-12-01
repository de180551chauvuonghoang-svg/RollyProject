"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Send, CheckCircle2, Clock, FileText } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const sessionHistory = [
  { id: "1", code: "SOP-FNB-04", title: "Xử lý Khiếu nại Vang bị chua & Nhiệt độ sai", date: "24/10/2024", score: 88, status: "Đạt chuẩn" },
  { id: "2", code: "SOP-FNB-02", title: "Bàn VIP Dị ứng nấm & Đổi món đột xuất", date: "22/10/2024", score: 92, status: "Đạt chuẩn" },
  { id: "3", code: "SOP-FNB-01", title: "Nghi thức đón tiếp khách VVIP trễ hẹn", date: "19/10/2024", score: 78, status: "Cần ôn tập" },
];

export default function ClientEmployeeDetailPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [sentList, setSentList] = useState([
    {
      id: "1",
      date: "24/10/2024 • 16:10",
      text: "Tiến bộ rất tốt ở phần giao tiếp kính ngữ. Cần chú ý giải thích kỹ hơn bước kiểm tra nút bần TCA cho khách VIP.",
    },
  ]);

  useGSAP(
    () => {
      gsap.from(".gsap-emp-detail", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setSentList((prev) => [
      { id: Date.now().toString(), date: "Vừa xong", text: feedbackText.trim() },
      ...prev,
    ]);
    setFeedbackText("");
  };

  return (
    <div ref={containerRef} className="space-y-6">
      <ClientHeader breadcrumb="Hồ sơ Năng lực & Nhận xét 1-1" />

      <div className="gsap-emp-detail flex items-center justify-between">
        <Link
          href={APP_ROUTES.CLIENT_EMPLOYEES}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Danh sách nhân sự</span>
        </Link>
      </div>

      {/* Profile Header Card */}
      <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="gsap-emp-detail p-6 sm:p-8 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-white font-black text-lg flex items-center justify-center shrink-0">
              BT
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  Lê Bảo Trâm
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Đang hoạt động
                </span>
              </div>
              <div className="text-[13px] font-medium text-slate-600 dark:text-slate-300">
                Mã: <strong>EMP-2024-089</strong> • Trainee Waitstaff / Sommelier Apprentice
              </div>
              <div className="text-[12px] text-slate-500 dark:text-slate-400">
                The Landmark Dining Lounge (Chi nhánh Q.1) • Tham gia: 15/09/2024 (40 ngày rèn luyện) • Cấp độ: <strong className="text-amber-700 dark:text-amber-400">Palace Standard Level 2</strong>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
            <div className="text-left lg:text-right">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                ĐIỂM THỰC CHIẾN TB
              </div>
              <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
                85.0 <span className="text-sm font-semibold text-slate-400">/ 100</span>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Competency Progress + 1-1 Feedback Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: SOP Theory & Practice History */}
        <div className="gsap-emp-detail lg:col-span-7 space-y-6">
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Tiến độ Lý thuyết SOP
                </h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">
                  Giáo trình Michelin Front-of-House • Kỳ kiểm tra tiếp theo: 28/10/2024
                </p>
              </div>
              <span className="text-sm font-black text-amber-700 dark:text-amber-400">
                16 / 20 Tài liệu
              </span>
            </div>

            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: "80%" }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-[12px]">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">Nghi thức khui rượu</div>
                <div className="text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đạt 92%
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">Xếp khăn nghệ thuật</div>
                <div className="text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đạt 88%
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">Xử lý rượu lỗi TCA</div>
                <div className="text-amber-600 dark:text-amber-400 font-semibold mt-0.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Đang rèn luyện
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Lịch sử Phiên Luyện tập
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {sessionHistory.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                      {item.code} • {item.date}
                    </div>
                    <div className="text-[13.5px] font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-black text-slate-900 dark:text-white">
                      {item.score}/100
                    </div>
                    <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {item.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Send 1-1 Manager Feedback */}
        <div className="gsap-emp-detail lg:col-span-5 space-y-6">
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Gửi Nhận xét 1-1 cho Nhân viên</span>
            </h3>

            <form onSubmit={handleSendFeedback} className="space-y-3">
              <textarea
                rows={4}
                required
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Nhập đánh giá chi tiết về thái độ, nghiệp vụ SOP hoặc điểm cần khắc phục..."
                className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 flex items-center justify-center gap-2 shadow-sm cursor-pointer transition"
              >
                <Send className="w-4 h-4" />
                <span>Gửi nhận xét mới</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Lịch sử nhận xét đã gửi
              </div>
              {sentList.map((fb) => (
                <div
                  key={fb.id}
                  className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 space-y-1"
                >
                  <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                    {fb.date}
                  </div>
                  <p className="text-[12.5px] text-slate-700 dark:text-slate-200 leading-relaxed">
                    “{fb.text}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
