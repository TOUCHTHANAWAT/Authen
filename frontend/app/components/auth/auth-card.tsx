"use client";
import { useTranslations } from "next-intl";

export function AuthCard({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Common");
  return (
    <div className="w-full max-w-md rounded-2xl border border-pink-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-10">
      {children}

      <div className="mt-8 border-t border-gray-100 pt-6 text-center">
        <p className="text-xs text-gray-400">{t("secureAuthentication")}</p>
      </div>
    </div>
  );
}