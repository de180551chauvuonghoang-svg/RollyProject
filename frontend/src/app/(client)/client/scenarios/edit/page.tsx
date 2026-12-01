"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Save, CheckCircle2, Sliders, Sparkles } from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SelectDropdown } from "@/components/common/SelectDropdown";
import { APP_ROUTES } from "@/constants/routes";

function EditScenarioContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isCreateMode = searchParams.get("mode") === "create";
  const fromView = searchParams.get("from") === "view";
  const backHref = fromView ? APP_ROUTES.CLIENT_SCENARIOS_VIEW : APP_ROUTES.CLIENT_SCENARIOS;
  const backLabel = fromView ? "Quay lại Chi tiết kịch bản" : "Quay lại Danh sách Kịch bản";

  const [title, setTitle] = useState(
    isCreateMode ? "" : "Bàn VIP Dị ứng nấm và Đổi món"
  );
  const [code, setCode] = useState(isCreateMode ? "RP-NEW" : "RP-09");
  const [description, setDescription] = useState(
    isCreateMode
      ? ""
      : "Khách VIP hạng Diamond dùng bữa tối Tasting Menu cùng đối tác quốc tế, phát hiện món sốt có thành phần nấm Truffle dù đã ghi chú dị ứng từ đầu. Học viên cần bình tĩnh nhận trách nhiệm và đổi món an toàn."
  );
  const [persona, setPersona] = useState("arthur");
  const [duration, setDuration] = useState("08:00");
  const [maxTurns, setMaxTurns] = useState(10);
  const [difficulty, setDifficulty] = useState("Hard");

  // Extended AI & SOP Configuration Fields
  const [linkedSop, setLinkedSop] = useState("SOP-FNB-02");
  const [passingScore, setPassingScore] = useState(85);
  const [aiVoice, setAiVoice] = useState("male_deep");
  const [requiredKeywords, setRequiredKeywords] = useState(
    isCreateMode
      ? ""
      : "Xin lỗi chân thành, xác nhận dị ứng, liên hệ Bếp trưởng, đổi món thay thế an toàn"
  );
  const [weightAttitude, setWeightAttitude] = useState(30);
  const [weightSop, setWeightSop] = useState(40);
  const [weightReflex, setWeightReflex] = useState(30);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push(backHref);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <ClientHeader
        breadcrumb={
          isCreateMode
            ? "Kịch bản Role-play AI › Tạo kịch bản mới"
            : "Kịch bản Role-play AI › Chỉnh sửa kịch bản"
        }
      />

      <div className="flex items-center justify-between">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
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
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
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
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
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
            className="w-full p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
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
                    : "bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700"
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
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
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
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              ĐỘ KHÓ CỦA SCENARIO
            </label>
            <SelectDropdown
              value={difficulty}
              onChange={setDifficulty}
              ariaLabel="Độ khó của Scenario"
              options={[
                { value: "Easy", label: "Easy (Cơ bản)" },
                { value: "Medium", label: "Medium (Trung bình)" },
                { value: "Hard", label: "Hard (Chuyên nghiệp / Thử thách)" },
              ]}
            />
          </div>
        </div>

        {/* Extended AI & SOP Criteria Section */}
        <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Sliders className="w-4 h-4" />
            <span>Cấu hình Chấm điểm AI &amp; Chuẩn SOP</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                MÃ SOP LIÊN KẾT
              </label>
              <SelectDropdown
                value={linkedSop}
                onChange={setLinkedSop}
                ariaLabel="Mã SOP liên kết"
                options={[
                  { value: "SOP-FNB-01", label: "SOP-FNB-01 • Đón tiếp VVIP" },
                  { value: "SOP-FNB-02", label: "SOP-FNB-02 • Dị ứng & Đổi món" },
                  { value: "SOP-FNB-04", label: "SOP-FNB-04 • Rượu vang & Nút bần" },
                ]}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                ĐIỂM ĐẠT TỐI THIỂU (/ 100)
              </label>
              <input
                type="number"
                min={50}
                max={100}
                value={passingScore}
                onChange={(e) => setPassingScore(Number(e.target.value))}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                GIỌNG NÓI AI PERSONA
              </label>
              <SelectDropdown
                value={aiVoice}
                onChange={setAiVoice}
                ariaLabel="Giọng nói AI Persona"
                options={[
                  { value: "male_deep", label: "Nam trầm (Anh/Việt chuẩn)" },
                  { value: "female_warm", label: "Nữ điềm tĩnh (Fine Dining)" },
                  { value: "male_fast", label: "Nam dồn dập (Khách vội)" },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              TỪ KHÓA / CỤM TỪ SOP BẮT BUỘC
            </label>
            <input
              type="text"
              value={requiredKeywords}
              onChange={(e) => setRequiredKeywords(e.target.value)}
              placeholder="Nhập các từ khóa cách nhau bởi dấu phẩy..."
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Trọng số Thái độ &amp; Kính ngữ (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={weightAttitude}
                onChange={(e) => setWeightAttitude(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[13px] font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Trọng số Chuẩn từ khóa SOP (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={weightSop}
                onChange={(e) => setWeightSop(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[13px] font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Trọng số Phản xạ &lt; 3s (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={weightReflex}
                onChange={(e) => setWeightReflex(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[13px] font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
          <Link
            href={backHref}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center"
          >
            Hủy bỏ
          </Link>
          <button
            type="submit"
            className="min-h-[44px] px-6 py-2.5 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isCreateMode ? "Tạo kịch bản mới" : "Lưu cấu hình kịch bản"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ClientEditScenarioPage() {
  return (
    <Suspense fallback={null}>
      <EditScenarioContent />
    </Suspense>
  );
}
