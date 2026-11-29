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
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-11 h-11",
    xl: "w-14 h-14",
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
        "relative rounded-xl flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105 overflow-hidden",
        iconSizes[size]
      )}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="compLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="goldSparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Squircle Badge */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="17"
          fill="url(#compLogoBg)"
          stroke="#93C5FD"
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />

        {/* Specular Inner Ring */}
        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="15"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeOpacity="0.25"
        />

        {/* F&B 5★ Serving Cloche + AI Voice Waves */}
        <g stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
          {/* Cloche Top Ring Handle */}
          <circle cx="32" cy="18" r="3.2" strokeWidth="2.5" fill="none" />
          <path d="M32 21.2V23.5" strokeWidth="2.5" />

          {/* Cloche Dome Arch */}
          <path
            d="M15.5 43.5C15.5 28.5 22.5 23.5 32 23.5C41.5 23.5 48.5 28.5 48.5 43.5"
            strokeWidth="3.2"
            fill="none"
          />

          {/* Serving Platter Base Tray */}
          <path
            d="M11 46H53"
            strokeWidth="3.2"
          />
          <path
            d="M19 49.5H45"
            strokeWidth="2"
            strokeOpacity="0.75"
          />

          {/* AI Voice Soundwave Equalizer inside the Cloche */}
          <path d="M23 36.5V41.5" strokeWidth="2.4" />
          <path d="M27.5 32V41.5" strokeWidth="2.6" />
          <path d="M32 27.5V41.5" strokeWidth="3.2" />
          <path d="M36.5 32V41.5" strokeWidth="2.6" />
          <path d="M41 36.5V41.5" strokeWidth="2.4" />
        </g>

        {/* AI 5★ Sparkle Star */}
        <path
          d="M49 10C49 13.5 51.5 15 54.5 15C51.5 15 49 16.5 49 20C49 16.5 46.5 15 43.5 15C46.5 15 49 13.5 49 10Z"
          fill="url(#goldSparkleGrad)"
        />
      </svg>
    </div>
  );

  const LogoText = (
    <div className="flex flex-col min-w-0">
      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            "font-sans font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white",
            textSizes[size]
          )}
        >
          Rolly
        </span>
        <span className="font-sans font-bold text-[11px] sm:text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-1.5 py-0.5 rounded-md border border-blue-100 dark:border-blue-900/60 shadow-2xs">
          LMS
        </span>
      </div>
      {subtitle && (
        <span className="text-[10px] font-semibold tracking-wider uppercase mt-0.5 truncate text-slate-500 dark:text-slate-400 hidden sm:block">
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
