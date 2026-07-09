"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/contexts/AuthContext";
import { AppRoute } from "@/lib/enums";

export function useGuestOnly(redirectTo: AppRoute = AppRoute.Dashboard) {
  const router = useRouter();
  const { token, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && token) {
      router.replace(redirectTo);
    }
  }, [isLoading, token, router, redirectTo]);

  return { isLoading, isAuthenticated: Boolean(token) };
}
