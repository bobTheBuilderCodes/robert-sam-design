import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default("5000"),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(10),
  CLIENT_URL: z.string().default("http://localhost:5173"),
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD: z.string().min(8)
});

export const env = envSchema.parse(process.env);
