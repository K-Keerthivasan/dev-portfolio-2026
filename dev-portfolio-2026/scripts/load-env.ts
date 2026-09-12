/**
 * Loads credentials for the standalone scripts.
 *
 * Reads .env.local first, then .env — matching Next.js precedence, where
 * .env.local wins. Missing files are skipped silently; anything already in the
 * real environment takes priority over both.
 */
export function loadEnv() {
  const loaded: string[] = [];
  for (const file of [".env.local", ".env"]) {
    try {
      process.loadEnvFile(file);
      loaded.push(file);
    } catch {
      // not present, or unreadable — try the next one
    }
  }
  return loaded;
}
