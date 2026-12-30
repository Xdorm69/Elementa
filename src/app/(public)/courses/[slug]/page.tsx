import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState, PageShell } from "@/components/states";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getPublishedCourse } from "@/features/courses/queries";
import { formatPrice } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getPublishedCourse((await params).slug);
  return course ? { title: course.title, description: course.summary } : {};
}

export default async function CoursePage({ params }: Props) {
  const course = await getPublishedCourse((await params).slug);
  if (!course) notFound();

  return (
    <PageShell title={course.title} intro={course.summary}>
      <div className="grid gap-8 md:grid-cols-[1fr_18rem]">
        <div>
          <p className="whitespace-pre-line">{course.description}</p>
          <h2 className="mt-8 font-display text-2xl font-semibold">Curriculum</h2>
          {course.modules.length === 0 ? (
            <div className="mt-4"><EmptyState title="The curriculum is being prepared" /></div>
          ) : (
            <ol className="mt-4 divide-y divide-border rounded-lg border border-border bg-card">
              {course.modules.map((m) => (
                <li key={m.id} className="flex gap-4 p-4">
                  <span className="flex size-11 shrink-0 flex-col items-center justify-center rounded-md border border-primary text-primary">
                    <span className="text-[10px] leading-none">Day</span>
                    <span className="font-semibold leading-tight tabular-nums">{m.dayNumber}</span>
                  </span>
                  <div>
                    <p className="font-semibold">{m.title}</p>
                    <ul className="text-sm text-muted-foreground">
                      {m.lessons.map((l) => <li key={l.id}>{l.title}{l.isPreview && " (free preview)"}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
        <aside className="order-first md:order-none">
          <Card className="md:sticky md:top-6">
            <p className="text-3xl font-semibold">{formatPrice(course.pricePaise)}</p>
            <p className="mt-1 text-sm text-muted-foreground">One payment. All lessons. Lifetime access.</p>
            {/* Razorpay checkout replaces this in Phase 5. */}
            <Button asChild variant="accent" className="mt-5 w-full"><Link href="/contact">Ask to enrol</Link></Button>
            <p className="mt-2 text-sm text-muted-foreground">Online payment is coming soon.</p>
          </Card>
        </aside>
      </div>
    </PageShell>
  );
}
