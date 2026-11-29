"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

interface RollyLogoProps {
  variant?: "full" | "icon" | "mark";
  theme?: "blue" | "dark" | "light";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  href?: string;
  subtitle?: string;
}

export function RollyLogo({
  variant = "full",
  theme = "blue",
  size = "md",
  className,
  href,
  subtitle,
}: RollyLogoProps) {
  const iconSizes = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-11 h-11 text-base",
    xl: "w-13 h-13 text-xl",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
    xl: "text-2xl",
  };

  const LogoIcon = (
    <div
      className={cn(
        "relative rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105 bg-gradient-to-br from-blue-600 to-blue-700 text-white border border-blue-500/20",
        iconSizes[size]
      )}
    >
      <GraduationCap className="w-5 h-5 text-white stroke-[2.2]" />
    </div>
  );

  const LogoText = (
    <div className="flex flex-col min-w-0">
      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            "font-sans font-extrabold tracking-tight leading-tight text-slate-900",
            textSizes[size]
          )}
        >
          Rolly
        </span>
        <span className="font-sans font-bold text-xs sm:text-sm text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-md border border-blue-100">
          LMS
        </span>
      </div>
      {subtitle && (
        <span className="text-[10px] font-semibold tracking-wider uppercase mt-0.5 truncate text-slate-500">
          {subtitle}
        </span>
      )}
    </div>
  );

  if (variant === "icon" || variant === "mark") {
    if (href) {
      return (
        <Link href={href} className={cn("inline-flex group", className)}>
          {LogoIcon}
        </Link>
      );
    }
    return <div className={cn("inline-flex", className)}>{LogoIcon}</div>;
  }

  const content = (
    <div className={cn("flex items-center gap-2.5 sm:gap-3 group select-none", className)}>
      {LogoIcon}
      {LogoText}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex transition">
        {content}
      </Link>
    );
  }

  return content;
}
