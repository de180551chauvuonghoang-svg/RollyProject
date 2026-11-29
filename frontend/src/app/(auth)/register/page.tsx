import { Metadata } from "next";
import { RegisterForm } from "@/components/modules/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Đăng ký Học viên - Rolly LMS",
  description: "Tạo tài khoản đào tạo tại Rolly LMS",
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/icon.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/brand-icon.svg?v=3", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/brand-icon.png?v=3",
  },
};

export default function RegisterPage() {
  return <RegisterForm />;
}
