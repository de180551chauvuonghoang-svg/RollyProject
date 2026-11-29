"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export function ShinyText({
  text,
  disabled = false,
  speed = 4,
  className = "",
}: ShinyTextProps) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={cn(
        "inline-block bg-clip-text text-transparent font-bold",
        disabled
          ? "text-slate-900 dark:text-white"
          : "bg-gradient-to-r from-slate-900 via-blue-600 to-slate-900 dark:from-white dark:via-blue-300 dark:to-white bg-[length:200%_100%] animate-shiny-text",
        className
      )}
      style={{
        animationDuration: disabled ? "none" : animationDuration,
      }}
    >
      {text}
    </span>
  );
}
