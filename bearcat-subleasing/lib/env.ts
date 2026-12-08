import { config } from "dotenv";

// dotenv 18 logs "injected env" to stderr, which Vercel reports as a runtime error on every cold start.
config({ path: ".env", quiet: true });

function requireEnv(name: string): string {
	const value = process.env[name];

	if (!value) {
		throw new Error(`Missing required environment variable: ${name}`);
	}

	return value;
}

export const databaseEnv = {
	DATABASE_URL: requireEnv("DATABASE_URL"),
} as const;

export const awsEnv = {
	AWS_REGION: requireEnv("AWS_REGION"),
	AWS_ACCESS_KEY_ID: requireEnv("AWS_ACCESS_KEY_ID"),
	AWS_SECRET_ACCESS_KEY: requireEnv("AWS_SECRET_ACCESS_KEY"),
	AWS_S3_BUCKET: requireEnv("AWS_S3_BUCKET"),
} as const;

export const emailEnv = {
	RESEND_API_KEY: requireEnv("RESEND_API_KEY"),
} as const;
