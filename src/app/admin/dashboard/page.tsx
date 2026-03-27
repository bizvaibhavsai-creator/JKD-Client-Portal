"use client";

import { Header } from "@/components/layout/header";
import { AdminDashboardContent } from "@/components/dashboard/admin-dashboard";

export default function AdminDashboardPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Admin Dashboard" subtitle="Manage your 200 students" />
      <div className="flex-1 overflow-auto p-6">
        <AdminDashboardContent />
      </div>
    </div>
  );
}
