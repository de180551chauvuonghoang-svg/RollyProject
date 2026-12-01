"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, Pause, Play, CheckCircle2 } from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface QuizQuestion {
  id: number;
  tag: string;
  points: number;
  question: string;
  contextTitle: string;
  contextBody: string;
  options: { key: string; text: string }[];
  correctKey: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    tag: "KIẾN THỨC CƠ BẢN",
    points: 15,
    question: "Nhiệt độ bảo quản tiêu chuẩn tại hầm rượu đối với các dòng vang cao cấp là bao nhiêu?",
    contextTitle: "Tiêu chuẩn hầm rượu",
    contextBody: "Kho lưu trữ chính tại The Landmark yêu cầu kiểm soát nhiệt độ và độ ẩm ổn định 24/7.",
    options: [
      { key: "A", text: "8°C – 10°C với độ ẩm 40% RH" },
      { key: "B", text: "14.5°C với độ ẩm 70% RH" },
      { key: "C", text: "20°C – 22°C nhiệt độ phòng" },
      { key: "D", text: "4°C tương đương tủ bảo quản thực phẩm tươi sống" },
    ],
    correctKey: "B",
  },
  {
    id: 2,
    tag: "THAO TÁC KỸ THUẬT",
    points: 20,
    question: "Đối với chai vang niên vụ cổ trên 15 năm tuổi, cần chuẩn bị chai trước giờ phục vụ tối thiểu bao lâu?",
    contextTitle: "Xử lý trầm tích tự nhiên",
    contextBody: "Vang lâu năm thường có lượng cặn tự nhiên (sediment) lắng dọc theo thân chai.",
    options: [
      { key: "A", text: "Dựng đứng chai tối thiểu 24 giờ trước giờ phục vụ để cặn lắng về đáy." },
      { key: "B", text: "Lắc nhẹ chai trước khi mở 15 phút để hòa tan trầm tích." },
      { key: "C", text: "Đặt nằm ngang trên khay đá suốt 2 giờ trước khi mở." },
      { key: "D", text: "Không cần chuẩn bị trước, có thể rót trực tiếp ngay khi lấy từ kệ." },
    ],
    correctKey: "A",
  },
  {
    id: 3,
    tag: "TÌNH HUỐNG THỰC TẾ (CRITICAL SCENARIO)",
    points: 25,
    question:
      "Khi mở chai Château Margaux 2005, nút bần bị nứt gãy một nửa và phần còn lại kẹt sâu trong cổ chai trong khi khách VIP đang theo dõi trực tiếp. Thao tác xử lý chuẩn xác nhất của Sommelier là gì?",
    contextTitle: "Bàn VIP 01 • Vintage 2005",
    contextBody:
      "Khách quen hạng Diamond của nhà hàng, dùng bữa tối cùng đối tác quốc tế. Chai vang đã lưu kho 20 năm tại hầm rượu chính, có nguy cơ lỗi nút bần tự nhiên (dry/fragile cork).",
    options: [
      {
        key: "A",
        text: "Dùng dao Sommelier cố gắng ấn nửa nút bần còn lại xuống đáy chai rồi tiến hành rót vang qua lọc decanter ngay lập tức.",
      },
      {
        key: "B",
        text: "Giữ bình tĩnh, nhẹ nhàng cúi đầu xin lỗi khách. Dùng kẹp hai chấu chuyên dụng (The Durand / Ah-So opener) luồn xoay rút nửa nút bần còn lại mà không làm vỡ vụn cặn vào rượu.",
      },
      {
        key: "C",
        text: "Đem chai vang ngay lập tức vào quầy bar pha chế phía sau để nhân viên pha chế dùng kìm chuyên dụng kéo ra.",
      },
      {
        key: "D",
        text: "Tự ý đổi sang một chai vang khác rẻ tiền hơn mà không thông báo cho khách.",
      },
    ],
    correctKey: "B",
  },
  {
    id: 4,
    tag: "DỤNG CỤ & PHỤC VỤ",
    points: 20,
    question: "Vị trí cắt vỏ bọc kim loại (capsule) đạt chuẩn trên cổ chai vang là ở đâu?",
    contextTitle: "Nghi thức cắt Capsule",
    contextBody: "Đảm bảo vệ sinh miệng chai và tránh rượu tiếp xúc với phần vỏ thiếc khi rót.",
    options: [
      { key: "A", text: "Cắt ngay sát mép trên cùng của miệng chai." },
      { key: "B", text: "Cắt phía dưới vành gờ cổ chai (lower lip) khoảng 0.5cm." },
      { key: "C", text: "Xé toàn bộ lớp vỏ bọc xuống tận vai chai." },
      { key: "D", text: "Không cần cắt, đâm trực tiếp đồ khui xuyên qua lớp vỏ bọc." },
    ],
    correctKey: "B",
  },
  {
    id: 5,
    tag: "NGHI THỨC BÀN TIỆC",
    points: 20,
    question: "Sau khi người chủ tiệc (Host) gật đầu xác nhận chất lượng rượu, thứ tự rót phục vụ chuẩn tại bàn VIP là gì?",
    contextTitle: "Thứ tự phục vụ 5 Sao",
    contextBody: "Bàn tiệc gồm 4 khách (2 nữ, 2 nam trong đó có 1 chủ tiệc).",
    options: [
      { key: "A", text: "Rót đầy ly cho chủ tiệc trước, sau đó rót theo chiều ngược kim đồng hồ." },
      { key: "B", text: "Ưu tiên rót cho khách nữ lớn tuổi, khách nữ, khách nam và cuối cùng là chủ tiệc." },
      { key: "C", text: "Rót ngẫu nhiên cho người ngồi gần Sommelier nhất." },
      { key: "D", text: "Mời khách tự rót để thể hiện sự tự nhiên." },
    ],
    correctKey: "B",
  },
];

export default function CourseQuizPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIdx, setCurrentIdx] = useState(2); // Default to question 3 like Figma preview
  const [answers, setAnswers] = useState<Record<number, string>>({ 1: "B", 2: "A", 3: "B" });
  const [secondsLeft, setSecondsLeft] = useState(524);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      gsap.from(".gsap-quiz-card", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [paused]);

  const q = quizQuestions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / quizQuestions.length) * 100);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSubmit = () => {
    let total = 0;
    for (const item of quizQuestions) {
      if (answers[item.id] === item.correctKey) {
        total += item.points;
      }
    }
    const status = total >= 85 ? "pass" : "fail";
    router.push(`${APP_ROUTES.EMPLOYEE_QUIZ_RESULT}?status=${status}&score=${total}`);
  };

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb="Bài kiểm tra kiến thức SOP" />

      {/* Top Quiz Header Bar */}
      <div className="gsap-quiz-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-start sm:items-center gap-3">
          <Link
            href={APP_ROUTES.EMPLOYEE_LESSON}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              SOP-FNB-04 • CHUẨN ĐẠT MICHELIN ≥ 85 / 100 ĐIỂM
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Kiểm tra Nghiệp vụ Khai mở &amp; Chiết vang Decanter
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-[13px] font-bold text-slate-900 dark:text-white">
            <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{formatTime(secondsLeft)}</span>
          </div>

          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-800 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? "Tiếp tục" : "Tạm dừng"}</span>
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="min-h-[40px] px-4 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm cursor-pointer"
          >
            Nộp bài sớm
          </button>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="gsap-quiz-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-2xs">
        <div className="flex items-center justify-between text-[12.5px] font-semibold mb-2">
          <span className="text-slate-600 dark:text-slate-300">
            Tiến trình thẩm định: <strong className="text-slate-900 dark:text-white">Câu hỏi 0{q.id} trên tổng 0{quizQuestions.length}</strong>
          </span>
          <span className="text-amber-700 dark:text-amber-400 font-bold">{progressPercent}% Hoàn thành</span>
        </div>
        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main 2-Column Quiz Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Question & Options */}
        <div className="gsap-quiz-card lg:col-span-8 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                {q.tag}
              </span>
              <span className="text-[12px] font-bold text-slate-500 dark:text-slate-400">
                {q.points} Điểm Thẩm Định
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
              {q.question}
            </h2>

            <div className="space-y-3 pt-2">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                    className={`w-full text-left p-4 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                      selected
                        ? "bg-amber-50 dark:bg-amber-950/30 border-amber-400 dark:border-amber-600 text-slate-900 dark:text-white shadow-2xs"
                        : "bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-300 dark:hover:border-amber-700"
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 mt-0.5 border ${
                        selected
                          ? "bg-amber-600 border-amber-600 text-white"
                          : "bg-[#f6f7f9] dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {opt.key}
                    </span>
                    <div className="flex-1 text-[13.5px] leading-relaxed">
                      <span className="font-medium">{opt.text}</span>
                      {selected && (
                        <span className="ml-2 inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Đã chọn
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              Câu trước
            </button>

            {currentIdx < quizQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(quizQuestions.length - 1, i + 1))}
                className="min-h-[42px] px-5 py-2 rounded-xl text-[13px] font-bold bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 cursor-pointer"
              >
                Câu tiếp theo
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="min-h-[42px] px-6 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:text-slate-950 cursor-pointer"
              >
                Hoàn tất &amp; Nộp bài
              </button>
            )}
          </div>
        </div>

        {/* Right Context & Navigator */}
        <div className="gsap-quiz-card lg:col-span-4 space-y-4">
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              BỐI CẢNH NGHIỆP VỤ
            </div>
            <h3 className="text-[14px] font-bold text-slate-900 dark:text-white">
              {q.contextTitle}
            </h3>
            <p className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {q.contextBody}
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Danh sách câu hỏi
            </div>
            <div className="grid grid-cols-5 gap-2">
              {quizQuestions.map((item, idx) => {
                const isCurrent = idx === currentIdx;
                const isAnswered = Boolean(answers[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-xl text-[13px] font-bold border transition cursor-pointer ${
                      isCurrent
                        ? "bg-amber-600 border-amber-600 text-white"
                        : isAnswered
                          ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300"
                          : "bg-[#f6f7f9] dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    0{item.id}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
