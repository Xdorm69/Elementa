import Link from "next/link";
import { site } from "@/config/site";
import { getViewer } from "@/server/access";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/features/auth/sign-out-button";

const links = [
  ["/courses", "Courses"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export async function SiteHeader() {
  const viewer = await getViewer();
  const home = viewer?.role === "ADMIN" ? "/admin" : "/dashboard";
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="font-display text-xl font-semibold">{site.name}</Link>
        <nav aria-label="Main" className="order-last flex w-full gap-5 text-sm sm:order-none sm:w-auto">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="py-1 hover:underline">{label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {viewer ? (
            <>
              <Button asChild size="sm"><Link href={home}>Dashboard</Link></Button>
              <SignOutButton />
            </>
          ) : (
            <>
              <Button asChild size="sm" variant="ghost"><Link href="/login">Log in</Link></Button>
              <Button asChild size="sm"><Link href="/register">Register</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
