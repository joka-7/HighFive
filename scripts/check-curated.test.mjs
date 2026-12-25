import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildAllowedVocabulary, lessonTexts, listeningTexts, readingTexts, speakingTexts, unknownWordsIn } from "../src/utils/vocabulary";
import { CURATED_TOLERANCE } from "../src/services/content";
import { overTolerance } from "./check-curated.mjs";
import { themeScore } from "./content-align.mjs";
import { A1_ORDER } from "./content/a1-order.mjs";
import { A2_ORDER } from "./content/a2-order.mjs";
import { A1_GRAMMAR } from "./content/a1-grammar.mjs";
import { A2_GRAMMAR } from "./content/a2-grammar.mjs";
import { B1_GRAMMAR } from "./content/b1-grammar.mjs";
import { B2_GRAMMAR } from "./content/b2-grammar.mjs";
import { C1_GRAMMAR } from "./content/c1-grammar.mjs";
import { C2_GRAMMAR } from "./content/c2-grammar.mjs";

const textsOf = (item) => [item.text];
const allowed = new Set(["i", "see", "a", "and", "cat", "dog"]);

describe("check-curated", () => {
  describe("overTolerance", () => {
    it.each([
      { name: "an item with only known words", texts: ["I see a cat"], tolerance: 0, over: [] },
      { name: "an item at the tolerance", texts: ["I see a zebra"], tolerance: 1, over: [] },
      { name: "an item one word over the tolerance", texts: ["I see a zebra and a lion"], tolerance: 1, over: [{ index: 0, unknown: ["zebra", "lion"] }] },
      { name: "a repeated unknown word counted once", texts: ["I see a zebra zebra"], tolerance: 1, over: [] },
      { name: "an inflected known word", texts: ["I see cats"], tolerance: 0, over: [] },
    ])("flags $name", ({ texts, tolerance, over }) => {
      const items = texts.map((text) => ({ text }));
      const result = overTolerance(items, textsOf, allowed, tolerance, unknownWordsIn);
      expect(result.map((r) => ({ index: r.index, unknown: r.unknown }))).toEqual(
        over.map((o) => ({ index: o.index, unknown: o.unknown })),
      );
    });

    it("reports the index of each offending item", () => {
      const items = [{ text: "I see a cat" }, { text: "I see a zebra" }, { text: "a dog" }];
      const result = overTolerance(items, textsOf, allowed, 0, unknownWordsIn);
      expect(result.map((r) => r.index)).toEqual([1]);
    });
  });

  describe("the generated A1 pools", () => {
    const read = (file) => JSON.parse(readFileSync(resolve("src/data/offline", file), "utf8"));
    const index = read("vocab-index.json");
    const allowedA1 = buildAllowedVocabulary("A1", [], [], index.A1);
    const tolerance = CURATED_TOLERANCE.A1;

    it.each([
      { kind: "reading", file: "a1.reading.curated.json", textsOf: readingTexts, max: tolerance.reading },
      { kind: "listening", file: "a1.listening.curated.json", textsOf: listeningTexts, max: tolerance.listening },
      { kind: "speaking", file: "a1.speaking.curated.json", textsOf: speakingTexts, max: tolerance.speaking },
    ])("shows every $kind item to a learner who knows the A1 cards", ({ file, textsOf, max }) => {
      const over = overTolerance(read(file), textsOf, allowedA1, max, unknownWordsIn);
      expect(over.map((r) => `#${r.index}: ${r.unknown.join(", ")}`)).toEqual([]);
    });

    it("orders the A1 readings and listenings by the weekly word themes", () => {
      const words = A1_ORDER.flatMap((theme) => theme.words);
      const weekWords = (day) => words.slice(Math.floor(day / 5) * 25, Math.floor(day / 5) * 25 + 25);
      const total = (items, textOf) => items.slice(0, 175).reduce((sum, item, day) => sum + themeScore(textOf(item), weekWords(day)), 0);
      const readings = total(read("a1.reading.curated.json"), (r) => `${r.title} ${r.text}`);
      const listenings = total(read("a1.listening.curated.json"), (l) => l.transcript);
      // Written order scored 73 for readings; aligned order scores several times that.
      expect([readings >= 300, listenings >= 150]).toEqual([true, true]);
    });

    it("gives every A1 reading a different title", () => {
      const titles = read("a1.reading.curated.json").map((r) => r.title);
      expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
    });
  });

  describe("the generated A2 pools", () => {
    const read = (file) => JSON.parse(readFileSync(resolve("src/data/offline", file), "utf8"));
    const index = read("vocab-index.json");
    const allowedA2 = buildAllowedVocabulary("A2", [], [], [...index.A1, ...index.A2]);
    const tolerance = CURATED_TOLERANCE.A2;

    it.each([
      { kind: "reading", file: "a2.reading.curated.json", textsOf: readingTexts, max: tolerance.reading },
      { kind: "listening", file: "a2.listening.curated.json", textsOf: listeningTexts, max: tolerance.listening },
      { kind: "speaking", file: "a2.speaking.curated.json", textsOf: speakingTexts, max: tolerance.speaking },
    ])("shows every $kind item to a learner who knows the A2 cards", ({ file, textsOf, max }) => {
      const over = overTolerance(read(file), textsOf, allowedA2, max, unknownWordsIn);
      expect(over.map((r) => `#${r.index}: ${r.unknown.join(", ")}`)).toEqual([]);
    });

    it("orders the A2 readings and listenings by the weekly word themes", () => {
      const words = A2_ORDER.flatMap((theme) => theme.words);
      const weekWords = (day) => words.slice(Math.floor(day / 5) * 25, Math.floor(day / 5) * 25 + 25);
      const total = (items, textOf) => items.slice(0, 215).reduce((sum, item, day) => sum + themeScore(textOf(item), weekWords(day)), 0);
      const readings = total(read("a2.reading.curated.json"), (r) => `${r.title} ${r.text}`);
      const listenings = total(read("a2.listening.curated.json"), (l) => l.transcript);
      // Written order scored 15 and 22; aligned order scores about 195.
      expect([readings >= 150, listenings >= 150]).toEqual([true, true]);
    });
  });

  describe("the written grammar lessons", () => {
    const read = (file) => JSON.parse(readFileSync(resolve("src/data/offline", file), "utf8"));
    const index = read("vocab-index.json");
    const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];

    it.each([
      { level: "A1", syllabus: A1_GRAMMAR },
      { level: "A2", syllabus: A2_GRAMMAR },
      { level: "B1", syllabus: B1_GRAMMAR },
      { level: "B2", syllabus: B2_GRAMMAR },
      { level: "C1", syllabus: C1_GRAMMAR },
      { level: "C2", syllabus: C2_GRAMMAR },
    ])("shows every $level lesson to a learner who knows the cards up to $level", ({ level, syllabus }) => {
      const taught = levels.slice(0, levels.indexOf(level) + 1).flatMap((l) => index[l]);
      const allowed = buildAllowedVocabulary(level, [], [], taught);
      const lessons = [1, 2, 3, 4].flatMap((q) => read(`${level.toLowerCase()}.q${q}.json`).lessons).slice(0, syllabus.length);

      const over = overTolerance(lessons, lessonTexts, allowed, 0, unknownWordsIn);

      expect(over.map((r) => `${lessons[r.index].title}: ${r.unknown.join(", ")}`)).toEqual([]);
    });
  });
});
