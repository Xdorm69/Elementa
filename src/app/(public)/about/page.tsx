import type { Metadata } from "next";
import { PageShell } from "@/components/states";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About the teacher" };

export default function AboutPage() {
  const t = site.teacher;
  return (
    <PageShell title={t.name} intro={t.title}>
      <p className="max-w-2xl">{t.bio}</p>
      <ul className="mt-6 list-disc space-y-1 pl-5">
        {t.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
    </PageShell>
  );
}
