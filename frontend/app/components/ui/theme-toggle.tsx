
"use client";

import { useRef } from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("Common");

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function toggle() {
    const root = document.documentElement;

    root.classList.add("theme-transition");

    setTheme(resolvedTheme === "dark" ? "light" : "dark");

    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      root.classList.remove("theme-transition");
      timer.current = null;
    }, 350);
  }

  return (
    <Button
      variant="outline"
      size="md"
      aria-label={t("switchTheme")}
      onClick={toggle}
    >
      <span className="dark:hidden">{t("light")}</span>
      <span className="hidden dark:inline">{t("dark")}</span>
    </Button>
  );
}
