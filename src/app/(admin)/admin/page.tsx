import type { Metadata } from "next";
import { PageShell } from "@/components/states";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/server/access";
import { db } from "@/server/db";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  await requireAdmin();
  const [courses, students, enrollments] = await Promise.all([
    db.course.count(),
    db.user.count({ where: { role: "STUDENT" } }),
    db.enrollment.count({ where: { status: "ACTIVE" } }),
  ]);
  return (
    <PageShell title="Admin" intro="Course editing and uploads arrive in Phase 2.">
      <dl className="grid gap-4 sm:grid-cols-3">
        {[["Courses", courses], ["Students", students], ["Enrolments", enrollments]].map(([label, value]) => (
          <Card key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-3xl font-semibold tabular-nums">{value}</dd>
          </Card>
        ))}
      </dl>
    </PageShell>
  );
}
