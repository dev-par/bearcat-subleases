import { after } from "next/server";

import { db } from "@/db/db";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins/admin";

import { sendEmail } from "@/lib/email";
import { DEFAULT_USER_ROLE } from "@/types/user";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg", // or "mysql", "sqlite"
    }),
	plugins: [admin({ defaultRole: DEFAULT_USER_ROLE })],
	emailAndPassword: {
		enabled: true,
		requireEmailVerification: true,
		// With email verification on, a duplicate sign-up returns a fake user. Without the
		// admin plugin's fields here it would show role: null while real users show "user",
		// letting anyone tell whether an email is registered.
		customSyntheticUser: ({ coreFields, additionalFields, id }) => ({
			...coreFields,
			role: DEFAULT_USER_ROLE,
			banned: false,
			banReason: null,
			banExpires: null,
			...additionalFields,
			id,
		}),
		sendResetPassword: async ({ user, url }) => {
			await sendEmail({
				to: user.email,
				subject: "Reset your password",
				text: `Click the link to reset your password: ${url}`,
			});
		},
		revokeSessionsOnPasswordReset: true,
	},
	emailVerification: {
		sendVerificationEmail: async ({ user, url }) => {
			await sendEmail({
				to: user.email,
				subject: "Verify your email address",
				text: `Click the link to verify your email: ${url}`,
			});
		},
		sendOnSignUp: true,
		autoSignInAfterVerification: true,
		sendOnSignIn: true,
	},
	advanced: {
		backgroundTasks: {
			handler: (promise) => {
				after(promise);
			},
		},
	},
	trustedOrigins: [
		"https://www.bearcatsubleasing.com",
		"https://bearcatsubleasing.com",
		"https://bearcat-subleasing.vercel.app",
		"https://bearcat-subleases.vercel.app",
		"https://*-dev-pars-projects.vercel.app",
	],
});