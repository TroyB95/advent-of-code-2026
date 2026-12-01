import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example = readFileSync(
  new URL("./example.txt", import.meta.url),
  "utf8",
).trimEnd();

describe("day 1", () => {
  it("part 1 example", () => {
    expect(part1(example)).toBe(36376469);
  });

  it.only("part 2 example", () => {
    expect(part2(example)).toBe(284762202);
  });
});
