import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import type { listPublishedCourses } from "./queries";

export function CourseCard({ course }: { course: Awaited<ReturnType<typeof listPublishedCourses>>[number] }) {
  return (
    <Card className="flex flex-col">
      <p className="text-sm text-muted-foreground">{course._count.modules} days · lifetime access</p>
      <h3 className="mt-1 font-display text-2xl font-semibold">{course.title}</h3>
      <p className="mt-2 flex-1 text-muted-foreground">{course.summary}</p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-xl font-semibold">{formatPrice(course.pricePaise)}</span>
        <Button asChild><Link href={`/courses/${course.slug}`}>View course</Link></Button>
      </div>
    </Card>
  );
}
