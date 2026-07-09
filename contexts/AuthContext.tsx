"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { AppRoute } from "@/lib/enums";

import { clearAuth, getStoredEmail, getStoredToken, storeAuth } from "@/lib/auth";
import { login as loginRequest } from "@/lib/linkApi";

type AuthContextValue = {
  token: string | null;
  email: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setToken(getStoredToken());
    setEmail(getStoredEmail());
    setIsLoading(false);
  }, []);

  const login = useCallback(async (loginEmail: string, password: string) => {
    const response = await loginRequest(loginEmail, password);
    storeAuth(response.token, response.email);
    setToken(response.token);
    setEmail(response.email);
    router.push(AppRoute.Dashboard);
  }, [router]);

  const logout = useCallback(() => {
    clearAuth();
    setToken(null);
    setEmail(null);
    router.push(AppRoute.Login);
  }, [router]);

  const value = useMemo(
    () => ({ token, email, isLoading, login, logout }),
    [token, email, isLoading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
