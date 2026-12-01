"use client";

import React, { useState, useRef } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { SelectDropdown } from "@/components/common/SelectDropdown";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function EmployeeSettingsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [fullName, setFullName] = useState("Nguyễn Hoàng Long");
  const [email, setEmail] = useState("long.nguyen@landmarkdining.vn");
  const [phone, setPhone] = useState("0908 654 412");
  const [micDevice, setMicDevice] = useState("default");
  const [voiceSpeed, setVoiceSpeed] = useState("1.0");
  const [autoRecord, setAutoRecord] = useState(true);
  const [notifyFeedback, setNotifyFeedback] = useState(true);
  const [notifyWeeklySop, setNotifyWeeklySop] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  useGSAP(
    () => {
      gsap.from(".gsap-set-card", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb="Cài đặt tài khoản" />

      {savedNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[13px] font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Đã lưu cài đặt tài khoản thành công.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Personal Info & Password */}
          <div className="lg:col-span-7 space-y-6">
            {/* Personal Info */}
            <section className="gsap-set-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-5">
              <div>
                <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">
                  Thông tin cá nhân
                </h2>
                <p className="text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Thông tin hiển thị trên hồ sơ đào tạo và báo cáo đánh giá của chi nhánh.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Email công việc
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Chi nhánh &amp; Vai trò
                  </label>
                  <input
                    type="text"
                    disabled
                    value="The Landmark Dining • Sommelier Level 2"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-[13.5px] text-slate-500 dark:text-slate-400 cursor-not-allowed"
                  />
                </div>
              </div>
            </section>

            {/* Security / Password */}
            <section className="gsap-set-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
              <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">
                Đổi mật khẩu
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Mật khẩu hiện tại
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Mật khẩu mới
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Xác nhận mật khẩu
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Audio & Notifications */}
          <div className="lg:col-span-5 space-y-6">
            {/* Audio & Roleplay Settings */}
            <section className="gsap-set-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-5">
              <div>
                <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">
                  Âm thanh &amp; Phiên thực hành
                </h2>
                <p className="text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Tùy chỉnh thiết bị thu âm và tốc độ hội thoại khi luyện tập Role-play.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Micro đầu vào
                  </label>
                  <SelectDropdown
                    value={micDevice}
                    onChange={setMicDevice}
                    ariaLabel="Micro đầu vào"
                    options={[
                      { value: "default", label: "Mặc định hệ thống" },
                      { value: "headset", label: "Tai nghe Bluetooth / Headset" },
                      { value: "usb", label: "Micro rời (USB Condenser)" },
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Tốc độ phản hồi giọng nói
                  </label>
                  <SelectDropdown
                    value={voiceSpeed}
                    onChange={setVoiceSpeed}
                    ariaLabel="Tốc độ phản hồi giọng nói"
                    options={[
                      { value: "0.9", label: "0.9x (Chậm, dễ nghe)" },
                      { value: "1.0", label: "1.0x (Tiêu chuẩn tự nhiên)" },
                      { value: "1.15", label: "1.15x (Nhanh, áp lực cao)" },
                    ]}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[13.5px] font-semibold text-slate-900 dark:text-white">
                    Tự động bật Micro khi vào phiên
                  </div>
                  <div className="text-[12px] text-slate-500 dark:text-slate-400">
                    Thu âm ngay khi bắt đầu thực hành.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoRecord}
                  onClick={() => setAutoRecord(!autoRecord)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                    autoRecord ? "bg-amber-600" : "bg-slate-300 dark:bg-slate-700"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      autoRecord ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* Notifications */}
            <section className="gsap-set-card bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4">
              <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">
                Thông báo
              </h2>

              <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[13.5px] font-semibold text-slate-900 dark:text-white">
                      Nhận xét 1-1 từ Quản lý
                    </div>
                    <div className="text-[12px] text-slate-500 dark:text-slate-400">
                      Báo ngay khi quản lý phản hồi phiên luyện tập.
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={notifyFeedback}
                    onClick={() => setNotifyFeedback(!notifyFeedback)}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                      notifyFeedback ? "bg-amber-600" : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                        notifyFeedback ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="pt-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[13.5px] font-semibold text-slate-900 dark:text-white">
                      Nhắc lịch kiểm tra SOP tuần
                    </div>
                    <div className="text-[12px] text-slate-500 dark:text-slate-400">
                      Nhắc trước hạn hoàn thành bài test định kỳ.
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={notifyWeeklySop}
                    onClick={() => setNotifyWeeklySop(!notifyWeeklySop)}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                      notifyWeeklySop ? "bg-amber-600" : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                        notifyWeeklySop ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="min-h-[42px] px-6 py-2.5 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:text-slate-950 inline-flex items-center gap-2 shadow-sm cursor-pointer transition"
          >
            <Save className="w-4 h-4" />
            <span>Lưu thay đổi</span>
          </button>
        </div>
      </form>
    </div>
  );
}
