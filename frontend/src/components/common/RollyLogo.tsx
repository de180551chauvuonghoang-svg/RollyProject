"use client";

import React from "react";
import Link from "next/link";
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
    sm: "w-7 h-7 rounded-lg",
    md: "w-9 h-9 rounded-xl",
    lg: "w-11 h-11 rounded-xl",
    xl: "w-16 h-16 rounded-2xl",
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
        "relative flex items-center justify-center shrink-0 shadow-md shadow-slate-950/40 transition-transform duration-300 group-hover:scale-105 overflow-hidden bg-slate-950 border border-slate-700/60 ring-1 ring-white/15",
        iconSizes[size]
      )}
    >
      <img
        src="/logos/rolly-brand-logo.jpg"
        alt="Rolly Brand Logo"
        className="w-full h-full object-cover select-none pointer-events-none"
      />
    </div>
  );

  const textColors = {
    blue: "text-slate-900 dark:text-white",
    light: "text-slate-900",
    dark: "text-white",
  };

  const subtitleColors = {
    blue: "text-slate-400 dark:text-slate-500",
    light: "text-slate-500",
    dark: "text-slate-400",
  };

  const LogoText = (
    <div className="flex flex-col min-w-0">
      <div className="flex items-center gap-1.5 sm:gap-2">
        <span
          className={cn(
            "font-sans font-extrabold tracking-tight leading-tight",
            textColors[theme],
            textSizes[size]
          )}
        >
          Rolly
        </span>
        <span className="font-sans font-bold text-[10px] sm:text-[11px] text-amber-700 dark:text-amber-200 bg-amber-500/10 dark:bg-amber-400/10 px-1.5 py-0.5 rounded-md border border-amber-500/20 dark:border-amber-400/25 tracking-wider uppercase shadow-2xs">
          LMS
        </span>
      </div>
      {subtitle && (
        <span className={cn("text-[10px] font-semibold tracking-widest uppercase mt-0.5 truncate hidden sm:block", subtitleColors[theme])}>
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
