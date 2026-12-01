"use client";

import React, { useState, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Clock,
  CheckCircle2,
  BookOpen,
  FileText,
  Play,
  Pause,
  ArrowRight,
  Check,
  X,
  Bookmark,
} from "lucide-react";
import { EmployeeHeader } from "@/components/layout/employee/EmployeeHeader";
import { APP_ROUTES } from "@/constants/routes";
import { coursesData } from "@/constants/coursesData";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function CourseLessonDetailContent() {
  const searchParams = useSearchParams();
  const courseId = searchParams.get("id") || "1";
  const course = coursesData.find((c) => c.id === courseId) || coursesData[0];

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(1);
  const [completedIds, setCompletedIds] = useState<number[]>(() =>
    course.status === "completed" ? course.sections.map((s) => s.id) : [1]
  );
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [notes, setNotes] = useState("");
  const [savedNote, setSavedNote] = useState(false);

  useGSAP(
    () => {
      gsap.from(".gsap-lesson-el", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  const current =
    course.sections.find((s) => s.id === activeSection) || course.sections[0];

  const progressPercent = Math.round(
    (completedIds.length / course.sections.length) * 100
  );

  const toggleSectionDone = (id: number) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNote(true);
    setTimeout(() => setSavedNote(false), 2000);
  };

  return (
    <div ref={containerRef} className="space-y-6">
      <EmployeeHeader breadcrumb={`Chi tiết bài học • ${course.code}`} />

      {/* Top Action Bar */}
      <div className="gsap-lesson-el flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href={APP_ROUTES.COURSES}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách bài học</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => alert(`Đang tải xuống tài liệu ${course.code}.pdf (3.4 MB)...`)}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#f6f7f9] dark:bg-slate-900 hover:border-amber-500/50 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 transition cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Tải tài liệu gốc</span>
          </button>

          <Link
            href={APP_ROUTES.EMPLOYEE_QUIZ}
            className="min-h-[40px] px-4 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:hover:from-amber-300 dark:hover:to-amber-500 dark:text-slate-950 inline-flex items-center gap-1.5 shadow-sm transition"
          >
            <span>Làm bài kiểm tra Quiz</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Hero Media / Document Banner */}
      <div className="gsap-lesson-el bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xs grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Cover / Interactive Video Player */}
        <div className="lg:col-span-5 relative h-52 sm:h-60 lg:h-auto lg:min-h-[240px] bg-slate-900 overflow-hidden">
          <img
            src={course.imageUrl}
            alt={course.title}
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />

          {course.type === "video" ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
              <button
                type="button"
                onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                className="w-14 h-14 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg transition transform hover:scale-105 cursor-pointer mb-2"
                aria-label={isPlayingVideo ? "Tạm dừng video" : "Phát video bài giảng"}
              >
                {isPlayingVideo ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                )}
              </button>
              <span className="text-[12px] font-bold text-white bg-slate-950/70 px-3 py-1 rounded-full backdrop-blur-xs">
                {isPlayingVideo ? `Đang phát: ${current.title}` : `Video bài giảng • ${course.duration}`}
              </span>
            </div>
          ) : (
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/75 text-[11.5px] font-semibold backdrop-blur-xs">
                <FileText className="w-3.5 h-3.5 text-amber-400" />
                <span>Tài liệu SOP chuẩn hóa ({course.sections.length} phần)</span>
              </span>
            </div>
          )}
        </div>

        {/* Right: Course Info & Live Progress */}
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                {course.code}
              </span>
              <span className="text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
                {course.level}
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="inline-flex items-center gap-1 text-[12px] text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                {course.duration}
              </span>
            </div>

            <h1 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
              {course.title}
            </h1>

            <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {course.description} • Kiểm duyệt: <strong className="text-slate-900 dark:text-white">{course.instructor}</strong>
            </p>
          </div>

          {/* Interactive Progress Bar */}
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[12.5px] font-semibold">
              <span className="text-slate-600 dark:text-slate-300">
                Tiến độ hoàn thành bài học ({completedIds.length}/{course.sections.length} phần)
              </span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column TOC + Detailed Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: TOC + Learning Objectives + Standard */}
        <div className="gsap-lesson-el lg:col-span-4 space-y-5">
          {/* Curriculum TOC */}
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                Mục lục chi tiết
              </h3>
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                {course.sections.length} phần
              </span>
            </div>

            <div className="space-y-1.5">
              {course.sections.map((sec) => {
                const isActive = sec.id === activeSection;
                const isDone = completedIds.includes(sec.id);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSection(sec.id)}
                    className={`w-full text-left p-3 rounded-xl text-[12.5px] transition cursor-pointer flex items-start justify-between gap-2.5 ${
                      isActive
                        ? "bg-amber-500/[0.12] dark:bg-amber-400/15 text-amber-900 dark:text-amber-200 font-bold"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-200/55 dark:hover:bg-slate-800/70"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="leading-snug">{sec.title}</div>
                      <div className="text-[11px] text-slate-400 font-normal mt-0.5">{sec.duration}</div>
                    </div>
                    {isDone && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Learning Objectives */}
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-2xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Mục tiêu sau bài học
            </h3>
            <ul className="space-y-2 text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {course.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Standard Callout */}
          <div className="bg-[#f6f7f9] dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2 shadow-2xs">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              TIÊU CHUẨN ÁP DỤNG
            </div>
            <div className="text-lg font-black text-slate-900 dark:text-white">
              {course.standardBadge}
            </div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {course.standardDesc}
            </p>
          </div>
        </div>

        {/* Right Column: Detailed Reading Content, Do/Don't, Glossary & Notes */}
        <div className="gsap-lesson-el lg:col-span-8 space-y-6">
          <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            {/* Section Title & Mark Complete Toggle */}
            <div className="pb-4 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                  NỘI DUNG CHI TIẾT • PHẦN {current.id}/{course.sections.length} • {current.duration}
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                  {current.title}
                </h2>
                <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
                  {current.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone(current.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 border transition cursor-pointer ${
                  completedIds.includes(current.id)
                    ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-500"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {completedIds.includes(current.id) ? "Đã hoàn thành phần này" : "Đánh dấu đã học"}
                </span>
              </button>
            </div>

            {/* Step-by-Step SOP */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Các bước thực hiện chuẩn SOP
              </div>
              {current.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 font-bold text-[12px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-[13.5px] text-slate-700 dark:text-slate-200 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            {/* Do & Don't Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 space-y-1.5">
                <div className="text-[11.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>Nên thực hiện (Best Practice)</span>
                </div>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {current.doItem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-red-50/70 dark:bg-red-950/20 border border-red-200 dark:border-red-900/60 space-y-1.5">
                <div className="text-[11.5px] font-bold uppercase tracking-wider text-red-700 dark:text-red-400 flex items-center gap-1.5">
                  <X className="w-4 h-4" />
                  <span>Tuyệt đối tránh</span>
                </div>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {current.dontItem}
                </p>
              </div>
            </div>

            {/* Section Navigation */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={activeSection === 1}
                onClick={() => setActiveSection((prev) => Math.max(1, prev - 1))}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[12.5px] font-semibold text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
              >
                Phần trước
              </button>

              <div className="flex items-center gap-2.5">
                {activeSection < course.sections.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (!completedIds.includes(activeSection)) {
                        toggleSectionDone(activeSection);
                      }
                      setActiveSection((prev) => Math.min(course.sections.length, prev + 1));
                    }}
                    className="min-h-[40px] px-5 py-2 rounded-xl text-[12.5px] font-bold bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Hoàn thành &amp; Sang phần tiếp
                  </button>
                ) : (
                  <Link
                    href={APP_ROUTES.EMPLOYEE_ROLEPLAY_SESSION}
                    className="min-h-[40px] px-5 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white dark:from-amber-400 dark:via-amber-500 dark:to-amber-600 dark:text-slate-950"
                  >
                    Thực hành tình huống ngay
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Glossary + Personal Study Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Terminology */}
            <div className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Thuật ngữ chuyên ngành
              </h3>
              <div className="space-y-2.5">
                {course.keyTerms.map((item) => (
                  <div
                    key={item.term}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800"
                  >
                    <div className="text-[12.5px] font-bold text-amber-700 dark:text-amber-400">
                      {item.term}
                    </div>
                    <div className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {item.meaning}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Study Notes */}
            <form
              onSubmit={handleSaveNotes}
              className="bg-[#f6f7f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    Ghi chú cá nhân
                  </h3>
                  {savedNote && (
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      Đã lưu ghi chú
                    </span>
                  )}
                </div>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ghi lại các điểm cần lưu ý khi phục vụ thực tế tại bàn..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[12.5px] text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                className="min-h-[38px] px-4 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-500/50 text-[12px] font-semibold text-slate-700 dark:text-slate-200 self-end cursor-pointer transition"
              >
                Lưu ghi chú
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CourseLessonPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải nội dung chi tiết bài học...
        </div>
      }
    >
      <CourseLessonDetailContent />
    </Suspense>
  );
}
