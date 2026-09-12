/**
 * Pushes project content into the K2 Digital Media `our-works` table.
 *
 *   npm run push:ourworks -- --dry   # plan only, writes nothing
 *   npm run push:ourworks            # insert new rows, update matched ones
 *
 * Matches existing rows on `route` (this table's slug column). Rows not named in
 * scripts/our-works-content.ts are never touched — this table is shared with the
 * live k2digitalmedia.ca site. Nothing is ever deleted.
 *
 * Every row that will be modified is backed up to .backups/ first.
 */

import { createClient } from "@supabase/supabase-js";
import { mkdirSync, writeFileSync } from "node:fs";
import { ourWorksContent } from "./our-works-content.ts";
import { loadEnv } from "./load-env.ts";

const TABLE = "our-works";

const envFiles = loadEnv();
const args = new Set(process.argv.slice(2));
const isDryRun = args.has("--dry") || args.has("--dry-run");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.SUPABASE_SERVICE_ROLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error(
    "Missing credentials in .env.local or .env.\n" +
      `Env files read: ${envFiles.length ? envFiles.join(", ") : "none found"}.`
  );
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });

console.log(`→ ${url}`);
console.log(`→ table: ${TABLE}`);
console.log(`→ mode: ${isDryRun ? "dry run — nothing will be written" : "write"}\n`);

// ---- 1. read the live table -------------------------------------------------

const { data: existing, error: readError } = await supabase
  .from(TABLE)
  .select("id, route, title, category, content")
  .order("id");

if (readError) {
  console.error(`Read failed: ${readError.message}`);
  process.exit(1);
}

const existingRows = existing ?? [];
const byRoute = new Map(existingRows.map((row) => [row.route, row]));
console.log(`Live rows: ${existingRows.length}`);

// ---- 2. split into inserts and updates --------------------------------------

const inserts = ourWorksContent.filter((row) => !byRoute.has(row.route));
const updates = ourWorksContent.filter((row) => byRoute.has(row.route));
const untouched = existingRows.filter(
  (row) => !ourWorksContent.some((item) => item.route === row.route)
);

console.log(`\nPlan: ${inserts.length} insert, ${updates.length} update, ${untouched.length} untouched\n`);

for (const row of inserts) {
  console.log(
    `  + ${row.route.padEnd(36)} ${row.category.padEnd(16)} ${String(row.content.length).padStart(5)} chars  ${row.title}`
  );
}
for (const row of updates) {
  const current = byRoute.get(row.route)!;
  console.log(
    `  ~ ${row.route.padEnd(36)} ${row.category.padEnd(16)} ${String(
      current.content?.length ?? 0
    ).padStart(5)} → ${String(row.content.length).padStart(5)} chars  (id ${current.id})`
  );
}
if (untouched.length) {
  console.log(`\n  ${untouched.length} live rows left completely untouched:`);
  console.log(
    `  ${untouched.map((row) => row.route).join(", ")}`
  );
}

if (isDryRun) {
  console.log("\nDry run — nothing written.");
  process.exit(0);
}

// ---- 3. back up anything about to change ------------------------------------

if (updates.length) {
  mkdirSync(".backups", { recursive: true });
  const routes = updates.map((row) => row.route);
  const { data: backup } = await supabase
    .from(TABLE)
    .select("*")
    .in("route", routes);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const file = `.backups/our-works-before-push-${stamp}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`\nBacked up ${backup?.length ?? 0} row(s) to ${file}`);
}

// ---- 4. write ---------------------------------------------------------------

let inserted = 0;
let updated = 0;

for (const row of inserts) {
  const { error } = await supabase.from(TABLE).insert(row);
  if (error) {
    console.error(`  ✗ insert ${row.route}: ${error.message}`);
    continue;
  }
  inserted += 1;
  console.log(`  ✓ inserted ${row.route}`);
}

for (const row of updates) {
  const current = byRoute.get(row.route)!;
  // route is the match key, so it is not part of the update payload
  const { route, ...payload } = row;
  const { error } = await supabase.from(TABLE).update(payload).eq("id", current.id);
  if (error) {
    console.error(`  ✗ update ${route}: ${error.message}`);
    continue;
  }
  updated += 1;
  console.log(`  ✓ updated ${route} (id ${current.id})`);
}

// ---- 5. verify --------------------------------------------------------------

const { data: final } = await supabase
  .from(TABLE)
  .select("id, route, category, content")
  .order("id");

const counts: Record<string, number> = {};
for (const row of final ?? []) {
  const category = row.category ?? "(none)";
  counts[category] = (counts[category] ?? 0) + 1;
}

console.log(`\nDone. ${inserted} inserted, ${updated} updated.`);
console.log(`Table now holds ${final?.length ?? 0} rows:`);
for (const [category, count] of Object.entries(counts).sort()) {
  console.log(`   ${category.padEnd(22)} ${count}`);
}
