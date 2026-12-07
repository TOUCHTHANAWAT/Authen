export type User = { id: number; email: string; name: string | null };

export type RegisterInput = {
  email: string;
  password: string;
  name?: string;
};