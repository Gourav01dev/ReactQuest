"use client";
import { useAuth } from "@/contexts/AuthContext";
import React from "react";
import toast from "react-hot-toast";
import Image from "next/image";
import { FaHome, FaThLarge, FaUsers, FaBell, FaCog } from "react-icons/fa";
import { MdOutlineLogout } from "react-icons/md";

const SidebarNav = () => {
  const navItems = [FaHome, FaThLarge, FaUsers, FaBell, FaCog];
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Logout failed";
      toast.error(errorMessage);
      console.error("Logout failed:", error);
    }
  };

  return (
    <aside className="w-16 bg-black text-white flex flex-col justify-between items-center py-6">
      <div className="flex flex-col items-center space-y-6">
        <div className="w-10 h-10 relative">
          <Image
            src="/logo.png"
            alt="Logo"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>

        {navItems.map((Icon, idx) => (
          <button
            key={idx}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Icon size={20} />
          </button>
        ))}
      </div>

      <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors mb-2">
        <MdOutlineLogout onClick={handleLogout} size={20} />
      </button>
    </aside>
  );
};

export default SidebarNav;
