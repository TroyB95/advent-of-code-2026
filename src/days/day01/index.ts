// https://adventofcode.com/2026/day/1
import { lines } from "../../utils.ts";

const parseAndSortIds = (
  input: string,
  sortDirection: "asc" | "dsc",
): [string, number][] => {
  const rows = lines(input);
  const idCountObject: Record<string, number> = {};

  rows.forEach((id: string) => {
    if (id in idCountObject) {
      idCountObject[id] = idCountObject[id] + 1;
      return;
    }

    idCountObject[id] = 1;
  });

  // Convert to array and sort by count
  return Object.entries(idCountObject).sort(
    ([, numberCount], [, numberCount2]) => {
      if (sortDirection === "dsc") {
        return numberCount2 - numberCount;
      }

      return numberCount - numberCount2;
    },
  );
};

export function part1(input: string) {
  const [[id], [id2], [id3]] = parseAndSortIds(input, "dsc");

  return Number(id) * Number(id2) * Number(id3);
}

export function part2(input: string) {
  const [[id], [id2], [id3]] = parseAndSortIds(input, "asc");

  return Number(id) * Number(id2) * Number(id3);
}
