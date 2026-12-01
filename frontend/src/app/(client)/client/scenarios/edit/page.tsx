"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, CheckCircle2 } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { APP_ROUTES } from "@/constants/routes";

export default function ClientEditScenarioPage() {
  const router = useRouter();
  const [title, setTitle] = useState("Bàn VIP Dị ứng nấm và Đổi món");
  const [code, setCode] = useState("RP-09");
  const [description, setDescription] = useState(
    "Khách VIP hạng Diamond dùng bữa tối Tasting Menu cùng đối tác quốc tế, phát hiện món sốt có thành phần nấm Truffle dù đã ghi chú dị ứng từ đầu. Học viên cần bình tĩnh nhận trách nhiệm và đổi món an toàn."
  );
  const [persona, setPersona] = useState("arthur");
  const [duration, setDuration] = useState("08:00");
  const [maxTurns, setMaxTurns] = useState(10);
  const [difficulty, setDifficulty] = useState("Hard");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push(APP_ROUTES.CLIENT_SCENARIOS_VIEW);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <ClientHeader breadcrumb="Chỉnh sửa Kịch bản" />

      <div className="flex items-center justify-between">
        <Link
          href={APP_ROUTES.CLIENT_SCENARIOS_VIEW}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Hủy &amp; Quay lại Chi tiết kịch bản</span>
        </Link>
      </div>

      {saved && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[13px] font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Đã lưu thay đổi kịch bản thành công!</span>
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              TÊN KỊCH BẢN *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              MÃ KỊCH BẢN *
            </label>
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              MÔ TẢ, BỐI CẢNH *
            </label>
            <span className="text-[11px] text-slate-400">{description.length}/1500 ký tự</span>
          </div>
          <textarea
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Persona Selection */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
            LỰA CHỌN PERSONA KHÁCH HÀNG
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { id: "arthur", name: "Ngài Arthur Pendleton", desc: "VVIP Connoisseur • Khó tính" },
              { id: "exec", name: "Doanh nhân bận rộn", desc: "Thiếu kiên nhẫn • Thực tế" },
              { id: "couple", name: "Cặp đôi kỷ niệm", desc: "Cảm xúc • Lãng mạn" },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPersona(p.id)}
                className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                  persona === p.id
                    ? "bg-amber-50 dark:bg-amber-950/30 border-amber-400 dark:border-amber-600"
                    : "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700"
                }`}
              >
                <div className="font-bold text-[13px] text-slate-900 dark:text-white">{p.name}</div>
                <div className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-0.5">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Duration, Turns, Difficulty */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              THỜI LƯỢNG (PHÚT)
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              LƯỢT THOẠI TỐI ĐA
            </label>
            <input
              type="number"
              value={maxTurns}
              onChange={(e) => setMaxTurns(Number(e.target.value))}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              ĐỘ KHÓ CỦA SCENARIO
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="Easy">Easy (Cơ bản)</option>
              <option value="Medium">Medium (Trung bình)</option>
              <option value="Hard">Hard (Chuyên nghiệp / Thử thách)</option>
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
          <Link
            href={APP_ROUTES.CLIENT_SCENARIOS_VIEW}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center"
          >
            Hủy bỏ
          </Link>
          <button
            type="submit"
            className="min-h-[44px] px-6 py-2.5 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Lưu cấu hình kịch bản</span>
          </button>
        </div>
      </form>
    </div>
  );
}
