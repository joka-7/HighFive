import { describe, it, expect } from "vitest";
import tests from "./offline/level-test.json";
import {
  hasLevelTest,
  LEVEL_TEST_LEVELS,
  loadLevelTest,
  passMark,
} from "./levelTest";

describe("levelTest", () => {
  it("lists exactly the levels the generated file has", () => {
    expect(Object.keys(tests).sort()).toEqual([...LEVEL_TEST_LEVELS].sort());
  });

  it.each([
    { total: 20, mark: 16 },
    { total: 10, mark: 8 },
    { total: 3, mark: 3 },
  ])("passMark($total) is $mark", ({ total, mark }) => {
    expect(passMark(total)).toBe(mark);
  });

  it.each([
    { level: "A1", has: true },
    { level: "A2", has: true },
    { level: "B1", has: true },
    { level: "B2", has: true },
    { level: "C1", has: true },
    { level: "C2", has: false },
  ] as const)("hasLevelTest($level) is $has", ({ level, has }) => {
    expect(hasLevelTest(level)).toBe(has);
  });

  it("loads 20 distinct questions for each tested level and none for the others", async () => {
    for (const level of LEVEL_TEST_LEVELS) {
      const questions = await loadLevelTest(level);
      expect(questions?.length).toBe(20);
      expect(new Set(questions?.map((q) => q.question)).size).toBe(20);
    }
    expect(await loadLevelTest("C2")).toBeNull();
  });
});
