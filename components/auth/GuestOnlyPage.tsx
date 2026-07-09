"use client";

import type { ReactNode } from "react";

import { Spinner } from "@/components/ui/Spinner";
import { useGuestOnly } from "@/hooks/useGuestOnly";

type GuestOnlyPageProps = {
  children: ReactNode;
};

export function GuestOnlyPage({ children }: GuestOnlyPageProps) {
  const { isLoading, isAuthenticated } = useGuestOnly();

  if (isLoading || isAuthenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <Spinner />
      </main>
    );
  }

  return <>{children}</>;
}
