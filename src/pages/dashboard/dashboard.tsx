import DashboardCardGrid from "@/components/ui/molecule/DashboardCardGrid";
import SidebarNav from "@/components/ui/molecule/SidebarNav";
import Topbar from "@/components/ui/molecule/Topbar";
import React from "react";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      <SidebarNav />

      <div className="flex flex-col flex-1 bg-white">
        <Topbar />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">Platform Dashboard</h1>
          <DashboardCardGrid />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
