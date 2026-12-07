"use client";

import { Button } from "../ui/button";
import { useLogout } from "../../hooks/use-logout";
import { useTranslations } from "next-intl";

export function LogoutButton() {
  const { handleLogout, loggingOut } = useLogout();
  const t = useTranslations("Dashboard");

  return (
    <Button
      variant="outline"
      size="md"
      fullWidth={false}
      loading={loggingOut}
      loadingText={t("loggingOut")}
      onClick={handleLogout}
    >
      {t("logout")}
    </Button>
  );
}