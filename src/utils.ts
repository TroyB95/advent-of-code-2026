/** Split input into lines. Handles Windows (\r\n) and Unix (\n) line endings. */
export const lines = (input: string) => input.split(/\r?\n/);

/** Split input into blank-line-separated blocks. Handles Windows and Unix line endings. */
export const blocks = (input: string) => input.split(/\r?\n\r?\n/);

/** Every integer (including negatives) found in a string. */
export const ints = (s: string) => (s.match(/-?\d+/g) ?? []).map(Number);

/** Input as a 2D array of characters: grid[row][col]. */
export const grid = (input: string) => lines(input).map((l) => [...l]);

export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const product = (xs: number[]) => xs.reduce((a, b) => a * b, 1);

/** Up, right, down, left as [dRow, dCol]. */
export const DIRS4 = [[-1, 0], [0, 1], [1, 0], [0, -1]] as const;
/** All 8 neighbours as [dRow, dCol]. */
export const DIRS8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]] as const;

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
