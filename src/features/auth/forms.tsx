"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { forgotSchema, loginSchema, registerSchema, resetSchema } from "./schemas";

function Field({ label, error, ...props }: { label: string; error?: string } & React.ComponentProps<"input">) {
  const id = props.name!;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
      <Input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

type Message = { ok: boolean; text: string } | null;

function Status({ message }: { message: Message }) {
  if (!message) return null;
  return (
    <p role={message.ok ? "status" : "alert"} className={message.ok ? "text-sm text-success" : "text-sm text-destructive"}>
      {message.text}
    </p>
  );
}

const fallback = "Something went wrong. Please try again.";

export function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState<Message>(null);
  const form = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema) });
  const { errors, isSubmitting } = form.formState;
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={form.handleSubmit(async (values) => {
        setMessage(null);
        const { error } = await authClient.signIn.email(values);
        if (error) return setMessage({ ok: false, text: error.message ?? fallback });
        router.push("/dashboard");
        router.refresh();
      })}
    >
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...form.register("email")} />
      <Field label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...form.register("password")} />
      <Status message={message} />
      <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Logging in…" : "Log in"}</Button>
      <p className="flex justify-between text-sm">
        <Link href="/forgot-password" className="underline">Forgot password?</Link>
        <Link href="/register" className="underline">Create an account</Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [message, setMessage] = useState<Message>(null);
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { isAdult: false },
  });
  const { errors, isSubmitting } = form.formState;
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={form.handleSubmit(async (values) => {
        setMessage(null);
        const { data, error } = await authClient.signUp.email(values);
        if (error) return setMessage({ ok: false, text: error.message ?? fallback });
        // No session token means the email has to be confirmed first.
        if (!data.token) return setMessage({ ok: true, text: "Check your email to confirm your account." });
        router.push("/dashboard");
        router.refresh();
      })}
    >
      <Field label="Full name" autoComplete="name" error={errors.name?.message} {...form.register("name")} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...form.register("email")} />
      <Field label="Password (10 characters or more)" type="password" autoComplete="new-password" error={errors.password?.message} {...form.register("password")} />
      <div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-0.5 size-4" {...form.register("isAdult")} />
          <span>
            I am 18 or older and accept the <Link href="/terms" className="underline">terms</Link> and{" "}
            <Link href="/privacy" className="underline">privacy policy</Link>.
          </span>
        </label>
        {errors.isAdult && <p className="mt-1 text-sm text-destructive">{errors.isAdult.message}</p>}
      </div>
      <Status message={message} />
      <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Creating account…" : "Create account"}</Button>
      <p className="text-sm">Already registered? <Link href="/login" className="underline">Log in</Link></p>
    </form>
  );
}

export function ForgotForm() {
  const [message, setMessage] = useState<Message>(null);
  const form = useForm<z.infer<typeof forgotSchema>>({ resolver: zodResolver(forgotSchema) });
  const { errors, isSubmitting } = form.formState;
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={form.handleSubmit(async ({ email }) => {
        setMessage(null);
        const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" });
        setMessage(
          error
            ? { ok: false, text: error.message ?? fallback }
            : { ok: true, text: "If that email is registered, a reset link is on its way." },
        );
      })}
    >
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...form.register("email")} />
      <Status message={message} />
      <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send reset link"}</Button>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [message, setMessage] = useState<Message>(null);
  const form = useForm<z.infer<typeof resetSchema>>({ resolver: zodResolver(resetSchema) });
  const { errors, isSubmitting } = form.formState;
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={form.handleSubmit(async ({ password }) => {
        const { error } = await authClient.resetPassword({ newPassword: password, token });
        setMessage(
          error
            ? { ok: false, text: error.message ?? fallback }
            : { ok: true, text: "Password changed. You can now log in." },
        );
      })}
    >
      <Field label="New password" type="password" autoComplete="new-password" error={errors.password?.message} {...form.register("password")} />
      <Status message={message} />
      <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Saving…" : "Save password"}</Button>
      <p className="text-sm"><Link href="/login" className="underline">Back to log in</Link></p>
    </form>
  );
}
