import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { canViewLesson, type Viewer } from "@/lib/access-rules";
import { auth } from "./auth";
import { db } from "./db";

export const getViewer = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  // Read the role from the database so that changes apply immediately.
  return db.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true },
  });
});

export async function requireUser() {
  const viewer = await getViewer();
  if (!viewer) redirect("/login");
  return viewer;
}

/** Call this in every admin page, server action and route handler. */
export async function requireAdmin() {
  const viewer = await requireUser();
  if (viewer.role !== "ADMIN") notFound();
  return viewer;
}

/** Call this before issuing any video token or download link. */
export async function canAccessLesson(viewer: Viewer, lessonId: string) {
  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    select: {
      status: true,
      isPreview: true,
      availableAt: true,
      module: { select: { courseId: true, course: { select: { status: true } } } },
    },
  });
  if (!lesson) return false;

  const enrollment = viewer
    ? await db.enrollment.findUnique({
        where: { userId_courseId: { userId: viewer.id, courseId: lesson.module.courseId } },
        select: { status: true },
      })
    : null;

  return canViewLesson(viewer, {
    courseStatus: lesson.module.course.status,
    lessonStatus: lesson.status,
    isPreview: lesson.isPreview,
    availableAt: lesson.availableAt,
    enrollmentStatus: enrollment?.status ?? null,
  });
}
