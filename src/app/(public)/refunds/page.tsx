import type { Metadata } from "next";
import { PageShell } from "@/components/states";

export const metadata: Metadata = { title: "Refund policy" };

export default function Page() {
  return (
    <PageShell title="Refund policy">
      <p className="rounded-md border border-dashed border-border p-4">
        <strong>Draft, to be written before launch.</strong> State whether refunds are given, the time limit, and how to ask for one.
      </p>
    </PageShell>
  );
}
