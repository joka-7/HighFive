// Which wordings of the shipped words, lessons, questions and passages were read.
//
// scripts/content/approved/{level}.txt holds one fingerprint a line. An item's
// fingerprint covers all the text a learner sees, so editing one word makes the
// item unread again. The order of a question's options is not part of it.

import { fingerprint } from "./question-bank.mjs";

function questionItem(q, where) {
  const options = q.options.map((text, i) => ({ text, he: q.optionsHe?.[i] ?? "" }));
  const answer = options[q.correctIndex];
  const others = options.filter((_, i) => i !== q.correctIndex).sort((a, b) => (a.text < b.text ? -1 : 1));
  const show = ({ text, he }) => (he && he !== text ? `${text} (${he})` : text);
  return {
    id: fingerprint("question", q.question, q.questionHe, q.hintHe ?? "", answer, others, q.explanation),
    where,
    text: [
      q.question,
      q.questionHe,
      ...(q.hintHe ? [`hint: ${q.hintHe}`] : []),
      `*${show(answer)} | ${others.map(show).join(" | ")}`,
      q.explanation,
    ].join("\n  "),
  };
}

function wordItem(w) {
  const shown = [w.word, w.partOfSpeech, w.translation, w.definition, w.example, w.exampleHe, w.contextNote ?? ""];
  return { id: fingerprint("word", ...shown), where: "word", text: shown.filter(Boolean).join(" | ") };
}

const lessonItem = (l) => ({ id: fingerprint("lesson", l.title, l.explanation), where: "lesson", text: `${l.title}\n  ${l.explanation}` });

/** A passage with its questions is one item: a question can only be judged next to its text. */
function passageItem(where, shown, questions) {
  const asked = questions.map((q) => questionItem(q, where));
  return {
    id: fingerprint(where, ...shown, ...asked.map((q) => q.id)),
    where,
    text: [...shown, ...asked.map((q) => q.text)].join("\n  "),
  };
}

const glossaryLine = (g) => `${g.word} (${g.partOfSpeech}) = ${g.translation} | ${g.definition} | ${g.example}`;

const readingItem = (r) => passageItem("reading", [r.title, r.text, r.textHe, ...r.glossary.map(glossaryLine)], r.questions);

const listeningItem = (l) => passageItem("listening", [l.transcript, l.transcriptHe], l.questions);

const speakingItem = (s) => passageItem("speaking", s.prompts.map((p) => `${p.text} = ${p.translation}`), []);

const NO_PASSAGES = { readings: [], listenings: [], speaking: [] };

/**
 * Every distinct item of a level's `days` ({ vocabulary, lessons, quizzes }), level test
 * and written passages ({ readings, listenings, speaking }): { id, where, text }.
 */
export function approvableItems({ vocabulary, lessons, quizzes }, levelTest, passages = NO_PASSAGES) {
  const items = [
    ...vocabulary.flatMap((day) => day.words.map(wordItem)),
    ...lessons.flatMap((l) => [lessonItem(l), ...l.questions.map((q) => questionItem(q, "lesson question"))]),
    ...quizzes.flatMap((z) => z.questions.map((q) => questionItem(q, "quiz question"))),
    ...(levelTest?.questions ?? []).map((q) => questionItem(q, "level test question")),
    ...passages.readings.map(readingItem),
    ...passages.listenings.map(listeningItem),
    ...passages.speaking.map(speakingItem),
  ];
  return [...new Map(items.map((item) => [item.id, item])).values()];
}

/** The items whose current wording is not in `approved` (a Set of ids). */
export const unreadItems = (items, approved) => items.filter((item) => !approved.has(item.id));

/** The ids at the start of the lines of a list: bare ("0123456789ab") or as content:unread prints them ("[0123456789ab] …"). */
export function parseIds(text) {
  return [...text.matchAll(/^\[?([0-9a-f]{12})\b/gm)].map((m) => m[1]);
}

/**
 * The approved list after a reader marked `ids` as read, sorted and without the
 * wordings that no longer ship. Throws on an id that matches no current item.
 */
export function approve(items, approved, ids) {
  const current = new Set(items.map((item) => item.id));
  const unknown = ids.filter((id) => !current.has(id));
  if (unknown.length) throw new Error(`No current item has id ${unknown.join(", ")}`);
  return [...new Set([...approved, ...ids])].filter((id) => current.has(id)).sort();
}
