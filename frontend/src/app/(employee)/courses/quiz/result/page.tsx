"use client";

import React, { Suspense, useRef } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  Award,
  AlertTriangle,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function QuizResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const statusParam = searchParams.get("status");
  const isPass = statusParam !== "fail";
  const scoreParam = Number(searchParams.get("score"));
  const displayScore = !Number.isNaN(scoreParam) && scoreParam > 0 ? scoreParam : isPass ? 92 : 68;

  useGSAP(
    () => {
      gsap.from(".gsap-res-card", {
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
      <EmployeeHeader breadcrumb={isPass ? "Kết quả thẩm định (Đạt)" : "Kết quả thẩm định (Cần cải thiện)"} />

      {/* Preview Switcher between Pass (SCR-EMP-08) & Fail (SCR-EMP-09) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
          Mã bài thi: <strong className="text-slate-800 dark:text-slate-200">EXAM-SOP-7782</strong> • Đợt sát hạch SOP-FNB-04
        </div>
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => router.replace(`${APP_ROUTES.EMPLOYEE_QUIZ_RESULT}?status=pass&score=92`)}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition cursor-pointer ${
              isPass
                ? "bg-[#f6f7f9] dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-2xs"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Trạng thái Đạt (SCR-EMP-08)
          </button>
          <button
            type="button"
            onClick={() => router.replace(`${APP_ROUTES.EMPLOYEE_QUIZ_RESULT}?status=fail&score=68`)}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition cursor-pointer ${
              !isPass
                ? "bg-[#f6f7f9] dark:bg-slate-900 text-red-600 dark:text-red-400 shadow-2xs"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Trạng thái Không đạt (SCR-EMP-09)
          </button>
        </div>
      </div>

      {/* Main Result Banner */}
      <SpotlightCard
        spotlightColor={isPass ? "rgba(16, 185, 129, 0.14)" : "rgba(239, 68, 68, 0.12)"}
        className="gsap-res-card p-6 sm:p-8 shadow-2xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-bold uppercase tracking-wider border ${
                  isPass
                    ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                    : "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
                }`}
              >
                {isPass ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                {isPass ? "Đạt Chuẩn Xuất Sắc" : "Cần Cải Thiện"}
              </span>
              <span className="text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                Ngưỡng chuẩn tối thiểu: 85 / 100 điểm
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {isPass
                ? "Chúc mừng! Bạn đã hoàn thành thẩm định SOP-FNB-04"
                : "Chưa đạt ngưỡng chuẩn Michelin (Thiếu 17 điểm)"}
            </h1>

            <p className="text-[13.5px] text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {isPass
                ? "Ứng viên đáp ứng tuyệt đối các tiêu chí lễ nghi, phong thái điềm tĩnh và kỹ thuật xử lý nút bần cổ tại đại yến Fine Dining."
                : "Hệ thống phát hiện 3 lỗ hổng nghiệp vụ quan trọng trong quá trình xử lý sự cố nút bần và chọn dụng cụ Decanter. Vui lòng ôn tập lại bài giảng trước khi thi lại."}
            </p>
          </div>

          <div className="flex items-center gap-5 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
            <div className="text-left lg:text-right">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                ĐIỂM THẨM ĐỊNH
              </div>
              <div
                className={`text-4xl font-black ${
                  isPass ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                }`}
              >
                {displayScore} <span className="text-base font-semibold text-slate-400">/ 100</span>
              </div>
              <div className="text-[11.5px] font-bold text-slate-600 dark:text-slate-300">
                {isPass ? "Vượt sàn (+7 điểm)" : "Khoảng cách: -17 điểm"}
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="gsap-res-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            THỜI GIAN HOÀN TẤT
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">
            {isPass ? "06m 24s" : "08m 15s"}
          </div>
          <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
            Quy chuẩn tối đa ≤ 12 phút
          </div>
        </div>

        <div className="gsap-res-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            ĐỘ CHÍNH XÁC
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">
            {isPass ? "5 / 5 Câu đạt" : "3 / 5 Câu đạt"}
          </div>
          <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
            {isPass ? "4 câu đạt điểm tuyệt đối" : "2 câu sai nghiêm trọng"}
          </div>
        </div>

        <div className="gsap-res-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            XẾP HẠNG NĂNG LỰC
          </div>
          <div className="text-xl font-black text-amber-600 dark:text-amber-400">
            {isPass ? "Distinction" : "Cần ôn tập"}
          </div>
          <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
            Sommelier Level 2
          </div>
        </div>
      </div>

      {/* Conditional Detail: Pass Highlights vs Fail Error Diagnosis */}
      {isPass ? (
        <div className="gsap-res-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Nhận xét tổng kết &amp; Điểm sáng vượt trội</span>
          </div>
          <p className="text-[13.5px] text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            “Học viên Nguyễn Hoàng Long thể hiện tư duy xử lý tình huống xuất sắc khi chai Château Margaux 2005 gặp sự cố nút bần cũ. Thao tác chuẩn mực Forbes 5-Star, nắm vững kỹ thuật cắt capsule dưới vành gờ chai và phương pháp soi nến lọc cặn chuẩn xác.”
          </p>
        </div>
      ) : (
        <div className="gsap-res-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" />
              <span>Chẩn đoán Lỗ hổng Nghiệp vụ (3 lỗi phát hiện)</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/40 dark:bg-red-950/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-slate-900 dark:text-white">
                  Câu hỏi 03 • Xử lý tình huống vỡ nút bần chai Château Margaux 2005
                </span>
                <span className="text-[12px] font-bold text-red-600 dark:text-red-400">-15 Điểm</span>
              </div>
              <div className="text-[12.5px] text-slate-600 dark:text-slate-300">
                <strong className="text-red-700 dark:text-red-400">Phương án đã chọn [C]:</strong> Đem chai vang ngay lập tức vào quầy bar pha chế phía sau để nhân viên dùng kìm kéo ra.
              </div>
              <div className="text-[12.5px] text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 rounded-lg border border-emerald-200 dark:border-emerald-900">
                <strong>Chuẩn mực SOP nhà hàng:</strong> Mọi thao tác xử lý chai vang cổ phải thực hiện trực tiếp tại bàn phụ (Guéridon) ngay trong tầm quan sát của khách, tuyệt đối không di dời chai khỏi bàn.
              </div>
            </div>

            <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-slate-900 dark:text-white">
                  Câu hỏi 04 • Kỹ thuật cắt vỏ bọc Capsule dưới vành gờ cổ chai
                </span>
                <span className="text-[12px] font-bold text-amber-700 dark:text-amber-400">-10 Điểm</span>
              </div>
              <p className="text-[12.5px] text-slate-600 dark:text-slate-300">
                Cần cắt gọn dưới vành gờ thứ hai (lower lip) khoảng 0.5cm để đảm bảo rượu không tiếp xúc với kim loại khi rót.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Action Buttons */}
      <div className="gsap-res-card flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
        <Link
          href={APP_ROUTES.EMPLOYEE_LESSON}
          className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-900 text-[13px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center justify-center gap-2 hover:border-amber-500/50 transition"
        >
          <BookOpen className="w-4 h-4" />
          <span>{isPass ? "Xem lại bài học" : "Ôn lại bài học SOP"}</span>
        </Link>

        {isPass ? (
          <Link
            href={APP_ROUTES.EMPLOYEE_ROLEPLAY_SESSION}
            className="min-h-[44px] px-6 py-2.5 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center justify-center gap-2 shadow-sm transition"
          >
            <span>Thực hành Role-play ngay</span>
          </Link>
        ) : (
          <Link
            href={APP_ROUTES.EMPLOYEE_QUIZ}
            className="min-h-[44px] px-6 py-2.5 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center justify-center gap-2 shadow-sm transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm lại bài kiểm tra</span>
          </Link>
        )}
      </div>
    </div>
  );
}

export default function CourseQuizResultPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">Đang tải kết quả thẩm định...</div>
      }
    >
      <QuizResultContent />
    </Suspense>
  );
}
