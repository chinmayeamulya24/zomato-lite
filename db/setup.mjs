import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
const schema = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");

// The driver runs one statement at a time, so split the file on semicolons.
const statements = schema
  .split(";")
  .map((s) => s.replace(/^\s*--.*$/gm, "").trim())
  .filter(Boolean);

for (const s of statements) {
  await sql.query(s);
}

console.log("restaurants:", await sql.query("SELECT * FROM restaurants"));
console.log("reviews:", await sql.query("SELECT * FROM reviews ORDER BY id"));
