"use client";

import React, { useState } from "react";
import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
import { 
  Search, 
  ChevronDown, 
  FileText, 
  Play, 
  Award, 
  Clock, 
  CheckCircle2, 
  BookOpen,
  Filter
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

interface CourseItem {
  id: string;
  code: string;
  title: string;
  duration: string;
  description: string;
  type: "pdf" | "video";
  status: "completed" | "in_progress" | "not_started";
  progressPercent: number;
  imageUrl: string;
}

const coursesData: CourseItem[] = [
  {
    id: "1",
    code: "SOP-FNB-04",
    title: "Quy trình Khai mở, Chiết vang Decanter & Kiểm soát Nhiệt độ phục vụ",
    duration: "12 phút",
    description: "Quy chuẩn chiết vang Bordeaux & Burgundy Grand Cru, kiểm tra lỗi nút bần...",
    type: "pdf",
    status: "completed",
    progressPercent: 100,
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "2",
    code: "SOP-FNB-01",
    title: "Nghi thức Đón tiếp & Phục vụ Khách VVIP Trễ hẹn 30 Phút",
    duration: "14 phút",
    description: "Nghệ thuật xoa dịu tâm lý khách hàng cao cấp, quy chuẩn giữ bàn và phục vụ...",
    type: "video",
    status: "in_progress",
    progressPercent: 60,
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "3",
    code: "SOP-FNB-06",
    title: "Tư vấn Kết hợp Vang Trắng & Hải sản Sống Omakase Thượng hạng",
    duration: "18 phút",
    description: "Nguyên lý cân bằng độ chua (acidity), độ khoáng chất của Chablis Grand Cru...",
    type: "pdf",
    status: "completed",
    progressPercent: 100,
    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "4",
    code: "SOP-FNB-02",
    title: "Quy chuẩn Xử lý Bàn Khách Dị ứng Thực phẩm & Đổi món Đột xuất",
    duration: "10 phút",
    description: "Quy trình đối chiếu 3 bước giữa Sommelier, Quản lý sảnh và Bếp trưởng...",
    type: "pdf",
    status: "in_progress",
    progressPercent: 25,
    imageUrl: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "5",
    code: "SOP-FNB-07",
    title: "Nghệ thuật Gợi ý Menu Nâng cấp & Vintage Wine Pairing Không phô trương",
    duration: "15 phút",
    description: "Kỹ thuật storytelling về niên vụ rượu, nguồn gốc thịt bò Wagyu A5 và cách...",
    type: "video",
    status: "not_started",
    progressPercent: 0,
    imageUrl: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "6",
    code: "SOP-FNB-05",
    title: "Xử lý Khách Say Rượu Gây Phiền Toái & Giữ vững Không gian Yên tĩnh",
    duration: "12 phút",
    description: "Phương pháp hạ giọng, tách khách lịch thiệp, bảo vệ danh tiếng nhà hàng mà...",
    type: "pdf",
    status: "not_started",
    progressPercent: 0,
    imageUrl: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&auto=format&fit=crop&q=80",
  },
];

export function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredCourses = coursesData.filter((course) => {
    const matchSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        course.description.toLowerCase().includes(searchTerm.toLowerCase());
    if (statusFilter === "all") return matchSearch;
    return matchSearch && course.status === statusFilter;
  });

  return (
    <div className="space-y-4 sm:space-y-6">
      <EmployeeHeader breadcrumb="Khóa học & Tài liệu SOP" />

      {/* 1. Welcome & Stats Banner */}
      <section className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 transition-colors">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300 text-[11px] font-semibold mb-2.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Chương trình Đào tạo Tiêu chuẩn 2026</span>
          </div>
          <h1 className="font-serif text-xl sm:text-2xl xl:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-2 xl:whitespace-nowrap">
            Xin chào, Sommelier Nguyễn Hoàng Long
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-[13px] sm:text-[14px] leading-relaxed mb-4">
            Lộ trình Chuyên gia Rượu vang &amp; Dịch vụ Bàn Cao cấp (Level 2). Đã hoàn thành 78% chỉ tiêu học tập chuyên sâu tháng này.
          </p>
          <div className="space-y-1.5">
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-600 h-full rounded-full transition-all duration-500" style={{ width: "78%" }}></div>
            </div>
            <div className="flex items-center justify-between text-[11.5px] font-medium text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-semibold truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="truncate">14/18 Học phần đã đạt chuẩn kiểm định</span>
              </span>
              <span className="font-bold text-amber-600 dark:text-amber-400 shrink-0">78%</span>
            </div>
          </div>
        </div>

        {/* 3 Stats Cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0 w-full lg:w-auto">
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 text-center min-w-0 transition-colors">
            <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase block truncate">ĐIỂM TB</span>
            <div className="text-base sm:text-lg lg:text-[20px] font-bold text-slate-900 dark:text-white mt-0.5 truncate">
              84.2<span className="text-[12px] text-slate-500 dark:text-slate-400 font-normal">/100</span>
            </div>
            <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 rounded-md text-[10px] font-bold truncate max-w-full">
              Khá giỏi
            </span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 text-center min-w-0 transition-colors">
            <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase block truncate">THỰC CHIẾN</span>
            <div className="text-base sm:text-lg lg:text-[20px] font-bold text-slate-900 dark:text-white mt-0.5 truncate">
              18.5<span className="text-[12px] text-slate-500 dark:text-slate-400 font-normal"> giờ</span>
            </div>
            <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 rounded-md text-[10px] font-bold truncate max-w-full">
              +3.2h tuần này
            </span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 text-center min-w-0 transition-colors">
            <span className="text-[10px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase block truncate">CẤP BẬC</span>
            <div className="text-base sm:text-lg lg:text-[20px] font-bold text-slate-900 dark:text-white mt-0.5 truncate">Level 2</div>
            <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 rounded-md text-[10px] font-bold truncate max-w-full">
              Cellar Master
            </span>
          </div>
        </div>
      </section>

      {/* 2. Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo tên bài học, SOP, kỹ năng..."
            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-[13px] text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 focus:ring-2 focus:ring-amber-100 dark:focus:ring-amber-900/40 transition"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-52">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full min-h-[44px] appearance-none pl-3.5 pr-8 py-2.5 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-[13px] text-slate-700 dark:text-slate-200 font-medium focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 transition cursor-pointer"
            >
              <option value="all" className="bg-[#f6f7f9] dark:bg-slate-900 text-slate-800 dark:text-slate-100">Trạng thái: Tất cả</option>
              <option value="completed" className="bg-[#f6f7f9] dark:bg-slate-900 text-slate-800 dark:text-slate-100">Đã hoàn thành 100%</option>
              <option value="in_progress" className="bg-[#f6f7f9] dark:bg-slate-900 text-slate-800 dark:text-slate-100">Đang học</option>
              <option value="not_started" className="bg-[#f6f7f9] dark:bg-slate-900 text-slate-800 dark:text-slate-100">Chưa học</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* 3. Grid of Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {filteredCourses.map((course) => (
          <SpotlightCard 
            key={course.id}
            spotlightColor="rgba(59, 130, 246, 0.16)"
            className="rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700 transition duration-300 group"
          >
            <div>
              {/* Image & Badges Header */}
              <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img 
                  src={course.imageUrl} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <div className="absolute top-3 left-3 bg-amber-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md tracking-wider shadow-xs">
                  {course.code}
                </div>

                {/* Status Pill on Bottom Right */}
                <div className="absolute bottom-3 right-3">
                  {course.status === "completed" && (
                    <span className="bg-[#f6f7f9]/95 dark:bg-slate-900/95 backdrop-blur-xs border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      Hoàn thành 100%
                    </span>
                  )}
                  {course.status === "in_progress" && (
                    <span className="bg-[#f6f7f9]/95 dark:bg-slate-900/95 backdrop-blur-xs border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                      <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      Đang học {course.progressPercent}%
                    </span>
                  )}
                  {course.status === "not_started" && (
                    <span className="bg-[#f6f7f9]/95 dark:bg-slate-900/95 backdrop-blur-xs border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                      Chưa học
                    </span>
                  )}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-4 sm:p-5">
                <h3 className="font-sans font-bold text-[15px] sm:text-[16px] text-slate-900 dark:text-white leading-snug line-clamp-2 mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                  {course.title}
                </h3>
                <div className="flex items-center gap-1 text-[12px] text-slate-400 dark:text-slate-500 mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{course.duration}</span>
                </div>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 sm:p-5 pt-0 grid grid-cols-2 gap-2.5">
              <Link
                href={APP_ROUTES.EMPLOYEE_LESSON}
                className="min-h-[42px] py-2 px-3 bg-[#f6f7f9] dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 rounded-xl text-[12.5px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                {course.type === "video" ? <Play className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> : <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />}
                <span>{course.type === "video" ? "Xem Video" : "Đọc PDF"}</span>
              </Link>

              <Link
                href={APP_ROUTES.EMPLOYEE_QUIZ}
                className="min-h-[42px] py-2 px-3 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 rounded-xl text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition shadow-xs cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Kiểm tra</span>
              </Link>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* 4. Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800 transition-colors">
        <div className="text-[12.5px] text-slate-500 dark:text-slate-400 text-center sm:text-left">
          Hiển thị 1 - 6 trong tổng số 18 bài học tài liệu
        </div>
        <div className="flex items-center gap-1.5">
          <button className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-800 bg-[#f6f7f9] dark:bg-slate-900 flex items-center justify-center text-[13px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer">
            &lt;
          </button>
          <button className="min-h-[36px] min-w-[36px] rounded-lg bg-amber-600 text-white font-bold flex items-center justify-center text-[13px] shadow-xs">
            1
          </button>
          <button className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-800 bg-[#f6f7f9] dark:bg-slate-900 flex items-center justify-center text-[13px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer">
            2
          </button>
          <button className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-800 bg-[#f6f7f9] dark:bg-slate-900 flex items-center justify-center text-[13px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer">
            3
          </button>
          <button className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-800 bg-[#f6f7f9] dark:bg-slate-900 flex items-center justify-center text-[13px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}

export default CoursesPage;
