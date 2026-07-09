import type { Metadata } from "next";

import { VisitorInit } from "@/components/VisitorInit";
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
          <VisitorInit />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
