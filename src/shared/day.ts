/** Puzzle #1 is 5 December 2026 (UTC). A new puzzle starts every day at 00:00 UTC. */
const EPOCH_UTC = Date.UTC(2026, 11, 5);
const DAY_MS = 24 * 60 * 60 * 1000;

export const getTodayNumber = (now: number = Date.now()): number =>
  Math.max(1, Math.floor((now - EPOCH_UTC) / DAY_MS) + 1);

export const msUntilNextPuzzle = (now: number = Date.now()): number => {
  const sinceEpoch = now - EPOCH_UTC;
  return DAY_MS - (((sinceEpoch % DAY_MS) + DAY_MS) % DAY_MS);
};
