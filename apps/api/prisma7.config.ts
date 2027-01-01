import { config as loadEnv } from "dotenv";
import { defineConfig, env } from "prisma/config";

// Load the repository-root environment variables.
loadEnv({ path: "../../.env" });

export default defineConfig({
	schema: "prisma/schema.prisma",

	migrations: {
		path: "prisma/migrations",
	},

	datasource: {
		url: env("DATABASE_URL"),
	},
});
