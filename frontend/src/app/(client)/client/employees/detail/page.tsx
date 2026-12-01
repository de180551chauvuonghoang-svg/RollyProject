"use client";

import React, { Suspense, useState, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Send,
  CheckCircle2,
  Clock,
  FileText,
  Eye,
  X,
  AlertTriangle,
  MessageSquare,
} from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface SessionEvaluation {
  id: string;
  code: string;
  title: string;
  date: string;
  duration: string;
  score: number;
  status: string;
  pillars: { label: string; score: number }[];
  strengths: string;
  improvements: string;
  transcriptExcerpt: { speaker: string; text: string }[];
}

const sessionHistory: SessionEvaluation[] = [
  {
    id: "1",
    code: "SOP-FNB-04",
    title: "Xử lý Khiếu nại Vang bị chua & Nhiệt độ sai",
    date: "24/10/2024",
    duration: "04:31 (8 lượt)",
    score: 88,
    status: "Đạt chuẩn",
    pillars: [
      { label: "Tuân thủ SOP", score: 92 },
      { label: "Kiểm soát cảm xúc", score: 88 },
      { label: "Giải pháp nghiệp vụ", score: 85 },
      { label: "Ngữ điệu (130 wpm)", score: 90 },
      { label: "Tốc độ phản xạ", score: 84 },
    ],
    strengths:
      "Mở đầu tinh tế, nhận lỗi nhanh chóng và chủ động đề xuất kiểm tra nhiệt độ bằng nhiệt kế laser tại bàn.",
    improvements:
      "Cần giải thích rõ hơn thao tác kiểm tra mùi ẩm mốc trên nút bần (lỗi TCA) trước khi rót thử cho khách VVIP.",
    transcriptExcerpt: [
      {
        speaker: "Jean-Paul (Khách VVIP)",
        text: "Chai Burgundy này nhiệt độ phục vụ quá ấm, vị chua lại gắt bất thường.",
      },
      {
        speaker: "Lê Bảo Trâm",
        text: "Dạ kính thưa quý khách, em rất lấy làm tiếc. Em xin phép kiểm tra lại nhiệt độ tại bàn và chuẩn bị ngay chai mới ở 16°C ạ.",
      },
    ],
  },
  {
    id: "2",
    code: "SOP-FNB-02",
    title: "Bàn VIP Dị ứng nấm & Đổi món đột xuất",
    date: "22/10/2024",
    duration: "05:40 (10 lượt)",
    score: 92,
    status: "Đạt chuẩn",
    pillars: [
      { label: "Tuân thủ SOP", score: 95 },
      { label: "Kiểm soát cảm xúc", score: 92 },
      { label: "Giải pháp nghiệp vụ", score: 90 },
      { label: "Ngữ điệu (130 wpm)", score: 91 },
      { label: "Tốc độ phản xạ", score: 90 },
    ],
    strengths:
      "Xác nhận chính xác dị ứng nấm Truffle, phối hợp kịp thời với Bếp trưởng và đề xuất món thay thế tương xứng đẳng cấp Tasting Menu.",
    improvements: "Có thể bổ sung thêm lời hỏi thăm sau khi món mới được phục vụ 3 phút.",
    transcriptExcerpt: [
      {
        speaker: "Ngài Arthur (Khách VVIP)",
        text: "Sốt này có nấm Truffle không? Tôi đã báo dị ứng nấm từ khi đặt bàn!",
      },
      {
        speaker: "Lê Bảo Trâm",
        text: "Dạ em xin lỗi quý khách vì sơ suất này. Em xin phép thu hồi đĩa ngay lập tức và làm việc với Bếp trưởng để thay thế món mới an toàn tuyệt đối ạ.",
      },
    ],
  },
  {
    id: "3",
    code: "SOP-FNB-01",
    title: "Nghi thức đón tiếp khách VVIP trễ hẹn",
    date: "19/10/2024",
    duration: "03:55 (6 lượt)",
    score: 78,
    status: "Cần ôn tập",
    pillars: [
      { label: "Tuân thủ SOP", score: 76 },
      { label: "Kiểm soát cảm xúc", score: 82 },
      { label: "Giải pháp nghiệp vụ", score: 75 },
      { label: "Ngữ điệu (130 wpm)", score: 80 },
      { label: "Tốc độ phản xạ", score: 77 },
    ],
    strengths: "Giữ thái độ niềm nở, dẫn bàn gọn gàng.",
    improvements:
      "Chưa chủ động đề xuất welcome drink trong thời gian chờ sắp xếp lại bàn VIP và phản xạ trả lời hơi chậm (> 3.5 giây).",
    transcriptExcerpt: [
      {
        speaker: "Khách VVIP",
        text: "Tôi đặt bàn lúc 19:00 nhưng kẹt xe nên đến 19:35 mới tới, bàn của tôi còn giữ không?",
      },
      {
        speaker: "Lê Bảo Trâm",
        text: "Dạ quý khách đợi em kiểm tra lại sơ đồ bàn một chút ạ...",
      },
    ],
  },
];

const employeeProfiles: Record<
  string,
  { initials: string; name: string; code: string; role: string; branch: string; level: string; avgScore: string }
> = {
  tram: {
    initials: "BT",
    name: "Lê Bảo Trâm",
    code: "EMP-2024-089",
    role: "Sommelier Apprentice",
    branch: "The Landmark Q.1",
    level: "Palace Standard Level 2",
    avgScore: "85.0",
  },
  long: {
    initials: "HL",
    name: "Nguyễn Hoàng Long",
    code: "EMP-2024-012",
    role: "Head Sommelier",
    branch: "The Landmark Q.1",
    level: "Palace Standard Level 2",
    avgScore: "84.2",
  },
  anh: {
    initials: "MA",
    name: "Trần Mai Anh",
    code: "EMP-2024-015",
    role: "Captain (Trưởng ca)",
    branch: "The Landmark Q.1",
    level: "Palace Standard Level 2",
    avgScore: "82.0",
  },
  bao: {
    initials: "QB",
    name: "Lê Quốc Bảo",
    code: "EMP-2024-023",
    role: "Bartender Specialist",
    branch: "Bistro Trung tâm",
    level: "Palace Standard Level 1",
    avgScore: "76.5",
  },
  linh: {
    initials: "TL",
    name: "Phạm Thùy Linh",
    code: "EMP-2024-031",
    role: "Hostess Trưởng",
    branch: "The Landmark Q.1",
    level: "Palace Standard Level 2",
    avgScore: "93.0",
  },
  duc: {
    initials: "MĐ",
    name: "Võ Minh Đức",
    code: "EMP-2024-044",
    role: "Food Runner",
    branch: "Grand Heritage Lounge",
    level: "Palace Standard Level 1",
    avgScore: "74.5",
  },
  default: {
    initials: "BT",
    name: "Lê Bảo Trâm",
    code: "EMP-2024-089",
    role: "Trainee Waitstaff / Sommelier Apprentice",
    branch: "The Landmark Dining Lounge (Chi nhánh Q.1)",
    level: "Palace Standard Level 2",
    avgScore: "85.0",
  },
};

function ClientEmployeeDetailContent() {
  const searchParams = useSearchParams();
  const empId = searchParams.get("id") || "default";
  const fromParam = searchParams.get("from");
  const profile = employeeProfiles[empId] || employeeProfiles.default;

  const backHref =
    fromParam === "dashboard"
      ? APP_ROUTES.CLIENT_DASHBOARD
      : fromParam === "all"
      ? APP_ROUTES.CLIENT_EMPLOYEES_ALL
      : APP_ROUTES.CLIENT_EMPLOYEES;

  const backLabel =
    fromParam === "dashboard"
      ? "Quay lại Tổng quan chi nhánh"
      : fromParam === "all"
      ? "Quay lại Danh bạ nhân sự"
      : "Quay lại Quản lý nhân sự";

  const containerRef = useRef<HTMLDivElement>(null);
  const feedbackInputRef = useRef<HTMLTextAreaElement>(null);
  const [selectedSession, setSelectedSession] = useState<SessionEvaluation | null>(null);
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

  const handleCommentOnSession = (session: SessionEvaluation) => {
    setFeedbackText(`[${session.code} - ${session.date}] `);
    setSelectedSession(null);
    setTimeout(() => {
      feedbackInputRef.current?.focus();
    }, 50);
  };

  return (
    <div ref={containerRef} className="space-y-6">
      <ClientHeader breadcrumb="Hồ sơ Năng lực & Nhận xét 1-1" />

      <div className="gsap-emp-detail flex items-center justify-between">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </Link>
      </div>

      {/* Profile Header Card */}
      <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="gsap-emp-detail p-6 sm:p-8 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-white font-black text-lg flex items-center justify-center shrink-0">
              {profile.initials}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {profile.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Đang hoạt động
                </span>
              </div>
              <div className="text-[13px] font-medium text-slate-600 dark:text-slate-300">
                Mã: <strong>{profile.code}</strong> • {profile.role}
              </div>
              <div className="text-[12px] text-slate-500 dark:text-slate-400">
                The Landmark Dining Lounge (Chi nhánh Q.1) • Tham gia: 15/09/2024 (40 ngày rèn luyện) • Cấp độ:{" "}
                <strong className="text-amber-700 dark:text-amber-400">{profile.level}</strong>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
            <div className="text-left lg:text-right">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                ĐIỂM THỰC CHIẾN TB
              </div>
              <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
                {profile.avgScore} <span className="text-sm font-semibold text-slate-400">/ 100</span>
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
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Lịch sử Phiên Luyện tập
              </h3>
              <span className="text-[11.5px] text-slate-500 dark:text-slate-400">
                Bấm để xem chi tiết đánh giá Role-play
              </span>
            </div>

            <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {sessionHistory.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSession(item)}
                  className="w-full py-3.5 px-3 -mx-3 rounded-xl flex items-center justify-between gap-3 text-left hover:bg-white dark:hover:bg-slate-800/70 transition cursor-pointer group"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                      {item.code} • {item.date}
                    </div>
                    <div className="text-[13.5px] font-semibold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 transition truncate">
                      {item.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-sm font-black text-slate-900 dark:text-white">
                        {item.score}/100
                      </div>
                      <div
                        className={`text-[11px] font-semibold ${
                          item.score >= 85
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {item.status}
                      </div>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-amber-100 dark:group-hover:bg-amber-950/60 text-slate-500 group-hover:text-amber-700 dark:group-hover:text-amber-400 flex items-center justify-center transition">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>
                </button>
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
                ref={feedbackInputRef}
                rows={4}
                required
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Nhập đánh giá chi tiết về thái độ, nghiệp vụ SOP hoặc điểm cần khắc phục..."
                className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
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

      {/* Role-play Evaluation Detail Modal for Manager */}
      {selectedSession && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedSession(null)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-[#f6f7f9] dark:bg-slate-800/60">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    {selectedSession.code}
                  </span>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">
                    {selectedSession.date} • {selectedSession.duration}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {selectedSession.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition cursor-pointer"
                aria-label="Đóng chi tiết đánh giá"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5">
              {/* Score & 5 Pillars */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/50">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Đánh giá tổng hợp AI
                  </div>
                  <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                    Trạng thái: <strong>{selectedSession.status}</strong>
                  </div>
                </div>
                <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
                  {selectedSession.score}
                  <span className="text-sm font-semibold text-slate-400"> / 100</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Điểm 5 trụ cột năng lực
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedSession.pillars.map((p) => (
                    <div
                      key={p.label}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {p.label}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {p.score}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{ width: `${p.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/60 space-y-1">
                  <div className="text-[11.5px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Điểm sáng thực hiện
                  </div>
                  <p className="text-[12.5px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedSession.strengths}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 space-y-1">
                  <div className="text-[11.5px] font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Điểm cần cải thiện
                  </div>
                  <p className="text-[12.5px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedSession.improvements}
                  </p>
                </div>
              </div>

              {/* Transcript Excerpt */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Trích đoạn hội thoại nổi bật
                </div>
                <div className="space-y-2">
                  {selectedSession.transcriptExcerpt.map((line, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-[12.5px]"
                    >
                      <span className="font-bold text-slate-900 dark:text-white">
                        {line.speaker}:{" "}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">“{line.text}”</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-[#f6f7f9] dark:bg-slate-800/60 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => handleCommentOnSession(selectedSession)}
                className="min-h-[40px] px-4 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Viết nhận xét cho phiên này</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ClientEmployeeDetailPage() {
  return (
    <Suspense fallback={null}>
      <ClientEmployeeDetailContent />
    </Suspense>
  );
}
