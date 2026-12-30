import Link from "next/link";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-5 py-8 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <nav aria-label="Legal" className="flex gap-4">
          <Link href="/terms" className="hover:underline">Terms</Link>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/refunds" className="hover:underline">Refunds</Link>
        </nav>
      </div>
    </footer>
  );
}
