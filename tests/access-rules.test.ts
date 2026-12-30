import { describe, expect, it } from "vitest";
import { canViewLesson, type LessonFacts } from "../src/lib/access-rules";

const student = { id: "s1", role: "STUDENT" } as const;
const admin = { id: "a1", role: "ADMIN" } as const;
const paid: LessonFacts = {
  courseStatus: "PUBLISHED",
  lessonStatus: "PUBLISHED",
  isPreview: false,
  availableAt: null,
  enrollmentStatus: "ACTIVE",
};

describe("canViewLesson", () => {
  it("lets an enrolled student in", () => expect(canViewLesson(student, paid)).toBe(true));
  it("blocks visitors", () => expect(canViewLesson(null, paid)).toBe(false));
  it("blocks students who have not paid", () =>
    expect(canViewLesson(student, { ...paid, enrollmentStatus: null })).toBe(false));
  it("blocks revoked enrolments", () =>
    expect(canViewLesson(student, { ...paid, enrollmentStatus: "REVOKED" })).toBe(false));
  it("blocks draft lessons and draft courses", () => {
    expect(canViewLesson(student, { ...paid, lessonStatus: "DRAFT" })).toBe(false);
    expect(canViewLesson(student, { ...paid, courseStatus: "DRAFT" })).toBe(false);
  });
  it("holds a scheduled lesson until its release", () => {
    const later = { ...paid, availableAt: new Date("2030-01-01") };
    expect(canViewLesson(student, later, new Date("2029-12-31"))).toBe(false);
    expect(canViewLesson(student, later, new Date("2030-01-02"))).toBe(true);
  });
  it("opens free previews to anyone while the course is on sale", () => {
    const preview = { ...paid, isPreview: true, enrollmentStatus: null };
    expect(canViewLesson(null, preview)).toBe(true);
    expect(canViewLesson(null, { ...preview, courseStatus: "ARCHIVED" })).toBe(false);
  });
  it("keeps lifetime access after a course is archived", () =>
    expect(canViewLesson(student, { ...paid, courseStatus: "ARCHIVED" })).toBe(true));
  it("lets the teacher see drafts", () =>
    expect(canViewLesson(admin, { ...paid, lessonStatus: "DRAFT" })).toBe(true));
});
