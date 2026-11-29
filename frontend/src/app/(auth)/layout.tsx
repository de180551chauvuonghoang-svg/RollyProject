import React from "react";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { AuthShowcase } from "@/components/modules/auth/AuthShowcase";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 transition-colors">
      <Header />
      
      <main className="w-full max-w-[1240px] mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-6 md:py-8 my-auto">
        <div className="w-full rounded-2xl sm:rounded-[28px] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900 grid grid-cols-1 lg:grid-cols-2 transition-colors">
          {/* Cột trái: Showcase tính năng đào tạo LMS */}
          <AuthShowcase />
          
          {/* Cột phải: Form (Login / Register) */}
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
