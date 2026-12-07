import type { User } from "../types/auth";

export const getDisplayName = (user: User): string => {
  if (user.name) {
    return user.name;
  }

  return user.email;
};