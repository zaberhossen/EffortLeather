/** Shared .env.local loader for the scripts in this folder. */
import fs from "node:fs/promises";
import path from "node:path";

export async function loadEnv(file = ".env.local") {
  let raw;
  try {
    raw = await fs.readFile(path.join(process.cwd(), file), "utf-8");
  } catch {
    return;
  }

  for (const line of raw.split("\n")) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/i);
    if (!match) continue;
    const [, key, value] = match;
    if (!process.env[key]) {
      process.env[key] = value.trim().replace(/^["']|["']$/g, "");
    }
  }
}

export function requireEnv(...keys) {
  const missing = keys.filter((key) => !process.env[key]);
  if (missing.length) {
    console.error(`Missing in .env.local: ${missing.join(", ")}`);
    process.exit(1);
  }
  return keys.map((key) => process.env[key]);
}
