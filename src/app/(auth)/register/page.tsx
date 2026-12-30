import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/features/auth/forms";
import { getViewer } from "@/server/access";

export const metadata: Metadata = { title: "Create your account" };

export default async function Page() {
  if (await getViewer()) redirect("/dashboard");
  return (
    <>
      <h1 className="mb-5 font-display text-2xl font-semibold">Create your account</h1>
      <RegisterForm />
    </>
  );
}
