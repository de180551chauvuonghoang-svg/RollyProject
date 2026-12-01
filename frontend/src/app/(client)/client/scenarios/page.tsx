"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Sliders,
  Eye,
  Search,
  LayoutGrid,
  List,
  Clock,
} from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SelectDropdown } from "@/components/common/SelectDropdown";
import { APP_ROUTES } from "@/constants/routes";

interface ScenarioItem {
  id: string;
  code: string;
  title: string;
  persona: string;
  difficulty: "Hard" | "Medium" | "Easy";
  difficultyLabel: string;
  duration: string;
  practiceCount: number;
  description: string;
}

const scenariosData: ScenarioItem[] = [
  {
    id: "rp-09",
    code: "RP-09",
    title: "Bàn VIP Dị ứng nấm & Đổi món đột xuất",
    persona: "Mr. Arthur Vance (Doanh nhân Anh Quốc)",
    difficulty: "Hard",
    difficultyLabel: "VVIP Khắt khe",
    duration: "8 - 10 phút",
    practiceCount: 24,
    description:
      "Khách dùng tiệc Set Menu Tasting phát hiện món sốt Truffle dù đã lưu ý dị ứng. Yêu cầu đổi món ngay lập tức.",
  },
  {
    id: "rp-04",
    code: "RP-04",
    title: "Khiếu nại Vang bị chua & Nhiệt độ sai",
    persona: "Jean-Paul (Chuyên gia nếm rượu Pháp)",
    difficulty: "Hard",
    difficultyLabel: "Chuyên viên Nếm rượu",
    duration: "10 - 12 phút",
    practiceCount: 18,
    description:
      "Khách nhận xét chai Burgundy 2015 bị oxy hóa và chua gắt. Yêu cầu kiểm tra quy trình phục vụ rượu vang chuẩn.",
  },
  {
    id: "rp-02",
    code: "RP-02",
    title: "Nghệ thuật Upsell Tráng miệng & Rượu Digestif",
    persona: "Bà Hélène (Khách VIP kỷ niệm ngày cưới)",
    difficulty: "Easy",
    difficultyLabel: "Cơ bản • Tinh tế",
    duration: "6 - 8 phút",
    practiceCount: 31,
    description:
      "Gợi ý khách kết hợp bánh Soufflé Chocolate với vang ngọt Sauternes hoặc Cognac cổ điển sau bữa chính.",
  },
];

export function ClientScenariosPage() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const filtered = scenariosData.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.persona.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiff =
      difficultyFilter === "all" || s.difficulty === difficultyFilter;
    return matchesSearch && matchesDiff;
  });

  return (
    <div className="space-y-5">
      <ClientHeader breadcrumb="Kịch bản Role-play AI" />

      {/* Top Title + Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-sans text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Quản Lý Kịch Bản AI &amp; Voice Persona ({scenariosData.length})
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300">
            Cấu hình tính cách khách hàng ảo, tiêu chí SOP và độ khó luyện tập cho nhân viên.
          </p>
        </div>

        <Link
          href={`${APP_ROUTES.CLIENT_SCENARIOS_EDIT}?mode=create&from=list`}
          className="min-h-[44px] px-4 py-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 font-bold rounded-xl text-[13px] flex items-center gap-2 transition self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tạo kịch bản mới</span>
        </Link>
      </div>

      {/* Unified Filter & View Switcher Bar */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo tên kịch bản, mã hoặc nhân vật AI..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SelectDropdown
            value={difficultyFilter}
            onChange={setDifficultyFilter}
            ariaLabel="Lọc theo độ khó"
            className="w-full sm:w-48"
            options={[
              { value: "all", label: "Độ khó: Tất cả" },
              { value: "Hard", label: "Khó (Chuyên nghiệp)" },
              { value: "Medium", label: "Trung bình" },
              { value: "Easy", label: "Cơ bản" },
            ]}
          />

          <div className="inline-flex rounded-xl bg-white dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Hiển thị dạng thẻ"
              className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === "grid"
                  ? "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Thẻ</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              aria-label="Hiển thị dạng bảng"
              className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === "table"
                  ? "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Bảng</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scenarios View: Grid or Table */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => router.push(`${APP_ROUTES.CLIENT_SCENARIOS_VIEW}?id=${item.id}`)}
              className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md transition cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5 gap-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                    {item.code} • {item.difficultyLabel}
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 inline-flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3" />
                    {item.duration}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-[16px] leading-snug text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 transition mb-1 line-clamp-2 min-h-[44px]">
                  {item.title}
                </h3>
                <p className="text-[12px] text-amber-600 dark:text-amber-400 font-semibold mb-3">
                  Nhân vật: {item.persona}
                </p>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 line-clamp-3 min-h-[60px] mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[12px] text-slate-500 dark:text-slate-400">
                  {item.practiceCount} lượt thực hành
                </span>

                <div className="flex items-center gap-3">
                  <Link
                    href={`${APP_ROUTES.CLIENT_SCENARIOS_VIEW}?id=${item.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-[12px] font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Chi tiết</span>
                  </Link>

                  <Link
                    href={`${APP_ROUTES.CLIENT_SCENARIOS_EDIT}?id=${item.id}&from=list`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-[12px] font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Cấu hình</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-800/50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Mã</th>
                  <th className="py-3.5 px-5">Tên kịch bản &amp; Nhân vật AI</th>
                  <th className="py-3.5 px-5">Độ khó</th>
                  <th className="py-3.5 px-5">Thời lượng</th>
                  <th className="py-3.5 px-5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-[13px]">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => router.push(`${APP_ROUTES.CLIENT_SCENARIOS_VIEW}?id=${item.id}`)}
                    className="hover:bg-white/80 dark:hover:bg-slate-800/40 transition cursor-pointer"
                  >
                    <td className="py-3.5 px-5 font-bold text-amber-700 dark:text-amber-400">
                      {item.code}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </div>
                      <div className="text-[12px] text-slate-500 dark:text-slate-400">
                        {item.persona}
                      </div>
                    </td>
                    <td className="py-3.5 px-5">
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        {item.difficultyLabel}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 dark:text-slate-300">
                      {item.duration}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-3">
                        <Link
                          href={`${APP_ROUTES.CLIENT_SCENARIOS_VIEW}?id=${item.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[12.5px] font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Chi tiết</span>
                        </Link>
                        <Link
                          href={`${APP_ROUTES.CLIENT_SCENARIOS_EDIT}?id=${item.id}&from=list`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[12.5px] font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                          <span>Cấu hình</span>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClientScenariosPage;
