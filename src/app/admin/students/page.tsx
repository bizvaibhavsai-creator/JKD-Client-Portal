"use client";

import { Header } from "@/components/layout/header";
import { StudentList } from "@/components/admin/student-list";

export default function StudentsPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Students" subtitle="Manage all 200 students" />
      <div className="flex-1 overflow-auto p-6">
        <StudentList />
      </div>
    </div>
  );
}
