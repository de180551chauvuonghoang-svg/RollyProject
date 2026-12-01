"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Send,
  Clock,
  CheckCircle2,
  AlertCircle,
  BookOpen,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { APP_ROUTES } from "@/constants/routes";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface ChatMessage {
  id: string;
  sender: "guest" | "trainee";
  name: string;
  time: string;
  text: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: "1",
    sender: "guest",
    name: "Jean-Paul (Khách VVIP)",
    time: "01:15",
    text: "Nhân viên, chai Burgundy này hình như nhiệt độ phục vụ quá ấm, vị chua lại gắt bất thường. Em có chắc là đã bảo quản đúng chuẩn 16°C không?",
  },
  {
    id: "2",
    sender: "trainee",
    name: "Sommelier (Bạn)",
    time: "02:04",
    text: "Dạ kính thưa quý khách, em rất lấy làm tiếc về trải nghiệm chưa trọn vẹn này. Em xin phép được kiểm tra lại nhiệt độ tại bàn và lập tức chuẩn bị một chai mới được bảo quản lạnh chuẩn xác từ hầm rượu để phục vụ quý khách ngay ạ.",
  },
  {
    id: "3",
    sender: "guest",
    name: "Jean-Paul (Khách VVIP)",
    time: "03:10",
    text: "Được rồi, tôi đánh giá cao thái độ nhận lỗi nhanh. Nhưng em hãy giải thích cụ thể quy trình kiểm tra thử nút bần của nhà hàng trước khi rót cho tôi.",
  },
];

export default function RoleplaySessionPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(328);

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
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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
      name: "Sommelier (Bạn)",
      time: "04:32",
      text: inputText.trim(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb="Phòng thực hành Role-play" />

      {/* Top Session Control Bar */}
      <div className="gsap-session-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <Link
            href={APP_ROUTES.ROLEPLAY}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition shrink-0"
            aria-label="Quay lại chọn kịch bản"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                SOP-FNB-04
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                ● Phiên đang diễn ra
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
              Xử lý Khiếu nại Vang bị chua &amp; Nhiệt độ sai
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-[12.5px] font-semibold text-slate-700 dark:text-slate-300">
            <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{formatTime(secondsLeft)} / 10:00</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[12.5px] font-semibold text-slate-700 dark:text-slate-300">
            Lượt thoại: <span className="text-slate-900 dark:text-white font-bold">{messages.length} / 8</span>
          </div>

          <button
            type="button"
            onClick={() => router.push(APP_ROUTES.EMPLOYEE_ROLEPLAY_FEEDBACK)}
            className="min-h-[40px] px-4 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 transition cursor-pointer"
          >
            Kết thúc &amp; Chấm điểm
          </button>
        </div>
      </div>

      {/* Main 2-Column Practice Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left/Center: Transcript & Voice/Text Controls */}
        <div className="gsap-session-card lg:col-span-8 bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xs min-h-[520px]">
          {/* Guest Context Header */}
          <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[13px] font-bold text-slate-900 dark:text-white">
                Khách hàng: Jean-Paul (Master Sommelier)
              </div>
              <div className="text-[11.5px] text-slate-500 dark:text-slate-400">
                Tâm lý khách: Khắt khe • Đang chờ giải thích quy trình thử nút bần
              </div>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              Cấp độ: Nâng cao
            </span>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-5 space-y-4 overflow-y-auto">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "trainee" ? "items-end" : "items-start"}`}
              >
                <div className="flex items-center gap-2 mb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>{m.name}</span>
                  <span>•</span>
                  <span>{m.time}</span>
                </div>
                <div
                  className={`max-w-xl rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                    m.sender === "trainee"
                      ? "bg-amber-50 dark:bg-amber-950/40 text-slate-900 dark:text-slate-100 border border-amber-200 dark:border-amber-800/60 rounded-tr-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-sm"
                  }`}
                >
                  “{m.text}”
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Input & Microphone Bar */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800">
            <form onSubmit={handleSend} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsRecording(!isRecording)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-[12.5px] font-bold flex items-center justify-center gap-2 border transition cursor-pointer shrink-0 ${
                  isRecording
                    ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                    : "bg-[#f6f7f9] dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                }`}
              >
                {isRecording ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                <span>{isRecording ? "Đang thu âm" : "Bật Micro"}</span>
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Nhập câu trả lời bằng văn bản (nếu mic gặp sự cố)..."
                className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
              />

              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
              >
                <span>Gửi</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Right: SOP Hints & Criteria Sidebar */}
        <div className="gsap-session-card lg:col-span-4 space-y-4">
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                GỢI Ý SOP-FNB-04
              </span>
              <span className="text-[10.5px] font-bold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                Độ ưu tiên cao
              </span>
            </div>

            <h3 className="text-[14px] font-bold text-slate-900 dark:text-white mb-3">
              Quy chuẩn xử lý vang lỗi &amp; kiểm tra nút bần
            </h3>

            <ul className="space-y-2.5 text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Kiểm tra nhiệt độ trực tiếp bằng nhiệt kế laser không tiếp xúc hoặc chuẩn bị chai dự phòng ở 16°C.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Giải thích rõ thao tác ngửi nút bần (kiểm tra lỗi TCA / mùi ẩm mốc) trước khi rót thử.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>Tuyệt đối không tranh luận đúng sai với khách; ưu tiên trải nghiệm hài lòng của bàn VIP.</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <h4 className="text-[12px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Tiêu chí chấm điểm phiên này
            </h4>
            <div className="space-y-2.5 text-[12.5px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">1. Thái độ &amp; Kính ngữ</span>
                <span className="font-bold text-slate-900 dark:text-white">30%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">2. Độ chuẩn từ khóa SOP</span>
                <span className="font-bold text-slate-900 dark:text-white">40%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">3. Phản xạ (&lt; 3 giây)</span>
                <span className="font-bold text-slate-900 dark:text-white">30%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
