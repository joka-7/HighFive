import { describe, it, expect } from "vitest";
import { A1_SPEAKING } from "./a1-speaking.mjs";
import { A2_SPEAKING } from "./a2-speaking.mjs";
import { B1_SPEAKING } from "./b1-speaking.mjs";
import { B2_SPEAKING } from "./b2-speaking.mjs";
import { C1_SPEAKING } from "./c1-speaking.mjs";
import { C2_SPEAKING } from "./c2-speaking.mjs";

// A sentence that says "I" or "you" in Hebrew has to pick a gender; learners of
// both genders should hear themselves in the scripts.
const FEMININE =
  /(^| )(אני (לא )?(\S+ת|רעבה|שמחה|צמאה|עייפה|צריכה|יכולה|מסכימה|מציעה|רוצה להיות|יוצאת)|את (לא )?(\S+ת|יכולה|מכירה|עייפה|רעבה|רוצה|עושה)|תסתכלי|תראי|תרצי|תוכלי|קחי)( |$|[.,?!])/;

describe("speaking sentences", () => {
  it.each([
    ["A1", A1_SPEAKING],
    ["A2", A2_SPEAKING],
    ["B1", B1_SPEAKING],
    ["B2", B2_SPEAKING],
    ["C1", C1_SPEAKING],
    ["C2", C2_SPEAKING],
  ])("%s addresses or voices a female in many rounds", (_level, rounds) => {
    const feminine = rounds.flatMap((r) => r.prompts).filter((p) => FEMININE.test(p.translation));
    expect(feminine.length).toBeGreaterThanOrEqual(40);
  });
});
