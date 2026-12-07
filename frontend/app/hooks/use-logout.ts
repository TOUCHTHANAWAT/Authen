import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/auth-provider";

export function useLogout() {
  const { logout } = useAuth();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      router.replace("/login");
    } finally {
      setLoggingOut(false);
    }
  }

  return { handleLogout, loggingOut };
}