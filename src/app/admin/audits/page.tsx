"use client";

import { Header } from "@/components/layout/header";
import { AuditQueue } from "@/components/admin/audit-queue";

export default function AuditsPage() {
  return (
    <div className="flex h-full flex-col">
      <Header
        title="Audit Queue"
        subtitle="Review AI-generated audit reports"
      />
      <div className="flex-1 overflow-auto p-6">
        <AuditQueue />
      </div>
    </div>
  );
}
