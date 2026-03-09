import { defineConfig, env } from "prisma/config";
import "dotenv/config"; // Ensure your .env variables are loaded

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: env("DATABASE_URL"), // This must match your .env variable name
  },
});
