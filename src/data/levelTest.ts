import type { GemQuestion, Level } from "../types";

// End-of-level tests, written by scripts/generate-content.mjs (buildLevelTest)
// for the levels whose course has a written syllabus. Loaded on demand.

/** Levels that have an end-of-level test; matches the keys of offline/level-test.json. */
export const LEVEL_TEST_LEVELS: readonly Level[] = ["A1", "A2", "B1", "B2", "C1"];

/** Share of right answers needed to pass. */
export const LEVEL_TEST_PASS_RATIO = 0.8;

type LevelTests = Partial<Record<Level, { questions: GemQuestion[] }>>;

let testsPromise: Promise<LevelTests> | null = null;

/** The test's questions for `level`, or null when the level has none. */
export async function loadLevelTest(level: Level): Promise<GemQuestion[] | null> {
  testsPromise ??= import("./offline/level-test.json").then((m) => m.default as LevelTests);
  return (await testsPromise)[level]?.questions ?? null;
}

/** Right answers needed to pass a test of `total` questions. */
export function passMark(total: number): number {
  return Math.ceil(total * LEVEL_TEST_PASS_RATIO);
}

export function hasLevelTest(level: Level): boolean {
  return LEVEL_TEST_LEVELS.includes(level);
}
