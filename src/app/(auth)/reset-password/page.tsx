import type { Metadata } from "next";
import Link from "next/link";
import { ResetForm } from "@/features/auth/forms";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <>
      <h1 className="mb-5 font-display text-2xl font-semibold">Choose a new password</h1>
      {token ? (
        <ResetForm token={token} />
      ) : (
        <p>This link is invalid or has expired. <Link href="/forgot-password" className="underline">Ask for a new one</Link>.</p>
      )}
    </>
  );
}
