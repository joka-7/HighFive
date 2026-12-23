import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./ai", () => ({
  isAIReady: vi.fn(() => false),
  complete: vi.fn(),
}));

import { isAIReady, complete } from "./ai";
import {
  generateDailyLesson,
  generateDialogueReply,
  generateListening,
  generatePracticeQuiz,
  generateReading,
  generateSpeaking,
} from "./content";
import curatedA1 from "../data/offline/a1.reading.curated.json";
import { tokenizeEnglish } from "../utils/vocabulary";
import type { GemReading } from "../types";

beforeEach(() => {
  vi.mocked(isAIReady).mockReturnValue(false);
  vi.mocked(complete).mockReset();
});

describe("content service — offline fallbacks (no AI key)", () => {
  it("generateReading returns bundled content with Hebrew text", async () => {
    const reading = await generateReading("A1", []);
    expect(reading.text.length).toBeGreaterThan(10);
    expect(reading.textHe).toBeTruthy();
    expect(reading.questions.length).toBeGreaterThan(0);
    expect(complete).not.toHaveBeenCalled();
  });

  it("generateListening returns bundled content with Hebrew transcript", async () => {
    const clip = await generateListening("A1", []);
    expect(clip.transcript.length).toBeGreaterThan(5);
    expect(clip.transcriptHe).toBeTruthy();
    expect(clip.questions.length).toBeGreaterThan(0);
  });

  it("generateDailyLesson returns a lesson with questions from the offline pool", async () => {
    const lesson = await generateDailyLesson("A1", "Greetings", []);
    expect(lesson.title).toBeTruthy();
    expect(lesson.questions.length).toBeGreaterThanOrEqual(2);
  });

  it("generatePracticeQuiz returns offline questions when AI is off", async () => {
    const quiz = await generatePracticeQuiz("A1", "Mixed grammar", []);
    expect(quiz.questions.length).toBeGreaterThanOrEqual(3);
  });

  it("generateDialogueReply requires an AI key", async () => {
    await expect(
      generateDialogueReply("A1", { en: "Ordering at a cafe" }, [], "Hello", []),
    ).rejects.toThrow(/requires an AI provider key/);
  });
});

describe("content service — dialogue vocabulary", () => {
  it.each([
    ["the learner", "I wnat a croissant", "Hello! Nice to see you."],
    ["the partner", "Hello", "Would you like a croissant?"],
  ])("keeps the reply when %s uses a word not yet taught", async (_who, message, partnerReply) => {
    vi.mocked(isAIReady).mockReturnValue(true);
    vi.mocked(complete).mockResolvedValue(JSON.stringify({ reply: partnerReply, corrections: null }));
    const reply = await generateDialogueReply("A1", { en: "Ordering at a cafe" }, [], message, []);
    expect(reply.reply).toBe(partnerReply);
  });
});

describe("content service — AI failure falls back to offline", () => {
  it("generateDailyLesson falls back when complete() throws", async () => {
    vi.mocked(isAIReady).mockReturnValue(true);
    vi.mocked(complete).mockRejectedValue(new Error("network"));
    const lesson = await generateDailyLesson("A1", "Greetings", []);
    expect(lesson.questions.length).toBeGreaterThanOrEqual(2);
  });

  it("generatePracticeQuiz falls back when AI returns unusable JSON", async () => {
    vi.mocked(isAIReady).mockReturnValue(true);
    vi.mocked(complete).mockResolvedValue("not-json{{{");
    const quiz = await generatePracticeQuiz("A1", "Mixed grammar", []);
    expect(quiz.questions.length).toBeGreaterThanOrEqual(3);
  });
});

// The progressive (generated) reading is titled from the learner's words of
// the day; a curated passage has its own hand-written title.
const PROGRESSIVE_TITLE = "Today's Words (מילות היום)";

/** Everything a learner would need to have met to read `reading`. */
function vocabularyFor(reading: GemReading): string[] {
  const texts = [
    reading.text,
    ...reading.glossary.map((g) => g.example),
    ...reading.questions.flatMap((q) => [q.question, ...q.options]),
  ];
  return [...new Set(texts.flatMap(tokenizeEnglish))];
}

describe("offline content selection — curated vs. progressive", () => {
  it("always returns a bilingual passage", async () => {
    for (const learned of [[], ["house", "water", "friend"]]) {
      const reading = await generateReading("A1", learned, 0);
      expect(reading.textHe).toBeTruthy();
      expect(reading.questions.length).toBeGreaterThan(0);
      expect(reading.questions.every((q) => q.questionHe)).toBe(true);
    }
  });

  it("serves curated prose at the higher levels, where the gate relaxes", async () => {
    const reading = await generateReading("C2", [], 0);
    expect(reading.title).not.toBe(PROGRESSIVE_TITLE);
    expect(reading.textHe).toBeTruthy();
  });

  it("serves a curated passage once the learner's vocabulary covers it", async () => {
    const target = (curatedA1 as GemReading[])[0];
    const reading = await generateReading("A1", vocabularyFor(target), 0);

    expect(reading.title).not.toBe(PROGRESSIVE_TITLE);
    expect(reading.title).toBe(target.title);
    expect(reading.textHe).toBeTruthy();
    expect(reading.questions.every((q) => q.questionHe)).toBe(true);
  });

  it("always returns a full round of speaking prompts", async () => {
    const easy = await generateSpeaking("A1", "daily life", [], 0);
    expect(easy.prompts).toHaveLength(4);

    const target = (curatedA1 as GemReading[])[0];
    const rich = await generateSpeaking("A1", "daily life", vocabularyFor(target), 0);
    expect(rich.prompts).toHaveLength(4);
  });
});

describe("generateDialogueReply", () => {
  it.each([
    {
      name: "adds the scenario's role brief and target phrases to the prompt",
      scenario: { en: "Ordering coffee in London", brief: "You are a friendly barista.", targetPhrases: ["wait for", "a bit"] },
      included: ["You are a friendly barista.", '"wait for", "a bit"', "**bold**"],
    },
    { name: "sends no script for a plain scenario", scenario: { en: "Ordering at a cafe" }, included: ['scenario "Ordering at a cafe"'] },
  ])("$name", async ({ scenario, included }) => {
    vi.mocked(isAIReady).mockReturnValue(true);
    vi.mocked(complete).mockResolvedValue('{"reply":"Hello","corrections":null}');

    await generateDialogueReply("A1", scenario, [], "Hello", []);

    const prompt = String(vi.mocked(complete).mock.calls[0]?.[0]);
    expect([included.every((text) => prompt.includes(text)), "brief" in scenario || !prompt.includes("target phrases")]).toEqual([true, true]);
  });
});
