"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SakugaToggleProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  className?: string;
  onChange?: (checked: boolean) => void;
}

export function SakugaToggle({
  label = "Chế độ luyện tập AI",
  checked = false,
  disabled = false,
  className,
  onChange,
}: SakugaToggleProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current as any;
    if (el && el.checked !== checked) {
      el.checked = checked;
    }
  }, [checked]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const handleChange = () => {
      const isChecked = (el as any).checked;
      onChange(isChecked);
    };
    el.addEventListener("change", handleChange);
    return () => el.removeEventListener("change", handleChange);
  }, [onChange]);

  return (
    <div className={cn("inline-flex items-center", className)}>
      <sakuga-toggle
        ref={ref as any}
        label={label}
        checked={checked}
        disabled={disabled}
      />
    </div>
  );
}
