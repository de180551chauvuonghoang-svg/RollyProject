"use client";

import React from "react";
import { Mic, BookOpen, Sparkles, CheckCircle2 } from "lucide-react";
import { RollyLogo } from "@/components/common/RollyLogo";

export function AuthShowcase() {
  return (
    <section className="bg-gradient-to-b from-blue-50/80 via-slate-50 to-white p-5 sm:p-8 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-r border-slate-200 order-2 lg:order-1">
      <div>
        {/* Brand Logo Rolly */}
        <div className="mb-5 sm:mb-8">
          <RollyLogo size="lg" subtitle="HỆ THỐNG ĐÀO TẠO & ĐÁNH GIÁ LMS" />
        </div>

        {/* Headline */}
        <h1 className="font-sans text-2xl sm:text-3xl lg:text-[38px] xl:text-[40px] font-bold text-slate-900 leading-[1.25] sm:leading-[1.2] mb-3 sm:mb-4">
          Nền tảng đào tạo <br className="hidden sm:inline" />
          <span className="text-blue-600">F&amp;B chuyên nghiệp</span> bằng AI
        </h1>

        {/* Subtitle */}
        <p className="text-slate-600 text-[13px] sm:text-[14px] lg:text-[15px] leading-relaxed max-w-[480px] mb-6 sm:mb-8">
          Hệ thống đào tạo nhập vai thời gian thực bằng AI Voice, chuẩn hóa quy trình SOP và đo lường kỹ năng ứng biến bàn tiệc.
        </p>

        {/* 2 Feature Cards */}
        <div className="space-y-3 sm:space-y-3.5 mb-6 sm:mb-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-xs flex items-start gap-3 sm:gap-3.5 transition hover:shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
              <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h4 className="font-bold text-[14px] sm:text-[15px] text-slate-900">
                AI Voice Role-play
              </h4>
              <p className="text-slate-600 text-[12px] sm:text-[13px] leading-snug mt-0.5">
                Đối thoại trực tiếp với khách hàng ảo, luyện phản xạ xử lý tình huống thực tế.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-xs flex items-start gap-3 sm:gap-3.5 transition hover:shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h4 className="font-bold text-[14px] sm:text-[15px] text-slate-900">
                Chuẩn hóa tài liệu SOP
              </h4>
              <p className="text-slate-600 text-[12px] sm:text-[13px] leading-snug mt-0.5">
                Kho tài liệu bài giảng trực tuyến, thực đơn Tasting Menu và quy trình phục vụ.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Proof Section */}
      <div className="border-t border-slate-200 pt-4 sm:pt-6 mt-2 sm:mt-4">
        <p className="text-center text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3 sm:mb-4">
          HIỆU QUẢ ĐÀO TẠO ĐÃ ĐƯỢC CHỨNG THỰC
        </p>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="bg-white rounded-xl py-2.5 sm:py-3 px-1.5 sm:px-2 text-center border border-slate-200 shadow-2xs">
            <div className="font-bold text-base sm:text-lg lg:text-[20px] text-slate-900 tracking-tight">98.4%</div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-tight">Độ chuẩn SOP</div>
          </div>
          <div className="bg-white rounded-xl py-2.5 sm:py-3 px-1.5 sm:px-2 text-center border border-slate-200 shadow-2xs">
            <div className="font-bold text-base sm:text-lg lg:text-[20px] text-blue-600 tracking-tight">3.5x</div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-tight">Tốc độ thành thạo</div>
          </div>
          <div className="bg-white rounded-xl py-2.5 sm:py-3 px-1.5 sm:px-2 text-center border border-slate-200 shadow-2xs">
            <div className="font-bold text-base sm:text-lg lg:text-[20px] text-slate-900 tracking-tight">45+</div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-tight">Cơ sở áp dụng</div>
          </div>
        </div>
      </div>
    </section>
  );
}
