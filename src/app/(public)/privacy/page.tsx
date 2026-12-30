import type { Metadata } from "next";
import { PageShell } from "@/components/states";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <PageShell title="Privacy policy">
      <p className="rounded-md border border-dashed border-border p-4">
        <strong>Draft, to be written before launch.</strong> List what you collect (name, email, progress, test results, payment references), why, which services process it, and how to ask for deletion.
      </p>
    </PageShell>
  );
}
