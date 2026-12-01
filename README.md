# Advent of Code 2026

Solutions in TypeScript, run directly with [tsx](https://tsx.is) (no build step).

## Setup

```sh
npm install
cp .env.example .env   # optional: paste your adventofcode.com session cookie to auto-download inputs
```

## Daily workflow

```sh
npm run new 1            # scaffold src/days/day01/ and download your input
npm run day 1 example    # run against src/days/day01/example.txt
npm run day 1            # run both parts against inputs/day01.txt -> your answers
npm run day 1 2          # run only part 2
npm test                 # run the example tests (vitest)
```

Each day lives in `src/days/dayNN/index.ts` and exports `part1(input)` and `part2(input)`.
Whatever they return is printed as the answer, along with how long it took.

Without a session cookie, paste your input into `inputs/dayNN.txt` by hand.
`inputs/` and `.env` are git-ignored — Advent of Code asks that puzzle inputs aren't published.

Shared helpers (`lines`, `ints`, `grid`, `DIRS4`, …) are in `src/utils.ts`.
