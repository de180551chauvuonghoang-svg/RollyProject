"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SakugaProgressProps {
  label?: string;
  value?: number; // 0 to 1
  doneLabel?: string;
  className?: string;
  onDone?: () => void;
}

export function SakugaProgress({
  label = "Đang tải bài học",
  value = 0,
  doneLabel = "Hoàn thành 100% ✓",
  className,
  onDone,
}: SakugaProgressProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current as any;
    if (el?.set) {
      el.set(value);
    }
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onDone) return;
    const handleDone = () => onDone();
    el.addEventListener("sakuga:done", handleDone);
    return () => el.removeEventListener("sakuga:done", handleDone);
  }, [onDone]);

  return (
    <div className={cn("inline-flex flex-col items-center", className)}>
      <sakuga-progress
        ref={ref as any}
        label={label}
        value={value}
        done-label={doneLabel}
      />
    </div>
  );
}
