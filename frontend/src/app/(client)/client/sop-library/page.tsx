"use client";

import React, { useState, useRef } from "react";
import {
  FileUp,
  FileText,
  CheckCircle2,
  Clock,
  Search,
  X,
  UploadCloud,
  Save,
} from "lucide-react";
import { ClientHeader } from "@/components/layout/client/ClientHeader";
import { SelectDropdown } from "@/components/common/SelectDropdown";

interface SopDocument {
  id: string;
  code: string;
  title: string;
  description: string;
  updatedAt: string;
  status: "active" | "draft";
  fileName?: string;
}

const initialSops: SopDocument[] = [
  {
    id: "1",
    code: "SOP-FNB-04",
    title: "Quy trình Khai mở & Chiết vang Decanter",
    description:
      "Tiêu chuẩn phục vụ vang đỏ Grand Cru, nhiệt độ decanting và thao tác kiểm tra nút bần tại bàn.",
    updatedAt: "12/10/2026",
    status: "active",
    fileName: "SOP-FNB-04_Decanter_GrandCru.pdf",
  },
  {
    id: "2",
    code: "SOP-FNB-07",
    title: "Quy chuẩn Dị ứng Thực phẩm & Đổi món Đột xuất",
    description:
      "Quy trình 3 bước khẩn cấp giữa nhân viên phục vụ bàn tiệc và Bếp trưởng khi phát hiện dị ứng.",
    updatedAt: "05/10/2026",
    status: "active",
    fileName: "SOP-FNB-07_Food_Allergy_Protocol.pdf",
  },
  {
    id: "3",
    code: "SOP-UPSELL-02",
    title: "Nghệ thuật Upsell Tráng miệng & Rượu Digestif",
    description:
      "Kỹ thuật gợi ý tinh tế rượu tráng miệng Sauternes và Cognac sau bữa chính không tạo cảm giác ép buộc.",
    updatedAt: "28/09/2026",
    status: "active",
    fileName: "SOP-UPSELL-02_Digestif_Pairing.docx",
  },
];

export function ClientSopLibraryPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sopList, setSopList] = useState<SopDocument[]>(initialSops);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Upload / Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formCode, setFormCode] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formStatus, setFormStatus] = useState<"active" | "draft">("active");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [existingFileName, setExistingFileName] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  const filtered = sopList.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openUploadModal = () => {
    setEditingId(null);
    setFormCode(`SOP-FNB-0${sopList.length + 5}`);
    setFormTitle("");
    setFormDesc("");
    setFormStatus("active");
    setSelectedFile(null);
    setExistingFileName("");
    setIsModalOpen(true);
  };

  const openEditModal = (doc: SopDocument) => {
    setEditingId(doc.id);
    setFormCode(doc.code);
    setFormTitle(doc.title);
    setFormDesc(doc.description);
    setFormStatus(doc.status);
    setSelectedFile(null);
    setExistingFileName(doc.fileName || "");
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      if (!formTitle.trim()) {
        setFormTitle(file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " "));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCode.trim() || !formTitle.trim()) return;

    const today = new Date().toLocaleDateString("vi-VN");
    if (editingId) {
      setSopList((prev) =>
        prev.map((doc) =>
          doc.id === editingId
            ? {
                ...doc,
                code: formCode.trim().toUpperCase(),
                title: formTitle.trim(),
                description: formDesc.trim() || "Tài liệu tiêu chuẩn vận hành nhà hàng.",
                status: formStatus,
                updatedAt: today,
                fileName: selectedFile ? selectedFile.name : doc.fileName,
              }
            : doc
        )
      );
      setToastMessage(`Đã cập nhật tài liệu ${formCode.trim().toUpperCase()}.`);
    } else {
      const newDoc: SopDocument = {
        id: Date.now().toString(),
        code: formCode.trim().toUpperCase(),
        title: formTitle.trim(),
        description: formDesc.trim() || "Tài liệu tiêu chuẩn vận hành nhà hàng.",
        updatedAt: today,
        status: formStatus,
        fileName: selectedFile?.name || `${formCode.trim().toUpperCase()}.pdf`,
      };
      setSopList((prev) => [newDoc, ...prev]);
      setToastMessage(`Đã tải lên tài liệu ${newDoc.code} thành công.`);
    }

    setIsModalOpen(false);
    setTimeout(() => setToastMessage(""), 3500);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <ClientHeader breadcrumb="Kho SOP nhà hàng" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-sans text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Kho Tài Liệu &amp; Tiêu Chuẩn SOP ({sopList.length})
          </h1>
          <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300">
            Quản lý tài liệu nghiệp vụ, thực đơn Tasting Menu, danh mục rượu vang và quy trình xử lý sự cố đặc thù của nhà hàng.
          </p>
        </div>

        <button
          type="button"
          onClick={openUploadModal}
          className="min-h-[44px] px-4 py-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 shadow-sm shadow-amber-600/15 border border-amber-600/30 dark:border-amber-300/40 font-bold rounded-xl text-[13px] flex items-center gap-2 transition self-start sm:self-auto cursor-pointer"
        >
          <FileUp className="w-4 h-4" />
          <span>Tải lên tài liệu SOP</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[13px] font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm theo mã SOP hoặc tên tài liệu..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
          />
        </div>

        <SelectDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          ariaLabel="Lọc theo trạng thái SOP"
          className="w-full md:w-52"
          options={[
            { value: "all", label: "Trạng thái: Tất cả" },
            { value: "active", label: "Đang áp dụng" },
            { value: "draft", label: "Bản nháp" },
          ]}
        />
      </div>

      {/* SOP Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="bg-[#f6f7f9] dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md transition"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                  {doc.code}
                </span>
                {doc.status === "active" ? (
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Đang áp dụng
                  </span>
                ) : (
                  <span className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Bản nháp
                  </span>
                )}
              </div>

              <h3 className="font-sans font-bold text-[16px] leading-snug text-slate-900 dark:text-white mb-2 line-clamp-2 min-h-[44px]">
                {doc.title}
              </h3>

              <p className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 min-h-[42px] mb-4">
                {doc.description}
              </p>
            </div>

            <div className="space-y-3">
              {doc.fileName && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11.5px] text-slate-500 dark:text-slate-400 max-w-full">
                  <FileText className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="truncate">{doc.fileName}</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-[12px] text-slate-500 dark:text-slate-400">
                <span>Cập nhật: {doc.updatedAt}</span>
                <button
                  type="button"
                  onClick={() => openEditModal(doc)}
                  className="text-amber-600 dark:text-amber-400 font-semibold hover:underline cursor-pointer"
                >
                  Chỉnh sửa
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload / Edit SOP Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-[#f6f7f9] dark:bg-slate-800/60">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingId ? "Chỉnh sửa tài liệu SOP" : "Tải lên tài liệu SOP mới"}
                </h2>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">
                  Hỗ trợ định dạng PDF, DOC, DOCX (tối đa 25MB).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* File Dropzone */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col items-center justify-center gap-1.5 text-center transition cursor-pointer"
                >
                  <UploadCloud className="w-7 h-7 text-amber-600 dark:text-amber-400" />
                  <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-200">
                    {selectedFile
                      ? selectedFile.name
                      : existingFileName
                      ? `Tệp hiện tại: ${existingFileName} (bấm để thay thế)`
                      : "Bấm để chọn file SOP từ máy tính"}
                  </span>
                  <span className="text-[11.5px] text-slate-400">
                    {selectedFile
                      ? `${(selectedFile.size / 1024).toFixed(1)} KB`
                      : "PDF, Word (.doc, .docx)"}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Mã SOP *
                  </label>
                  <input
                    type="text"
                    required
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    placeholder="VD: SOP-FNB-08"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Trạng thái áp dụng
                  </label>
                  <SelectDropdown
                    value={formStatus}
                    onChange={(val) => setFormStatus(val as "active" | "draft")}
                    ariaLabel="Trạng thái áp dụng"
                    options={[
                      { value: "active", label: "Đang áp dụng" },
                      { value: "draft", label: "Bản nháp" },
                    ]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                  Tên tài liệu SOP *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="VD: Quy trình phục vụ Champagne & Caviar tại bàn"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13.5px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                  Mô tả ngắn
                </label>
                <textarea
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Tóm tắt phạm vi và đối tượng áp dụng của tài liệu..."
                  className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[13px] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-5 py-2 rounded-xl text-[13px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingId ? "Lưu thay đổi" : "Tải lên SOP"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClientSopLibraryPage;
