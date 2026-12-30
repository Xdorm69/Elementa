import Link from "next/link";
import { DayGrid } from "@/components/day-grid";
import { EmptyState } from "@/components/states";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/config/site";
import { CourseCard } from "@/features/courses/course-card";
import { listPublishedCourses } from "@/features/courses/queries";

export const dynamic = "force-dynamic";

const day = [
  ["Watch", "A video lesson that adapts to your connection."],
  ["Read", "Notes you can download as PDF."],
  ["Practise", "A test paper, and online questions where the teacher adds them."],
];

export default async function HomePage() {
  const courses = await listPublishedCourses();
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Learn chemistry in 60 days, one lesson at a time</h1>
            <p className="mt-4 max-w-md text-lg opacity-90">
              Daily video lessons, notes and tests from {site.teacher.name}. Pay once and keep access for life.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="lg"><Link href="/courses">See the courses</Link></Button>
              <Button asChild variant="ghost" size="lg" className="hover:bg-primary-foreground/10"><Link href="/about">Meet your teacher</Link></Button>
            </div>
          </div>
          <DayGrid days={60} />
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-16 px-5 pt-16">
        <section aria-labelledby="daily">
          <h2 id="daily" className="font-display text-3xl font-semibold">What each day holds</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {day.map(([title, text]) => (
              <Card key={title}><h3 className="font-semibold">{title}</h3><p className="mt-1 text-muted-foreground">{text}</p></Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="courses">
          <h2 id="courses" className="font-display text-3xl font-semibold">Courses</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {courses.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
          {courses.length === 0 && <EmptyState title="New courses are on the way">Please check back soon.</EmptyState>}
        </section>

        {site.testimonials.length > 0 && (
          <section aria-labelledby="students">
            <h2 id="students" className="font-display text-3xl font-semibold">From students</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {site.testimonials.map((t) => (
                <Card key={t.name}><blockquote>{t.quote}</blockquote><p className="mt-2 text-sm font-semibold">{t.name}</p></Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
