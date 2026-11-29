import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SakugaProvider } from "@/components/sakuga/SakugaProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Rolly LMS - Hệ thống Đào tạo & Đánh giá F&B Trực tuyến",
  description: "Nền tảng đào tạo LMS nhập vai thời gian thực bằng AI Voice và chuẩn hóa quy trình SOP",
  icons: {
    icon: [
      { url: "/brand-icon.svg?v=2", type: "image/svg+xml" }
    ],
    shortcut: "/brand-icon.svg?v=2",
    apple: "/brand-icon.svg?v=2",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/brand-icon.svg?v=2" type="image/svg+xml" />
        <link rel="shortcut icon" href="/brand-icon.svg?v=2" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/brand-icon.svg?v=2" />
      </head>
      <body className="min-h-full font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors duration-200">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          <SakugaProvider>
            {children}
          </SakugaProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
