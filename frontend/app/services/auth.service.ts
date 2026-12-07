import { api } from "../lib/api";
import type { User, RegisterInput } from "../types/auth";

export const authService = {
  async register(data: RegisterInput): Promise<User> {
    const response = await api<User>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });

    return response;
  },

  async login(email: string, password: string): Promise<User> {
    const response = await api<User>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    return response;
  },

  async logout(): Promise<{ ok: boolean }> {
    const response = await api<{ ok: boolean }>("/auth/logout", {
      method: "POST",
    });

    return response;
  },

  async me(): Promise<User> {
    const response = await api<User>("/auth/me");

    return response;
  },
};