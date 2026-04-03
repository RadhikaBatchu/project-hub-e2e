import { z } from "zod";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, ".env") });

const envSchema = z.object({
  BASE_URL: z.string().default("https://projecthub-frontend-staging-2-339805538910.europe-west2.run.app"),
  USERNAME: z.string(),
  PASSWORD: z.string(),
  ADMIN_USERNAME: z.string(),
  ADMIN_PASSWORD: z.string(),
  CI: z.coerce.boolean().default(false),
});

export const env = envSchema.parse(process.env);

export default env;
