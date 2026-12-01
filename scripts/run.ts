/**
 * Usage:
 *   npm run day 1            run both parts of day 1 on your real input
 *   npm run day 1 2          run only part 2
 *   npm run day 1 example    run on src/days/day01/example.txt
 *   npm run day 1 2 example  combine them
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { dayDir, ensureInput, inputPath, pad, parseDay } from "./shared.ts";

type Solution = {
  part1?: (input: string) => unknown;
  part2?: (input: string) => unknown;
};

const args = process.argv.slice(2).map((a) => a.replace(/^--?/, "").toLowerCase());
const useExample = args.some((a) => a === "example" || a === "ex" || a === "e");
const rest = args.filter((a) => !["example", "ex", "e"].includes(a));
const [dayArg, partArg] = rest.map((a) => a.replace(/^(part|p)/, ""));

const day = parseDay(dayArg);
const parts = partArg ? [Number(partArg)] : [1, 2];

const dir = dayDir(day);
const solutionFile = join(dir, "index.ts");
if (!existsSync(solutionFile)) {
  console.error(`No solution for day ${day} yet. Create one with: npm run new ${day}`);
  process.exit(1);
}

let file: string;
if (useExample) {
  file = join(dir, "example.txt");
} else {
  await ensureInput(day);
  file = inputPath(day);
}
if (!existsSync(file)) {
  console.error(`Missing ${useExample ? `src/days/day${pad(day)}/example.txt` : `inputs/day${pad(day)}.txt`}`);
  process.exit(1);
}

// Keep leading whitespace (some puzzles care) but drop the trailing newline.
const input = readFileSync(file, "utf8").replace(/\r\n/g, "\n").replace(/\n+$/, "");
if (!input) {
  console.error(`${file} is empty — paste the ${useExample ? "example" : "puzzle input"} into it first.`);
  process.exit(1);
}

const solution: Solution = await import(pathToFileURL(solutionFile).href);

console.log(`\nDay ${day}${useExample ? " (example)" : ""}`);
for (const part of parts) {
  const fn = part === 1 ? solution.part1 : solution.part2;
  if (!fn) {
    console.log(`  Part ${part}: not implemented`);
    continue;
  }
  const start = performance.now();
  const answer = await fn(input);
  const ms = performance.now() - start;
  console.log(`  Part ${part}: ${answer}   (${ms.toFixed(2)} ms)`);
}
console.log();
