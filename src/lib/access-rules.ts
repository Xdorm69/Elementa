/** Pure permission rules, kept free of database code so they can be tested directly. */
export type Viewer = { id: string; role: "ADMIN" | "STUDENT" } | null;
type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type LessonFacts = {
  courseStatus: Status;
  lessonStatus: Status;
  isPreview: boolean;
  availableAt: Date | null;
  enrollmentStatus: "ACTIVE" | "REVOKED" | null;
};

export function canViewLesson(viewer: Viewer, f: LessonFacts, now = new Date()): boolean {
  if (viewer?.role === "ADMIN") return true;
  if (f.lessonStatus !== "PUBLISHED" || f.courseStatus === "DRAFT") return false;
  if (f.availableAt && f.availableAt > now) return false;
  if (f.isPreview && f.courseStatus === "PUBLISHED") return true;
  // Lifetime access: an archived course stays open to people who already bought it.
  return viewer !== null && f.enrollmentStatus === "ACTIVE";
}
