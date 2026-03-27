"use client";

import { Header } from "@/components/layout/header";
import { ClientDashboardContent } from "@/components/dashboard/client-dashboard";

export default function ClientDashboardPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Dashboard" subtitle="Track your campaign progress" />
      <div className="flex-1 overflow-auto p-6">
        <ClientDashboardContent />
      </div>
    </div>
  );
}
