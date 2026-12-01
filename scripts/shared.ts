import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const YEAR = 2026;
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

try {
  process.loadEnvFile(join(ROOT, ".env"));
} catch {
  // no .env — fine, auto-download is just disabled
}

export const pad = (day: number) => String(day).padStart(2, "0");
export const dayDir = (day: number) => join(ROOT, "src", "days", `day${pad(day)}`);
export const inputPath = (day: number) => join(ROOT, "inputs", `day${pad(day)}.txt`);

export function parseDay(raw: string | undefined): number {
  const day = Number(raw);
  if (!raw || !Number.isInteger(day) || day < 1 || day > 25) {
    throw new Error(`Expected a day number 1-25, got "${raw ?? ""}"`);
  }
  return day;
}

/** Downloads the puzzle input if it isn't on disk yet. Returns true if the file exists afterwards. */
export async function ensureInput(day: number): Promise<boolean> {
  const path = inputPath(day);
  if (existsSync(path)) return true;

  const session = process.env.AOC_SESSION?.trim();
  if (!session) {
    console.warn(`No input at inputs/day${pad(day)}.txt and AOC_SESSION isn't set in .env — paste your input there manually.`);
    return false;
  }

  const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
    headers: {
      Cookie: `session=${session}`,
      "User-Agent": "advent-of-code-2026 TypeScript runner (personal use)",
    },
  });
  if (!res.ok) {
    console.warn(`Couldn't download input for day ${day}: ${res.status} ${res.statusText}. (Is the puzzle unlocked and your session cookie current?)`);
    return false;
  }

  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, await res.text());
  console.log(`Downloaded input to inputs/day${pad(day)}.txt`);
  return true;
}
