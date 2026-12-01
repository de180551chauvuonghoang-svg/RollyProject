"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Mic,
  MicOff,
  Send,
  Lightbulb,
  MessageSquare,
  Star,
  Volume2,
  PhoneCall,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface ChatMessage {
  id: string;
  sender: "guest" | "trainee";
  initials: string;
  name: string;
  time: string;
  text: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: "1",
    sender: "guest",
    initials: "JP",
    name: "Jean-Paul (Khách VVIP)",
    time: "01:15",
    text: "Nhân viên, chai Burgundy này hình như nhiệt độ phục vụ quá ấm, vị chua lại gắt bất thường. Em có chắc là đã bảo quản đúng chuẩn 16°C không?",
  },
  {
    id: "2",
    sender: "trainee",
    initials: "BẠN",
    name: "Sommelier (Bạn)",
    time: "02:04",
    text: "Dạ kính thưa quý khách, em rất lấy làm tiếc về trải nghiệm chưa trọn vẹn này. Em xin phép được kiểm tra lại nhiệt độ tại bàn và lập tức chuẩn bị một chai mới được bảo quản lạnh chuẩn xác từ hầm rượu để phục vụ quý khách ngay ạ.",
  },
  {
    id: "3",
    sender: "guest",
    initials: "JP",
    name: "Jean-Paul (Khách VVIP)",
    time: "03:10",
    text: "Được rồi, tôi đánh giá cao thái độ nhận lỗi nhanh. Nhưng em hãy giải thích cụ thể quy trình kiểm tra thử nút bần của nhà hàng trước khi rót cho tôi.",
  },
];

export default function RoleplaySessionPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(true);
  const [secondsElapsed, setSecondsElapsed] = useState(272); // 04:32

  useGSAP(
    () => {
      gsap.from(".gsap-session-card", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => (prev < 600 ? prev + 1 : 600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "trainee",
      initials: "BẠN",
      name: "Sommelier (Bạn)",
      time: formatTime(secondsElapsed),
      text: inputText.trim(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  return (
    <div ref={containerRef} className="space-y-5">
      <EmployeeHeader breadcrumb="LIVE STAGE • Phòng thực hành Role-play" />

      {/* Top Session Control Bar (Figma SCR-EMP-03) */}
      <div className="gsap-session-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3.5 sm:px-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={APP_ROUTES.ROLEPLAY}
            className="w-9 h-9 rounded-full border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950/60 flex items-center justify-center transition shrink-0"
            aria-label="Quay lại chọn kịch bản"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setIsRecording(!isRecording)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border flex items-center gap-1.5 shrink-0 transition cursor-pointer ${
              isRecording
                ? "bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/70"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isRecording ? "bg-red-500 animate-pulse" : "bg-slate-400"
              }`}
            />
            {isRecording ? "ĐANG GHI ÂM" : "ĐÃ TẠM DỪNG"}
          </button>

          <div className="min-w-0">
            <h1 className="text-[15px] sm:text-base font-bold text-slate-900 dark:text-white truncate">
              Kịch bản: Xử lý Khiếu nại Vang bị chua &amp; Nhiệt độ sai
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-0.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                Khách VVIP: Jean-Paul
              </span>
              <span className="text-[11px] font-semibold text-slate-400">SOP-FNB-04</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-600 dark:text-slate-300">
            Thời gian{" "}
            <span className="font-bold text-amber-700 dark:text-amber-400 tabular-nums ml-1">
              {formatTime(secondsElapsed)} / 10:00
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-600 dark:text-slate-300">
            Lượt:{" "}
            <span className="font-bold text-slate-900 dark:text-white">
              {messages.length} / 8
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-[12px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Voice • 120ms • Ổn định
          </div>
        </div>
      </div>

      {/* Main 2-Column Live Stage & Transcript (Figma SCR-EMP-03) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Dark Live Call Stage */}
        <div className="gsap-session-card lg:col-span-7 relative bg-[#0b1324] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between min-h-[480px] overflow-hidden shadow-lg">
          {/* Subtle luxury ambient glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl" />

          {/* Top Call Stage Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 text-slate-800 text-[12px] font-semibold shadow-sm">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>Tâm lý khách:</span>
              <strong className="text-slate-900">Nghi ngại &amp; Khắt khe</strong>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-200 text-[11.5px] font-semibold">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>AI Voice Call đang kết nối</span>
              <Volume2 className="w-3.5 h-3.5 text-amber-400 ml-1" />
            </div>
          </div>

          {/* Center Call Avatar & Live Voice Visualizer */}
          <div className="relative z-10 flex flex-col items-center justify-center my-8 text-center">
            <div className="relative flex items-center justify-center">
              {isRecording && (
                <>
                  <span className="absolute w-32 h-32 rounded-full border border-amber-400/25 animate-ping" />
                  <span className="absolute w-28 h-28 rounded-full bg-amber-500/10 blur-md" />
                </>
              )}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-400/60 flex items-center justify-center shadow-xl">
                <span className="text-2xl font-black tracking-wider text-amber-300">JP</span>
              </div>
            </div>

            <h2 className="mt-4 text-base font-bold text-white">
              Jean-Paul • Master Sommelier (AI)
            </h2>
            <p className="text-[12.5px] text-slate-400 mt-1">
              {isRecording
                ? "Đang lắng nghe phản hồi của bạn qua Micro..."
                : "Micro đang tắt — Bạn có thể bật lại hoặc nhập văn bản bên dưới"}
            </p>

            {/* Voice Waveform Bars */}
            <div className="flex items-center justify-center gap-1.5 h-7 mt-4">
              {[14, 24, 18, 28, 20, 26, 14, 22, 16].map((h, idx) => (
                <span
                  key={idx}
                  className={`w-1 rounded-full transition-all duration-300 ${
                    isRecording
                      ? "bg-amber-400/85 animate-pulse"
                      : "bg-slate-700"
                  }`}
                  style={{
                    height: isRecording ? `${h}px` : "6px",
                    animationDelay: `${idx * 90}ms`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Floating SOP Hint Card inside Dark Stage */}
          <SpotlightCard
            spotlightColor="rgba(245, 158, 11, 0.14)"
            className="relative z-10 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 rounded-xl p-4 shadow-md"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    GỢI Ý SOP PHỤC VỤ VANG CAO CẤP (SOP-FNB-04)
                  </span>
                  <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                    Độ ưu tiên cao
                  </span>
                </div>
                <p className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Giải thích quy trình mở rượu chuẩn xác tại bàn, chủ động đề xuất đo lại nhiệt độ bằng
                  nhiệt kế laser không tiếp xúc hoặc mở chai dự phòng ở nhiệt độ lý tưởng (16°C).
                </p>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right: Hội thoại Transcript Panel */}
        <div className="gsap-session-card lg:col-span-5 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xs min-h-[480px] max-h-[560px]">
          <div className="px-5 py-3.5 bg-white/70 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[14px] font-bold text-slate-900 dark:text-white">
              <MessageSquare className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Hội thoại</span>
            </div>
            <span className="text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
              Cấp độ: Nâng cao
            </span>
          </div>

          <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-y-auto">
            {messages.map((m) => (
              <div key={m.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                        m.sender === "trainee"
                          ? "bg-amber-600 text-white"
                          : "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300"
                      }`}
                    >
                      {m.initials}
                    </span>
                    <span className="text-[12px] font-bold text-slate-800 dark:text-slate-200">
                      {m.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                    {m.time}
                  </span>
                </div>

                <div
                  className={`rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                    m.sender === "trainee"
                      ? "bg-amber-50 dark:bg-amber-950/40 text-slate-900 dark:text-slate-100 border border-amber-200 dark:border-amber-800/60"
                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  “{m.text}”
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
        </div>
      </div>

      {/* Bottom Action Bar: Text Fallback + Central Glowing Mic + End Session */}
      <div className="gsap-session-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 sm:px-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-2xs">
        <form onSubmit={handleSend} className="flex-1 flex items-center gap-2 max-w-xl">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Nhập câu trả lời bằng văn bản (nếu mic gặp sự cố)..."
            className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            aria-label="Gửi văn bản"
            className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-between md:justify-end gap-4">
          <button
            type="button"
            onClick={() => setIsRecording(!isRecording)}
            aria-label={isRecording ? "Tắt micro" : "Bật micro"}
            className={`w-13 h-13 rounded-full flex items-center justify-center transition cursor-pointer shadow-lg ${
              isRecording
                ? "bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-white ring-4 ring-amber-400/30 shadow-amber-500/30"
                : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
            }`}
          >
            {isRecording ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => router.push(APP_ROUTES.EMPLOYEE_ROLEPLAY_FEEDBACK)}
            className="min-h-[42px] px-5 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:text-slate-950 shadow-sm shadow-amber-600/20 flex items-center gap-2 transition cursor-pointer"
          >
            <span>Kết thúc</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
