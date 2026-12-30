import type { Metadata } from "next";
import { PageShell } from "@/components/states";
import { Card } from "@/components/ui/card";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const c = site.contact;
  return (
    <PageShell title="Contact" intro="Questions about a course or enrolment? Get in touch.">
      <Card className="max-w-md space-y-2">
        <p>Email: <a className="underline" href={`mailto:${c.email}`}>{c.email}</a></p>
        <p>Phone: <a className="underline" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></p>
        <p>{c.address}</p>
      </Card>
    </PageShell>
  );
}
