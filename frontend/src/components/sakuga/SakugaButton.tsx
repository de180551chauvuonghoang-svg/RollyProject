"use client";

import React, { useRef, useImperativeHandle, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface SakugaButtonRef {
  done: (hold?: number) => void;
  impact: () => void;
  getElement: () => HTMLElement | null;
}

interface SakugaButtonProps {
  children?: React.ReactNode;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

export const SakugaButton = forwardRef<SakugaButtonRef, SakugaButtonProps>(
  ({ children, variant = "primary", disabled, type = "button", className, onClick }, ref) => {
    const elementRef = useRef<HTMLElement>(null);

    useImperativeHandle(ref, () => ({
      done: (hold = 1.8) => {
        const el = elementRef.current as any;
        if (el?.done) el.done(hold);
      },
      impact: () => {
        const el = elementRef.current as any;
        if (el?.impact) el.impact();
      },
      getElement: () => elementRef.current,
    }));

    return (
      <sakuga-button
        ref={elementRef as any}
        variant={variant}
        disabled={disabled}
        type={type}
        className={cn("inline-block", className)}
        onClick={onClick}
      >
        {children}
      </sakuga-button>
    );
  }
);

SakugaButton.displayName = "SakugaButton";
