import { Header } from "@/components/layout/header";
import { StudentDetail } from "@/components/admin/student-detail";

export const runtime = "edge";

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="flex h-full flex-col">
      <Header title="Student Detail" subtitle="View student progress" />
      <div className="flex-1 overflow-auto p-6">
        <StudentDetail studentId={id} />
      </div>
    </div>
  );
}
