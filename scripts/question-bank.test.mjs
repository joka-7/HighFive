import { describe, expect, it, vi } from "vitest";
import { fingerprint, openQuestionBank, serializeQuestionBank } from "./question-bank.mjs";

const card = {
  word: "bread",
  partOfSpeech: "noun",
  definition: "מאכל אפוי מקמח",
  example: "I eat bread every day.",
  exampleHe: "אני אוכל לחם כל יום.",
  translation: "לחם",
};
const empty = { words: {}, lessons: {} };
const drafted = { question: "drafted" };

/** What a bank holds after drafting one question about `card`. */
function draftedBank() {
  const bank = openQuestionBank(empty, { draft: true });
  bank.wordQuestion(card, "gap", () => ({ question: "stored" }));
  return bank.contents();
}

describe("question-bank", () => {
  describe("fingerprint", () => {
    it.each([
      { name: "is the same for the same parts", other: ["a", "b"], same: true },
      { name: "changes with any part", other: ["a", "c"], same: false },
      { name: "keeps the borders between parts", other: ["ab", ""], same: false },
    ])("$name", ({ other, same }) => {
      expect(fingerprint("a", "b") === fingerprint(...other)).toBe(same);
    });
  });

  describe("openQuestionBank", () => {
    it("returns the stored question without building a new one", () => {
      const make = vi.fn(() => drafted);
      const question = openQuestionBank(draftedBank(), { draft: true }).wordQuestion(card, "gap", make);
      expect({ question, calls: make.mock.calls.length }).toEqual({ question: { question: "stored" }, calls: 0 });
    });

    it.each([
      { name: "the card changed", used: { ...card, translation: "כיכר לחם" }, kind: "gap" },
      { name: "the kind is new", used: card, kind: "meaning" },
    ])("drafts a question when $name", ({ used, kind }) => {
      const bank = openQuestionBank(draftedBank(), { draft: true });
      expect(bank.wordQuestion(used, kind, () => drafted)).toEqual(drafted);
    });

    it("drafts again when the stored question no longer fits", () => {
      const bank = openQuestionBank(draftedBank(), { draft: true, stillFits: (q) => q.question !== "stored" });
      expect(bank.wordQuestion(card, "gap", () => drafted)).toEqual(drafted);
    });

    it("throws instead of building when it is not drafting", () => {
      const bank = openQuestionBank(empty, { draft: false });
      expect(() => bank.wordQuestion(card, "gap", () => drafted)).toThrow("content:draft");
      expect(() => bank.practiceLesson(200, () => drafted)).toThrow("content:draft");
    });

    it("keeps stored practice lessons and drafts missing ones", () => {
      const bank = openQuestionBank({ words: {}, lessons: { 200: { title: "stored", questions: [] } } }, { draft: true });
      const titles = [200, 201].map((day) => bank.practiceLesson(day, () => ({ title: "drafted" })).title);
      expect(titles).toEqual(["stored", "drafted"]);
    });

    it("drops the entries nothing uses", () => {
      expect(openQuestionBank(draftedBank(), { draft: true }).contents()).toEqual(empty);
    });
  });

  describe("serializeQuestionBank", () => {
    it("writes one entry a line that reads back unchanged", () => {
      const text = serializeQuestionBank(draftedBank());
      expect(JSON.parse(text)).toEqual(draftedBank());
      expect(text.split("\n").filter((line) => line.startsWith('"bread|gap"'))).toHaveLength(1);
    });
  });
});
