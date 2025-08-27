import { AuthGuard } from "@/components/AuthGuard";
import DashboardLayout from "@/pages/dashboard/dashboard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard - React Quest",
  description: "Dashboard of React Quest",
};

export default function Home() {
  return (
    <>
      <AuthGuard requireAuth={true} redirectTo="/login">
        <DashboardLayout />
      </AuthGuard>
    </>
  );
}
