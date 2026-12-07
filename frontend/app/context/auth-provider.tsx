"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/auth.service";
import type { User } from "../types/auth";

type AuthCtx = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const Ctx = createContext<AuthCtx>(null!);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // โหลดหน้าครั้งแรก: ถามเซิร์ฟเวอร์ว่ามี session อยู่ไหม
  useEffect(() => {
    authService
      .me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    setUser(await authService.login(email, password));
  };

  const logout = async () => {
    await authService.logout().catch(() => {});
    setUser(null);
  };

  return (
    <Ctx.Provider value={{ user, loading, login, logout }}>
      {children}
    </Ctx.Provider>
  );
}