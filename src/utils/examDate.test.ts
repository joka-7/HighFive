import { describe, it, expect } from "vitest";
import { daysUntilExam } from "./examDate";

const NOW = new Date(2026, 11, 23, 15, 30).getTime();

describe("daysUntilExam", () => {
  it.each([
    ["same day", "2026-12-23", 0],
    ["tomorrow", "2026-12-24", 1],
    ["across a year boundary", "2027-01-02", 10],
    ["yesterday", "2026-12-22", -1],
    ["over a DST change", "2027-04-01", 99],
  ])("%s", (_name, date, expected) => {
    expect(daysUntilExam(date, NOW)).toBe(expected);
  });

  it.each(["", "23/12/2026", "2026-13-01", "2026-02-30"])("throws on %j", (bad) => {
    expect(() => daysUntilExam(bad, NOW)).toThrow("Invalid exam date");
  });
});
