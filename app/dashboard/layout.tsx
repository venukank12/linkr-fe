"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/contexts/AuthContext";
import { AppRoute } from "@/lib/enums";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { token, email, isLoading, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !token) {
      router.replace(AppRoute.Login);
    }
  }, [isLoading, token, router]);

  if (isLoading || !token) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <Spinner />
      </main>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-lg font-semibold">Linkr Dashboard</h1>
            <p className="text-sm text-slate-500">{email}</p>
          </div>
          <Button variant="secondary" onClick={logout}>
            Logout
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 p-4 py-8">{children}</main>
    </div>
  );
}
