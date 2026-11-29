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
    xl: "w-13 h-13",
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
            <stop offset="60%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="compLogoGloss" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EFF6FF" />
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
          strokeWidth="1.5"
          strokeOpacity="0.5"
        />

        {/* Specular Inner Ring */}
        <rect
          x="5"
          y="5"
          width="54"
          height="54"
          rx="14"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeOpacity="0.25"
        />

        {/* Distinct R Monogram */}
        <path
          d="M21 15C20.4477 15 20 15.4477 20 16V46.5C20 47.0523 20.4477 47.5 21 47.5H24C24.5523 47.5 25 47.0523 25 46.5V34H28.8L35.6 46.7C35.8 47.2 36.3 47.5 36.8 47.5H41.5C42.1 47.5 42.5 46.7 42.2 46.2L34.8 32.8C39.2 32.2 42.5 28.5 42.5 24C42.5 18.8 38.5 15 33 15H21ZM25 20H33C35.8 20 37.8 21.8 37.8 24.2C37.8 26.6 35.8 28.4 33 28.4H25V20Z"
          fill="url(#compLogoGloss)"
        />

        {/* Star Accent */}
        <path
          d="M46 10L47.2 13L50.2 14.2L47.2 15.4L46 18.4L44.8 15.4L41.8 14.2L44.8 13L46 10Z"
          fill="#BAE6FD"
        />
      </svg>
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
        <span className="font-sans font-bold text-[11px] sm:text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-md border border-blue-100 shadow-2xs">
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
