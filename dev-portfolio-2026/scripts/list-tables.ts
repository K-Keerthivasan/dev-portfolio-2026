/**
 * READ-ONLY discovery of every table the Supabase REST API exposes.
 *
 *   npm run list:tables
 *
 * Writes nothing. Useful when you know content exists but not what the table is
 * called. Reads PostgREST's OpenAPI description at the API root, which lists
 * each exposed table and its columns.
 */

import { loadEnv } from "./load-env.ts";

const envFiles = loadEnv();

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

console.log(`→ ${url}`);
console.log("→ mode: read only, nothing will be written\n");

const response = await fetch(`${url}/rest/v1/`, {
  headers: { apikey: key, Authorization: `Bearer ${key}` },
});

if (!response.ok) {
  console.error(`API root returned ${response.status} ${response.statusText}`);
  process.exit(1);
}

const spec = (await response.json()) as {
  definitions?: Record<string, { properties?: Record<string, { type?: string }> }>;
  paths?: Record<string, unknown>;
};

const definitions = spec.definitions ?? {};
const names = Object.keys(definitions).sort();

if (names.length === 0) {
  console.log(
    "No tables or views are exposed on the public schema of this project."
  );
  process.exit(0);
}

console.log(`Exposed tables and views (${names.length}):\n`);
for (const name of names) {
  const columns = Object.keys(definitions[name].properties ?? {});
  console.log(`  ${name}  (${columns.length} columns)`);
  console.log(`      ${columns.join(", ")}\n`);
}
