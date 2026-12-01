"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import LiquidVoice from "@/components/pinui/LiquidVoice";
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
    initials: "HL",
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
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
      });

      gsap.to(".gsap-call-ring", {
        scale: 1.28,
        opacity: 0,
        duration: 2.2,
        repeat: -1,
        ease: "sine.out",
      });

      gsap.to(".gsap-ambient-glow", {
        scale: 1.12,
        opacity: 0.16,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  useGSAP(
    () => {
      if (isRecording) {
        gsap.to(".gsap-voice-bar", {
          scaleY: 1,
          duration: 0.45,
          stagger: {
            each: 0.09,
            from: "center",
            repeat: -1,
            yoyo: true,
          },
          ease: "sine.inOut",
        });
      } else {
        gsap.killTweensOf(".gsap-voice-bar");
        gsap.to(".gsap-voice-bar", {
          scaleY: 0.22,
          duration: 0.25,
          ease: "power2.out",
        });
      }
    },
    { scope: containerRef, dependencies: [isRecording] }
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
      initials: "HL",
      name: "Sommelier (Bạn)",
      time: formatTime(secondsElapsed),
      text: inputText.trim(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  const handleVoiceSend = (durationMs: number) => {
    const secs = Math.max(1, Math.round(durationMs / 1000));
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "trainee",
      initials: "HL",
      name: "Sommelier (Bạn)",
      time: formatTime(secondsElapsed),
      text: `Dạ thưa quý khách, trước khi rót thử, em sẽ kiểm tra mùi ẩm mốc trên nút bần để loại trừ lỗi TCA và đo lại nhiệt độ chai vang ở mức chuẩn 16°C ạ. (Thu âm ${secs}s)`,
    };
    setMessages((prev) => [...prev, newMsg]);
    setIsRecording(true);
  };

  return (
    <div ref={containerRef} className="space-y-5">
      <EmployeeHeader breadcrumb="Phòng thực hành Role-play" />

      {/* Clean, Airy Top Session Bar */}
      <div className="gsap-session-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3.5 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3.5 min-w-0">
          <Link
            href={APP_ROUTES.ROLEPLAY}
            className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-500/50 flex items-center justify-center transition shrink-0"
            aria-label="Quay lại chọn kịch bản"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="min-w-0">
            <h1 className="text-[15px] sm:text-base font-bold text-slate-900 dark:text-white truncate">
              Xử lý Khiếu nại Vang bị chua &amp; Nhiệt độ sai
            </h1>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              Khách VVIP: <strong className="text-slate-700 dark:text-slate-200">Jean-Paul</strong> • SOP-FNB-04
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsRecording(!isRecording)}
            className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
              isRecording
                ? "bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/70"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isRecording ? "bg-red-500" : "bg-slate-400"
              }`}
            />
            {isRecording ? "Đang ghi âm" : "Đã tạm dừng"}
          </button>

          <div className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[12.5px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
            <span className="font-bold text-slate-900 dark:text-white">
              {formatTime(secondsElapsed)}
            </span>{" "}
            / 10:00
            <span className="mx-2 text-slate-300 dark:text-slate-600">•</span>
            Lượt <span className="font-bold text-slate-900 dark:text-white">{messages.length}/8</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Live Stage & Transcript */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Clean Dark Live Call Stage */}
        <div className="gsap-session-card lg:col-span-7 relative bg-[#0b1324] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between min-h-[470px] overflow-hidden shadow-lg">
          {/* Subtle ambient breathing glow */}
          <div className="gsap-ambient-glow pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />

          {/* Top Call Status Row */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-slate-100 text-[12px] font-medium">
              Tâm lý khách: <strong className="text-white">Nghi ngại &amp; Khắt khe</strong>
            </span>

            <span className="text-[12px] font-medium text-emerald-400 inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Cuộc gọi đang kết nối
            </span>
          </div>

          {/* Center Call Persona */}
          <div className="relative z-10 flex flex-col items-center justify-center my-8 text-center">
            <div className="relative flex items-center justify-center">
              {isRecording && (
                <span className="gsap-call-ring absolute w-20 h-20 rounded-full border border-amber-400/45" />
              )}
              <div className="w-20 h-20 rounded-full bg-slate-800/90 border border-amber-400/60 flex items-center justify-center shadow-md">
                <span className="text-xl font-bold tracking-wider text-amber-300">JP</span>
              </div>
            </div>

            <h2 className="mt-4 text-base font-bold text-white">
              Jean-Paul
            </h2>
            <p className="text-[12.5px] text-slate-400 mt-0.5">
              {isRecording
                ? "Master Sommelier • Đang lắng nghe qua Micro"
                : "Master Sommelier • Micro đang tắt"}
            </p>

            {/* Minimalist GSAP Voice Bars */}
            <div className="flex items-center justify-center gap-1 h-5 mt-3.5" aria-hidden="true">
              {[0.35, 0.55, 0.4, 0.6, 0.35].map((initialScale, idx) => (
                <span
                  key={idx}
                  className={`gsap-voice-bar w-1 h-5 rounded-full origin-center transition-colors duration-300 ${
                    isRecording ? "bg-amber-400/80" : "bg-slate-700"
                  }`}
                  style={{ transform: `scaleY(${initialScale})` }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Floating SOP Hint Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Gợi ý SOP-FNB-04
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                Ưu tiên cao
              </span>
            </div>
            <p className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              Giải thích quy trình mở rượu chuẩn xác tại bàn, chủ động đề xuất đo lại nhiệt độ bằng
              nhiệt kế laser không tiếp xúc hoặc mở chai dự phòng ở nhiệt độ lý tưởng (16°C).
            </p>
          </div>
        </div>

        {/* Right: Hội thoại Transcript Panel */}
        <div className="gsap-session-card lg:col-span-5 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xs min-h-[470px] max-h-[550px]">
          <div className="px-5 py-3.5 bg-white/70 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-[14px] font-bold text-slate-900 dark:text-white">
              Hội thoại
            </span>
            <span className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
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
                    <span className="text-[12px] font-semibold text-slate-800 dark:text-slate-200">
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

      {/* Bottom Action Bar */}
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

        <div className="flex flex-col sm:flex-row items-center justify-between md:justify-end gap-3.5">
          <div className="w-[310px] h-[104px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0 shadow-xs">
            <LiquidVoice
              theme="dark"
              fill
              onSend={handleVoiceSend}
              onCancel={() => setIsRecording(false)}
            />
          </div>

          <button
            type="button"
            onClick={() => router.push(APP_ROUTES.EMPLOYEE_ROLEPLAY_FEEDBACK)}
            className="min-h-[42px] px-5 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:text-slate-950 shadow-sm shadow-amber-600/20 flex items-center gap-2 transition cursor-pointer shrink-0"
          >
            <span>Kết thúc</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
