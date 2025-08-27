"use client";

import { AuthGuard } from "@/components/AuthGuard";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard requireAuth={false} redirectTo="/">
      {children}
    </AuthGuard>
  );
}
