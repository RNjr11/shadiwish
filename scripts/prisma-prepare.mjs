import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

// Load .env if present locally (without failing in CI where env vars are injected)
const envPath = path.join(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

const dbUrl = process.env.DATABASE_URL || "";
const isPostgres =
  dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://");

const schemaPath = isPostgres
  ? "prisma/schema.postgresql.prisma"
  : "prisma/schema.prisma";

console.log(
  `[prisma-prepare] Detected ${isPostgres ? "PostgreSQL" : "SQLite"} -> generating client from ${schemaPath}`
);

execSync(`npx prisma generate --schema=${schemaPath}`, {
  stdio: "inherit",
});
