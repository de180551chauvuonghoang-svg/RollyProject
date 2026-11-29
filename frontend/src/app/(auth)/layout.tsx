import React from "react";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 transition-colors">
      <Header />
      
      <main className="w-full max-w-lg mx-auto px-4 sm:px-6 py-6 sm:py-10 my-auto flex items-center justify-center">
        <div className="w-full rounded-2xl sm:rounded-[28px] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900 transition-colors">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
