/**
 * READ-ONLY inspection of the existing Supabase `projects` table.
 *
 *   npm run inspect:projects
 *   npm run inspect:projects -- --table=our-works
 *
 * Writes nothing. Run this before seeding to see what is already there: every
 * row, which columns exist, and which columns this site expects but is missing.
 * Use the output to decide whether to run the migration and how to map content.
 *
 * Run with plain node — Node 22+ strips the types natively.
 */

import { createClient } from "@supabase/supabase-js";
import { PROJECTS_TABLE } from "../src/lib/supabase/types.ts";
import { loadEnv } from "./load-env.ts";

const envFiles = loadEnv();

// --table=<name> inspects any table; defaults to this site's configured one.
const tableArg = process.argv
  .slice(2)
  .find((arg) => arg.startsWith("--table="));
const TABLE = tableArg ? tableArg.slice("--table=".length) : PROJECTS_TABLE;

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.SUPABASE_SERVICE_ROLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error(
    "Missing credentials. Set NEXT_PUBLIC_SUPABASE_URL and either\n" +
      "SUPABASE_SERVICE_ROLE_KEY (recommended) or NEXT_PUBLIC_SUPABASE_ANON_KEY\n" +
      "in .env.local or .env — see .env.local.example.\n" +
      `Env files read: ${envFiles.length ? envFiles.join(", ") : "none found"}.`
  );
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });

console.log(`→ ${url}`);
console.log(`→ table: ${TABLE}`);
console.log(
  `→ key: ${process.env.SUPABASE_SERVICE_ROLE_KEY ? "service role" : "anon"}`
);
console.log("→ mode: read only, nothing will be written\n");

// ---- does the table exist, and what is in it? -------------------------------

const { data: rows, error } = await supabase
  .from(TABLE)
  .select("*")
  .limit(200);

if (error) {
  console.error(`Read failed: ${error.message}`);
  if (/does not exist|schema cache/i.test(error.message)) {
    console.error(
      `\nNo \`${TABLE}\` table is reachable. Either it lives in another\n` +
        "Supabase project, or it is not exposed to the API. Run\n" +
        "supabase/migrations/0001_projects.sql to create it."
    );
  }
  process.exit(1);
}

console.log(`Rows found: ${rows?.length ?? 0}`);

// ---- columns ----------------------------------------------------------------

const EXPECTED = [
  "id",
  "slug",
  "title",
  "subtitle",
  "category",
  "short_description",
  "content",
  "tags",
  "thumbnail",
  "live_url",
  "repo_url",
  "featured",
  "published",
  "sort_order",
  "created_at",
  "updated_at",
];

let actual: string[] = [];

if (rows && rows.length > 0) {
  actual = Object.keys(rows[0]);
} else {
  // Empty table — probe each expected column individually instead.
  console.log("(table is empty; probing columns one by one)");
  for (const column of EXPECTED) {
    const probe = await supabase.from(TABLE).select(column).limit(1);
    if (!probe.error) actual.push(column);
  }
}

const actualSet = new Set(actual);
const missing = EXPECTED.filter((column) => !actualSet.has(column));
const extra = actual.filter((column) => !EXPECTED.includes(column));

console.log(`\nColumns present (${actual.length}):`);
console.log(`   ${actual.join(", ")}`);

if (missing.length) {
  console.log(`\nExpected by this site but MISSING (${missing.length}):`);
  console.log(`   ${missing.join(", ")}`);
  console.log("   → run supabase/migrations/0001_projects.sql to add them");
} else {
  console.log("\nAll columns this site needs are present.");
}

if (extra.length) {
  console.log(`\nColumns in the table this site does not use (${extra.length}):`);
  console.log(`   ${extra.join(", ")}`);
  console.log("   → left untouched by the seed and the admin editor");
}

// ---- existing content -------------------------------------------------------

if (rows && rows.length > 0) {
  console.log("\nExisting rows:");
  for (const row of rows) {
    const slug = row.slug ?? "(no slug)";
    const title = row.title ?? "(no title)";
    const category = row.category ?? "-";
    const published =
      row.published === undefined ? "?" : row.published ? "live" : "draft";
    console.log(
      `   · ${String(slug).padEnd(38)} ${String(category).padEnd(14)} ${published.padEnd(6)} ${title}`
    );
  }

  console.log("\nFull first row, for column mapping:");
  console.log(JSON.stringify(rows[0], null, 2));
}

console.log("\nNothing was written. Next: npm run seed:projects -- --dry");
