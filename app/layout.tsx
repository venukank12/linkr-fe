import type { Metadata } from "next";

import { AppInit } from "@/components/AppInit";
import { AuthProvider } from "@/contexts/AuthContext";

import "./globals.css";

export const metadata: Metadata = {
  title: "Linkr",
  description: "URL shortener with analytics",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <AppInit />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
