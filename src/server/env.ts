import "server-only";
import { z } from "zod";

const optional = z.string().optional().transform((v) => v || undefined);

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  BETTER_AUTH_SECRET: z.string().min(32, "Use at least 32 characters"),
  BETTER_AUTH_URL: z.url(),
  RESEND_API_KEY: optional,
  EMAIL_FROM: optional,
});

export const env = schema.parse(process.env);
