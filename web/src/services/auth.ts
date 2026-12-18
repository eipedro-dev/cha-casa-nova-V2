import { request, tokenStorage } from "../lib/api";

export const login = async (password: string): Promise<void> => {
  const { token } = await request<{ token: string }>("/auth/login", {
    method: "POST",
    body: { password },
  });
  tokenStorage.set(token);
};

export const logout = () => tokenStorage.clear();

export const checkSession = () => request<{ role: string }>("/auth/me", { auth: true });

export const hasToken = () => Boolean(tokenStorage.get());
