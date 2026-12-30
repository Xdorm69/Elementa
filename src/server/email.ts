import "server-only";
import { env } from "./env";

export async function sendEmail(to: string, subject: string, text: string) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) {
    // Links contain secrets, so they are only printed on a developer's machine.
    if (process.env.NODE_ENV === "development") console.log(`[email to ${to}] ${subject}\n${text}`);
    else console.error("Email not sent: set RESEND_API_KEY and EMAIL_FROM");
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, text }),
  });
  if (!res.ok) console.error(`Email failed with status ${res.status}`);
}
