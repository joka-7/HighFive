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

  describe("approvableItems for passages", () => {
    const glossary = [{ word: "bread", partOfSpeech: "noun", translation: "לחם", definition: "מאכל", example: "Fresh bread." }];
    const reading = { title: "Lunch (צהריים)", text: "I eat bread.", textHe: "אני אוכל לחם.", glossary, questions: [question] };
    const listening = { transcript: "I eat bread.", transcriptHe: "אני אוכל לחם.", questions: [question] };
    const speaking = { prompts: [{ text: "I eat bread.", translation: "אני אוכל לחם." }] };
    const none = { vocabulary: [], lessons: [], quizzes: [] };
    const item = (kind, passage) => approvableItems(none, undefined, { readings: [], listenings: [], speaking: [], [kind]: [passage] })[0];

    it.each([
      { kind: "readings", passage: reading, where: "reading" },
      { kind: "listenings", passage: listening, where: "listening" },
      { kind: "speaking", passage: speaking, where: "speaking" },
    ])("lists each of the $kind as one item", ({ kind, passage, where }) => {
      expect(item(kind, passage)).toMatchObject({ where, text: expect.stringContaining("אני אוכל לחם.") });
    });

    it.each([
      { name: "a reading's title", kind: "readings", passage: reading, change: { title: "Dinner (ערב)" } },
      { name: "a reading's text", kind: "readings", passage: reading, change: { text: "I ate bread." } },
      { name: "a reading's translation", kind: "readings", passage: reading, change: { textHe: "אכלתי לחם." } },
      { name: "a glossary definition", kind: "readings", passage: reading, change: { glossary: [{ ...glossary[0], definition: "אוכל" }] } },
      { name: "a reading's question", kind: "readings", passage: reading, change: { questions: [{ ...question, correctIndex: 1 }] } },
      { name: "a transcript", kind: "listenings", passage: listening, change: { transcript: "I ate bread." } },
      { name: "a transcript's translation", kind: "listenings", passage: listening, change: { transcriptHe: "אכלתי לחם." } },
      { name: "a listening's question", kind: "listenings", passage: listening, change: { questions: [{ ...question, explanation: "bread" }] } },
      { name: "a speaking sentence", kind: "speaking", passage: speaking, change: { prompts: [{ text: "I ate bread.", translation: "אני אוכל לחם." }] } },
      { name: "a speaking translation", kind: "speaking", passage: speaking, change: { prompts: [{ text: "I eat bread.", translation: "אכלתי לחם." }] } },
    ])("gives a new id when $name changes", ({ kind, passage, change }) => {
      expect(item(kind, { ...passage, ...change }).id).not.toBe(item(kind, passage).id);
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
