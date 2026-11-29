import React from "react";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden">
      {/* Ambient Lighting Gradients */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-blue-500/20 via-indigo-500/10 to-transparent blur-3xl pointer-events-none -z-10 dark:from-blue-500/15 dark:via-indigo-500/8" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 left-10 w-80 h-80 bg-blue-400/10 dark:bg-blue-600/10 blur-3xl pointer-events-none -z-10 rounded-full" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/3 -right-20 w-96 h-96 bg-purple-400/10 dark:bg-purple-600/10 blur-3xl pointer-events-none -z-10 rounded-full" 
        aria-hidden="true" 
      />

      <Header />
      
      <main className="w-full max-w-[500px] mx-auto px-4 sm:px-6 py-8 sm:py-12 my-auto flex items-center justify-center relative z-10">
        <div className="w-full rounded-3xl p-1 bg-gradient-to-b from-blue-100/80 via-slate-200/50 to-slate-100/20 dark:from-slate-700/50 dark:via-slate-800/30 dark:to-slate-900/10 shadow-2xl shadow-blue-900/10 dark:shadow-slate-950/60 backdrop-blur-2xl transition-all duration-300">
          <div className="w-full rounded-[22px] overflow-hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/60 dark:border-slate-800/80 transition-colors">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
