import { describe, it, expect } from "vitest";
import { C2_GRAMMAR } from "./c2-grammar.mjs";
import { C2_SPEAKING } from "./c2-speaking.mjs";

describe("C2_SPEAKING", () => {
  it("has one round for every grammar lesson", () => {
    expect(C2_SPEAKING.length).toBe(C2_GRAMMAR.length);
  });

  it.each(C2_SPEAKING.map((round, day) => [day, round]))("round %i is four bilingual sentences", (_day, round) => {
    const problems = [];
    if (round.prompts.length !== 4) problems.push(`${round.prompts.length} sentences`);
    for (const { text, translation } of round.prompts) {
      if (!text?.trim() || !/[א-ת]/.test(translation ?? "")) problems.push(`incomplete sentence: ${text}`);
    }
    const texts = round.prompts.map((p) => p.text);
    if (new Set(texts).size !== texts.length) problems.push("a sentence is repeated in the round");
    expect(problems).toEqual([]);
  });
});
