
"use client";

import { useTranslations } from "next-intl";
import { BrandIcon } from "../ui/brand-icon";

export function AuthHeader() {
  const t = useTranslations("Login");

  return (
    <div className="mb-8 text-center">
      <div className="mx-auto mb-5 w-fit">
        <BrandIcon className="dark:bg-white dark:text-neutral-900" />
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        {t("title")}
      </h1>

      <p className="mt-2 text-sm text-foreground">
        {t("description")}
      </p>
    </div>
  );
}
