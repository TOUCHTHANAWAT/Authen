
"use client";

import { useLanguage } from "@/app/context/language-provider";
import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  const t = useTranslations("Common");

  const next = locale === "th" ? "en" : "th";

  return (
    <Select
      value={locale}
      onValueChange={(value) => setLocale(value as "th" | "en")}
    >
      <SelectTrigger
        // size="sm"
        aria-label={t("switchLanguage")}
        // className="w-[100px]"
      >
        <SelectValue>
        {locale === "th" ? "ไทย" : "English"}
        </SelectValue>
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="th">ไทย</SelectItem>
        <SelectItem value="en">English</SelectItem>
      </SelectContent>
    </Select>
  );
}
