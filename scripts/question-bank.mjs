// The fixed list of generated questions: scripts/content/questions/{level}.json.
//
// `npm run content` only takes questions from it. `npm run content:draft` writes
// the ones a new or edited word card is missing and leaves every other question
// exactly as it is, so a wording that was read stays the wording that ships.

import { createHash } from "node:crypto";

/** A short fingerprint of `parts`; any change to their text changes it. */
export function fingerprint(...parts) {
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex").slice(0, 12);
}

const cardFingerprint = (card) =>
  fingerprint(card.word, card.partOfSpeech, card.definition, card.example, card.exampleHe, card.translation);

/**
 * Looks questions up in `stored` ({ words, lessons }). When one is missing, its
 * card has changed since it was written, or `stillFits(question)` is false (an
 * option's own card changed), `draft` decides: build it, or throw.
 */
export function openQuestionBank(stored, { draft, stillFits = () => true }) {
  const used = { words: {}, lessons: {} };
  const build = (what, make) => {
    if (!draft) throw new Error(`${what}: no question for the current card; run npm run content:draft`);
    return make();
  };
  return {
    /** The question of `kind` about `card`. */
    wordQuestion(card, kind, make) {
      const key = `${card.word}|${kind}`;
      const now = cardFingerprint(card);
      if (!used.words[key]) {
        const entry = stored.words[key];
        used.words[key] = entry?.card === now && stillFits(entry.question) ? entry : { card: now, question: build(key, make) };
      }
      return used.words[key].question;
    },
    /** The generated practice lesson of course day `day`. */
    practiceLesson(day, make) {
      if (!used.lessons[day]) {
        const lesson = stored.lessons[day];
        used.lessons[day] = lesson?.questions.every(stillFits) ? lesson : build(`practice lesson ${day}`, make);
      }
      return used.lessons[day];
    },
    /** Everything looked up so far, without the questions nothing uses any more. */
    contents: () => used,
  };
}

/** The bank as JSON with one question or lesson a line, so a diff shows just what changed. */
export function serializeQuestionBank({ words, lessons }) {
  const lines = (entries) => Object.entries(entries).map(([key, value]) => `${JSON.stringify(key)}: ${JSON.stringify(value)}`).join(",\n");
  return `{"words": {\n${lines(words)}\n}, "lessons": {\n${lines(lessons)}\n}}\n`;
}
