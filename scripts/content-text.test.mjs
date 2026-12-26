import { describe, expect, it } from "vitest";
import { applyInflection, blankWordInText, canInflect, fitsArticle, opensSentence, takesAn, wordFormInText } from "./content-text.mjs";

describe("content-text", () => {
  describe("wordFormInText", () => {
    it.each([
      { name: "a single word", text: "My house is big.", word: "house", form: "house" },
      { name: "a regular inflection", text: "The baby cried.", word: "cry", form: "cried" },
      { name: "an abbreviation with dots", text: "School starts at eight a.m.", word: "a.m.", form: "a.m." },
      { name: "an accented word", text: "We have tea at the café.", word: "café", form: "café" },
      { name: "a past tense of a word ending in e", text: "The balloon exploded.", word: "explode", form: "exploded" },
      { name: "a past tense with a doubled consonant", text: "The audience clapped.", word: "clap", form: "clapped" },
      { name: "an irregular past tense", text: "I withdrew fifty dollars.", word: "withdraw", form: "withdrew" },
      { name: "a phrase as written", text: "I wake up at seven.", word: "wake up", form: "wake up" },
      { name: "a phrase with an inflected first word", text: "They are still waiting for the bus.", word: "wait for", form: "waiting for" },
      { name: "a phrase starting a sentence", text: "Strangely enough, it was open.", word: "strangely enough", form: "Strangely enough" },
      { name: "a contraction in a phrase", text: "I can't stand loud music.", word: "can't stand", form: "can't stand" },
      { name: "a hyphenated word", text: "Keep it up-to-date.", word: "up-to-date", form: "up-to-date" },
      { name: "nothing when the phrase is split", text: "Show me around.", word: "show around", form: null },
      { name: "nothing inside a longer word", text: "The seat is upholstered.", word: "up", form: null },
      { name: "nothing for an empty text", text: "", word: "house", form: null },
    ])("finds $name", ({ text, word, form }) => {
      expect(wordFormInText(text, word)).toBe(form);
    });
  });

  describe("blankWordInText", () => {
    it.each([
      { text: "My house is big.", word: "house", blanked: "My ___ is big." },
      { text: "They are still waiting for the bus.", word: "wait for", blanked: "They are still ___ the bus." },
      { text: "No match here.", word: "house", blanked: "No match here." },
    ])("blanks $word in “$text”", ({ text, word, blanked }) => {
      expect(blankWordInText(text, word)).toBe(blanked);
    });
  });
});

describe("opensSentence", () => {
  it.each([
    { sentence: "___, how are you?", expected: true },
    { sentence: "\"___!\" he said.", expected: true },
    { sentence: "I am here. ___ up!", expected: true },
    { sentence: "I ___ here.", expected: false },
  ])("returns $expected for $sentence", ({ sentence, expected }) => {
    expect(opensSentence(sentence)).toBe(expected);
  });
});

describe("takesAn", () => {
  it.each([
    ["apple", true],
    ["hour", true],
    ["unimportant", true],
    ["uniform", false],
    ["user", false],
    ["European", false],
    ["house", false],
  ])("%s: %s", (word, expected) => {
    expect(takesAn(word)).toBe(expected);
  });
});

describe("fitsArticle", () => {
  it.each([
    { sentence: "I eat an ___ every day.", option: "egg", expected: true },
    { sentence: "I eat an ___ every day.", option: "sandwich", expected: false },
    { sentence: "I have a ___.", option: "egg", expected: false },
    { sentence: "I like ___.", option: "egg", expected: true },
  ])("$option in $sentence: $expected", ({ sentence, option, expected }) => {
    expect(fitsArticle(sentence, option)).toBe(expected);
  });
});

describe("applyInflection", () => {
  it.each([
    ["ed", "drive", "drove"],
    ["ed", "drop", "dropped"],
    ["ed", "misunderstand", "misunderstood"],
    ["ed", "overhear", "overheard"],
    ["ed", "withdraw", "withdrew"],
    ["ed", "flee", "fled"],
    ["ed", "kneel", "knelt"],
    ["ed", "spin", "spun"],
    ["ed", "broadcast", "broadcast"],
    ["ed", "permit", "permitted"],
    ["ed", "extol", "extolled"],
    ["ing", "extol", "extolling"],
    ["ed", "uphold", "upheld"],
    ["ed", "compel", "compelled"],
    ["s", "phenomenon", "phenomena"],
    ["s", "shelf", "shelves"],
    ["ed", "open", "opened"],
    ["ed", "raining", "raining"],
    ["ed", "study", "studied"],
    ["s", "undergo", "undergoes"],
    ["s", "glasses", "glasses"],
    ["s", "businesswoman", "businesswomen"],
    ["s", "child", "children"],
    ["s", "box", "boxes"],
    ["ing", "jog", "jogging"],
    ["ing", "make", "making"],
    [null, "go", "go"],
  ])("applies %s to %s", (kind, word, expected) => {
    expect(applyInflection(kind, word, [{ sg: "child", pl: "children" }])).toBe(expected);
  });
});

describe("canInflect", () => {
  it.each([
    ["s", "table", "noun", true],
    ["s", "credit card", "noun", true],
    ["s", "advice", "noun", false],
    ["s", "olive oil", "noun", false],
    ["s", "Thursday", "noun", false],
    [null, "advice", "noun", true],
    ["s", "bring", "verb", true],
    ["s", "wake up", "verb", false],
    ["ing", "good", "adjective", true],
  ])("for ending %s on %s (%s) is %s", (kind, word, partOfSpeech, expected) => {
    expect(canInflect(kind, word, partOfSpeech)).toBe(expected);
  });
});
