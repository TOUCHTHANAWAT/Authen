"use client";

import { useRequireAuth } from "../hooks/use-require-auth";
import { DashboardShell } from "../components/dashboard/dashboard-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useRequireAuth(); // ยัง redirect ไป /login เมื่อไม่ได้ login เหมือนเดิม

  return <DashboardShell user={user}>{children}</DashboardShell>;
}