import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageShell } from "@/components/states";
import { Card } from "@/components/ui/card";
import { requireUser } from "@/server/access";
import { db } from "@/server/db";

export const metadata: Metadata = { title: "My courses" };

export default async function DashboardPage() {
  const viewer = await requireUser();
  const enrollments = await db.enrollment.findMany({
    where: { userId: viewer.id, status: "ACTIVE" },
    select: { id: true, course: { select: { title: true, summary: true } } },
  });
  return (
    <PageShell title="My courses" intro={`Signed in as ${viewer.email}`}>
      {enrollments.length === 0 ? (
        <EmptyState title="You have no courses yet">
          <Link href="/courses" className="underline">Browse the courses</Link>
        </EmptyState>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {enrollments.map((e) => (
            <Card key={e.id}>
              <h2 className="font-semibold">{e.course.title}</h2>
              <p className="mt-1 text-muted-foreground">{e.course.summary}</p>
              <p className="mt-3 text-sm text-muted-foreground">The lesson player arrives in Phase 3.</p>
            </Card>
          ))}
        </div>
      )}
    </PageShell>
  );
}
