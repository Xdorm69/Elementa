import type { Metadata } from "next";
import { EmptyState, PageShell } from "@/components/states";
import { CourseCard } from "@/features/courses/course-card";
import { listPublishedCourses } from "@/features/courses/queries";

export const metadata: Metadata = { title: "Courses" };
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await listPublishedCourses();
  return (
    <PageShell title="Courses" intro="One payment unlocks every lesson in a course, for life.">
      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => <CourseCard key={c.id} course={c} />)}
      </div>
      {courses.length === 0 && <EmptyState title="No courses are open yet">Please check back soon.</EmptyState>}
    </PageShell>
  );
}
