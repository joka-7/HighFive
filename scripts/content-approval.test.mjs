import { describe, expect, it } from "vitest";
import { approvableItems, approve, parseIds, unreadItems } from "./content-approval.mjs";

const word = { word: "bread", partOfSpeech: "noun", translation: "לחם", definition: "מאכל", example: "I eat bread.", exampleHe: "אני אוכל לחם." };
const question = {
  question: 'What does "bread" mean?',
  questionHe: 'מה הפירוש של "bread"?',
  options: ["לחם", "חלב", "מים", "ביצה"],
  optionsHe: ["bread", "milk", "water", "egg"],
  correctIndex: 0,
  explanation: "bread = לחם",
};
const lesson = { title: "a / an", explanation: "an לפני צליל תנועה", questions: [] };
const days = (q = question) => ({ vocabulary: [{ words: [word] }], lessons: [lesson], quizzes: [{ questions: [q] }] });
const ids = (...args) => approvableItems(...args).map((item) => item.id);

describe("content-approval", () => {
  describe("approvableItems", () => {
    it("lists each word, lesson and question once", () => {
      const items = approvableItems(days(), { questions: [question] });
      expect(items.map((item) => item.where)).toEqual(["word", "lesson", "level test question"]);
    });

    it("gives the same id when only the options' order changes", () => {
      const reordered = {
        ...question,
        options: [...question.options].reverse(),
        optionsHe: [...question.optionsHe].reverse(),
        correctIndex: 3,
      };
      expect(ids(days(reordered))).toEqual(ids(days()));
    });

    it.each([
      { name: "the question", change: { question: 'What is "bread"?' } },
      { name: "the Hebrew question", change: { questionHe: "מה זה bread?" } },
      { name: "an option", change: { options: ["לחם", "חלב", "מים", "גבינה"] } },
      { name: "the marked answer", change: { correctIndex: 1 } },
      { name: "a revealed translation", change: { optionsHe: ["bread", "milk", "water", "eggs"] } },
      { name: "the hint", change: { hintHe: "לחם" } },
      { name: "the explanation", change: { explanation: "bread" } },
    ])("gives a new id when $name changes", ({ change }) => {
      expect(ids(days({ ...question, ...change }))[2]).not.toBe(ids(days())[2]);
    });
  });

  describe("unreadItems", () => {
    it("lists only the items that are not approved", () => {
      const items = approvableItems(days());
      expect(unreadItems(items, new Set([items[0].id, items[2].id]))).toEqual([items[1]]);
    });
  });

  describe("parseIds", () => {
    it("reads bare and bracketed ids at the start of a line only", () => {
      expect(parseIds("0123456789ab\n[ba9876543210] quiz question: x\n  see 0123456789ff\n")).toEqual(["0123456789ab", "ba9876543210"]);
    });
  });

  describe("approve", () => {
    const items = approvableItems(days());

    it("adds the ids read and drops wordings that no longer ship", () => {
      expect(approve(items, new Set(["000000000000", items[0].id]), [items[1].id])).toEqual([items[0].id, items[1].id].sort());
    });

    it("throws on an id no current item has", () => {
      expect(() => approve(items, new Set(), ["000000000000"])).toThrow("000000000000");
    });
  });
});
