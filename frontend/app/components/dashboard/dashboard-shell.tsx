import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import type { User } from "../../types/auth";

export function DashboardShell({
  user,
  children,
}: {
  user: User | null;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <Topbar titleKey="overview" />
      <div className="flex min-w-0 min-h-0 flex-1">
        <Sidebar user={user} />
        <div className="relative flex-1 min-w-0 min-h-0 overflow-y-auto p-6 md:p-8 bg-neutral-50 dark:bg-neutral-950">
          <div className="pointer-events-none absolute inset-0 mesh-gradient" />
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}