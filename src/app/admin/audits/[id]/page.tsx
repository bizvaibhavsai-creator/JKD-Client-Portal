import { Header } from "@/components/layout/header";
import { AuditReview } from "@/components/admin/audit-review";

export const runtime = "edge";

export default async function AuditDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="flex h-full flex-col">
      <Header title="Audit Review" subtitle="Review and approve audit" />
      <div className="flex-1 overflow-auto p-6">
        <AuditReview auditId={id} />
      </div>
    </div>
  );
}
