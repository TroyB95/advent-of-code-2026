/**
 * Usage: npm run new 3
 * Creates src/days/day03/ with a solution template, a test file and an empty example.txt,
 * and downloads your input if AOC_SESSION is set.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { YEAR, dayDir, ensureInput, pad, parseDay } from "./shared.ts";

const day = parseDay(process.argv[2]);
const dir = dayDir(day);

if (existsSync(join(dir, "index.ts"))) {
  console.log(`src/days/day${pad(day)} already exists — not overwriting.`);
} else {
  mkdirSync(dir, { recursive: true });

  writeFileSync(
    join(dir, "index.ts"),
    `// https://adventofcode.com/${YEAR}/day/${day}
import { lines } from "../../utils.ts";

export function part1(input: string) {
  const rows = lines(input);
  return rows.length;
}

export function part2(input: string) {
  return undefined;
}
`,
  );

  writeFileSync(
    join(dir, "index.test.ts"),
    `import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example = readFileSync(new URL("./example.txt", import.meta.url), "utf8").trimEnd();

describe("day ${day}", () => {
  it.todo("part 1 example", () => {
    expect(part1(example)).toBe(0);
  });

  it.todo("part 2 example", () => {
    expect(part2(example)).toBe(0);
  });
});
`,
  );

  writeFileSync(join(dir, "example.txt"), "");
  console.log(`Created src/days/day${pad(day)}/ (index.ts, index.test.ts, example.txt)`);
}

await ensureInput(day);
console.log(`\nNext: paste the example into src/days/day${pad(day)}/example.txt, then run  npm run day ${day} example`);
