import { BrandIcon } from "../ui/brand-icon";
import { Avatar } from "../ui/avatar";
import { getDisplayName } from "../../lib/user";
import type { User } from "../../types/auth";
import { Skeleton } from "../ui/skeleton";

export function Sidebar({
  user,
  children,
}: {
  user: User | null;
  children?: React.ReactNode; // ช่องสำหรับเมนู
}) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 md:flex">
      <div className="flex items-center gap-2.5 px-5 py-4">
        <BrandIcon size="sm" className="dark:bg-white dark:text-neutral-900" />
        <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
          Dashboard
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">{children}</nav>

      <div className="border-t border-neutral-200 p-3 dark:border-neutral-800">
        <div className="flex items-center gap-3 px-2 py-2">
          {user ? (
            <>
              <Avatar name={getDisplayName(user)} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-50">
                  {getDisplayName(user)}
                </p>
                <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                  {user.email}
                </p>
              </div>
            </>
          ) : (
            <>
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-24 rounded" />
                <Skeleton className="h-3 w-32 rounded" />
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}