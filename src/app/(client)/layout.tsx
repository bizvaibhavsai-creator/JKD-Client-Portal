"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { clientNavItems } from "@/lib/constants/routes";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        items={clientNavItems}
        basePath=""
        title="JKD Portal"
        subtitle="Client"
      />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
