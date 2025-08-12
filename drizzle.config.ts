import type { Config } from "drizzle-kit";
import * as dotenv from "dotenv";
import { parse } from "pg-connection-string";

// Load .env file
dotenv.config();

// Parse DATABASE_URL into pieces
const config = parse(process.env.DATABASE_URL!);

export default {
  schema: "./src/lib/db/schema.ts", // or your correct path
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    host: config.host!,
    port: config.port ? parseInt(config.port) : undefined,
    user: config.user!,
    password: config.password!,
    database: config.database!,
    ssl: true,
  },
} satisfies Config;
