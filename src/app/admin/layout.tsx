"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { adminNavItems } from "@/lib/constants/routes";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        items={adminNavItems}
        basePath="/admin"
        title="JKD Portal"
        subtitle="Admin"
      />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
