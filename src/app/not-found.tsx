import Link from "next/link";

export default function NotFound() {
  return (
    <div className="p-12 text-center">
      <h1 className="font-display text-2xl font-semibold">Page not found</h1>
      <Link href="/" className="mt-3 inline-block underline">Go to the home page</Link>
    </div>
  );
}
