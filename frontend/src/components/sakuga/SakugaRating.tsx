"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SakugaRatingProps {
  label?: string;
  value?: number; // 0 to 5
  disabled?: boolean;
  className?: string;
  onChange?: (val: number) => void;
}

export function SakugaRating({
  label = "Đánh giá chất lượng phục vụ",
  value = 5,
  disabled = false,
  className,
  onChange,
}: SakugaRatingProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current as any;
    if (el) {
      el.value = value;
    }
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const handleChange = () => {
      const val = (el as any).value;
      onChange(val);
    };
    el.addEventListener("change", handleChange);
    return () => el.removeEventListener("change", handleChange);
  }, [onChange]);

  return (
    <div className={cn("inline-flex items-center", className)}>
      <sakuga-rating
        ref={ref as any}
        label={label}
        value={value}
        disabled={disabled}
      />
    </div>
  );
}
