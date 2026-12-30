import type { Metadata } from "next";
import { ForgotForm } from "@/features/auth/forms";

export const metadata: Metadata = { title: "Reset your password" };

export default function Page() {
  return (
    <>
      <h1 className="mb-5 font-display text-2xl font-semibold">Reset your password</h1>
      <ForgotForm />
    </>
  );
}
