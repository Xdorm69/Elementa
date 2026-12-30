import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { db } from "./db";
import { sendEmail } from "./email";
import { env } from "./env";

const emailConfigured = Boolean(env.RESEND_API_KEY && env.EMAIL_FROM);

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  trustedOrigins: ["https://elementa-phi.vercel.app"],
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 10,
    requireEmailVerification: emailConfigured,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) =>
      sendEmail(user.email, "Reset your password", `Set a new password here:\n${url}`),
  },
  emailVerification: {
    sendOnSignUp: emailConfigured,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) =>
      sendEmail(user.email, "Confirm your email", `Confirm your email here:\n${url}`),
  },
  user: {
    additionalFields: {
      // input: false means nobody can make themselves an admin through the API.
      role: { type: "string", defaultValue: "STUDENT", input: false },
      isAdult: { type: "boolean", required: true, input: true },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email" && ctx.body?.isAdult !== true) {
        throw new APIError("BAD_REQUEST", { message: "You must be 18 or older to register." });
      }
    }),
  },
  // Stored in Postgres so the limit holds across serverless instances.
  rateLimit: {
    enabled: true,
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 5 },
      "/request-password-reset": { window: 300, max: 3 },
    },
  },
  plugins: [nextCookies()], // keep last
});
