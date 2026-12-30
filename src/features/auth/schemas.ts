import { z } from "zod";

const email = z.email("Enter a valid email address");
const password = z.string().min(10, "Use at least 10 characters").max(128);

export const loginSchema = z.object({ email, password: z.string().min(1, "Enter your password") });
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email,
  password,
  isAdult: z.boolean().refine((v) => v, "You must be 18 or older to register"),
});
export const forgotSchema = z.object({ email });
export const resetSchema = z.object({ password });
