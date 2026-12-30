import "server-only";
import { db } from "@/server/db";

export function listPublishedCourses() {
  return db.course.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "asc" },
    select: { id: true, slug: true, title: true, summary: true, pricePaise: true, _count: { select: { modules: true } } },
  });
}

/** Public curriculum preview: titles only, never video IDs or file keys. */
export function getPublishedCourse(slug: string) {
  return db.course.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: {
      id: true,
      title: true,
      summary: true,
      description: true,
      pricePaise: true,
      modules: {
        orderBy: { dayNumber: "asc" },
        select: {
          id: true,
          dayNumber: true,
          title: true,
          lessons: {
            where: { status: "PUBLISHED" },
            orderBy: { position: "asc" },
            select: { id: true, title: true, isPreview: true },
          },
        },
      },
    },
  });
}
