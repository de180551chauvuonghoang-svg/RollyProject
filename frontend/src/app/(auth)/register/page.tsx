import { Metadata } from "next";
import { RegisterForm } from "@/components/modules/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Đăng ký Học viên - Rolly LMS",
  description: "Tạo tài khoản đào tạo tại Rolly LMS",
  icons: {
    icon: [
      { url: "/brand-icon.svg?v=2", type: "image/svg+xml" }
    ],
    shortcut: "/brand-icon.svg?v=2",
    apple: "/brand-icon.svg?v=2",
  },
};

export default function RegisterPage() {
  return <RegisterForm />;
}
