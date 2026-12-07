import type { Metadata } from "next";
import { AuthCard } from "../components/auth/auth-card";
import { AuthHeader } from "../components/auth/auth-header";
import { LoginForm } from "../components/auth/login-form";
import { ThemeToggle } from "../components/ui/theme-toggle"
import { LanguageToggle } from "../components/ui/language-toggle"

export const metadata: Metadata = { title: "เข้าสู่ระบบ" };

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-pink-50 px-4 py-10 dark:bg-neutral-950 mesh-gradient">
      <div className="fixed right-4 top-4 gap-2 flex ">
        <div><LanguageToggle /></div>
        <div><ThemeToggle /></div>
      </div>
      <AuthCard>
        <AuthHeader
        // title="Welcome"
        // description="เข้าสู่ระบบเพื่อใช้งานบัญชีของคุณ"
        />
        <LoginForm />
      </AuthCard>
    </div>
  );
}