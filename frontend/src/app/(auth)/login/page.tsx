import { Metadata } from "next";
import { LoginForm } from "@/components/modules/auth/LoginForm";

export const metadata: Metadata = {
  title: "Đăng nhập Tài khoản - Rolly LMS",
  description: "Đăng nhập hệ thống Đào tạo & Đánh giá Năng lực F&B Trực tuyến",
  icons: {
    icon: [
      { url: "/favicon.ico?v=4" },
      { url: "/icon.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/brand-icon.svg?v=4", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico?v=4",
    apple: "/brand-icon.png?v=4",
  },
};

export default function LoginPage() {
  return <LoginForm />;
}
