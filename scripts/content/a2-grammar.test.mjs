import { describe, it, expect } from "vitest";
import { A2_GRAMMAR, A2_GRAMMAR_WEEKS } from "./a2-grammar.mjs";

describe("A2_GRAMMAR", () => {
  it("has 40 weekly foci numbered 1..N in order", () => {
    expect(A2_GRAMMAR_WEEKS.map((w) => w.week)).toEqual(A2_GRAMMAR_WEEKS.map((_, i) => i + 1));
    expect(A2_GRAMMAR_WEEKS.length).toBe(40);
  });

  it("writes whole weeks of five lessons, never past the weekly foci", () => {
    expect(A2_GRAMMAR.length % 5).toBe(0);
    expect(A2_GRAMMAR.length).toBeLessThanOrEqual(A2_GRAMMAR_WEEKS.length * 5);
  });

  it.each(A2_GRAMMAR.map((l, day) => [day, l]))("lesson %i is a well-formed 3-question set", (_day, l) => {
    const problems = [];
    if (!l.title || !l.explanation) problems.push("missing title or explanation");
    if (l.questions.length !== 3) problems.push(`${l.questions.length} questions`);
    if (new Set(l.questions.map((q) => q.question)).size !== l.questions.length) problems.push("repeated question");
    for (const q of l.questions) {
      if (q.options.length !== 4 || new Set(q.options).size !== 4) problems.push(`options of "${q.question}"`);
      if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) problems.push(`answer of "${q.question}"`);
      if (!q.explanation || !q.questionHe || q.optionsHe?.length !== 4) problems.push(`Hebrew of "${q.question}"`);
    }
    expect(problems).toEqual([]);
  });

  it("gives every lesson a different title", () => {
    const titles = A2_GRAMMAR.map((l) => l.title);
    expect(titles.length - new Set(titles).size).toBe(0);
  });
});
