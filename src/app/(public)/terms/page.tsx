import type { Metadata } from "next";
import { PageShell } from "@/components/states";

export const metadata: Metadata = { title: "Terms of use" };

export default function Page() {
  return (
    <PageShell title="Terms of use">
      <p className="rounded-md border border-dashed border-border p-4">
        <strong>Draft, to be written before launch.</strong> Describe who may use the courses (18 or older), one account per student, and that lessons and files must not be copied or shared.
      </p>
    </PageShell>
  );
}
