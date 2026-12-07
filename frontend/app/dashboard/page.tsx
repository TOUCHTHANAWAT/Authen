"use client";

import { useAuth } from "@/app/context/auth-provider";
import { getDisplayName } from "../lib/user";
import { PageHeader } from "../components/dashboard/page-header";
import { StatCard } from "../components/dashboard/stat-card";
import { OverviewSkeleton } from "../components/dashboard/overview-skeleton";
import { useTranslations } from "next-intl";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const t = useTranslations("Dashboard");

  if (loading) {
    return <OverviewSkeleton />;
  }

  if (!user) {
    return null;
  }


  const displayName = getDisplayName(user);

  return (
    <>
      <PageHeader
        title={t("greeting", { name: displayName })}
        description={t("welcomeBack")}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label={t("name")}>{displayName}</StatCard>
        <StatCard label={t("email")}>{user.email}</StatCard>
        <StatCard label={t("status")}>
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500 align-middle" />
          {t("loggedIn")}
        </StatCard>
      </div>
    </>
  );
}