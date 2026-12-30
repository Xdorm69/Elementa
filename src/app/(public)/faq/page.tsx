import type { Metadata } from "next";
import { PageShell } from "@/components/states";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <PageShell title="Frequently asked questions">
      <div className="divide-y divide-border rounded-lg border border-border bg-card">
        {site.faqs.map((f) => (
          <details key={f.q} className="p-4">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-2 text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </PageShell>
  );
}
