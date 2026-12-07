import { LogoutButton } from "./logout-button";
import { ThemeToggle } from "../ui/theme-toggle";
import { LanguageToggle } from "../ui/language-toggle"
import { useTranslations } from "next-intl";

export function Topbar({ titleKey }: { titleKey: string }) {
  const t = useTranslations("Dashboard");
  
  return (
    <header className="flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-3 dark:border-neutral-800 dark:bg-neutral-900">
      <h2 className="text-sm font-medium text-neutral-500 dark:text-neutral-400"> {t(titleKey)}</h2>
      <div className="flex items-center gap-1">

        <div className="shrink-0">
          <LanguageToggle />
        </div>
        <div className="shrink-0">
          <ThemeToggle />
        </div>
        <div className="shrink-0">
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}