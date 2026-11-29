import { Metadata } from "next";
import { LoginForm } from "@/components/modules/auth/LoginForm";

export const metadata: Metadata = {
  title: "Đăng nhập Tài khoản - Rolly LMS",
  description: "Đăng nhập hệ thống Đào tạo & Đánh giá Năng lực F&B Trực tuyến",
  icons: {
    icon: [
      { url: "/brand-icon.svg?v=2", type: "image/svg+xml" }
    ],
    shortcut: "/brand-icon.svg?v=2",
    apple: "/brand-icon.svg?v=2",
  },
};

export default function LoginPage() {
  return <LoginForm />;
}
