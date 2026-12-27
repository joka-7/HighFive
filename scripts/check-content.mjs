// Checks what learners actually get (src/data/offline/*.json, written by
// scripts/generate-content.mjs) against the content rules in content-rules.mjs,
// with the CEFR reference lists in scripts/content/cefr/, and lists every word,
// lesson, question or passage nobody read in its current wording (content-approval.mjs).
// Prints every problem and exits 1 when there is one:
//
//   npm run content:check

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { IRREGULAR_PLURALS, VERBS } from "./content/banks.mjs";
import { IRREGULAR_PAST } from "./content-text.mjs";
import { LEVEL_OVERRIDES } from "./content/level-overrides.mjs";
import { SYNONYMS } from "./content/synonyms.mjs";
import { unreadItems } from "./content-approval.mjs";
import { readApproved, readJson, shippedItems } from "./shipped-content.mjs";
import {
  LEVELS,
  STRICT_LEVELS,
  aboveLevelWords,
  articleGiveaways,
  britishEverydayWords,
  britishSpellings,
  capitalGiveaways,
  capitalizationIssues,
  clozeMisfits,
  buildIrregulars,
  tokenize,
  exampleHasWord,
  fragmentExamples,
  incompleteWords,
  overlappingDays,
  overlappingDistractors,
  mergeCefrIndexes,
  parseCefrCsv,
  shownAnswers,
  synonymDistractors,
  violations,
  withOverrides,
} from "./content-rules.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = join(ROOT, "scripts", "content");
const QUARTERS = [1, 2, 3, 4];

const opening = (text) => `${String(text).split(/\s+/).slice(0, 8).join(" ")}…`;

/** Every English sentence a learner sees at `level`, grouped by part of the app. */
function learnerTexts(level) {
  const lc = level.toLowerCase();
  const daily = QUARTERS.map((q) => readJson(`${lc}.q${q}.json`));
  // Each question and option is its own sentence, so a capitalised option is never mistaken for a name.
  const asked = (q) => [q.question, ...q.options].join(". ");
  const of = (kind) => [...QUARTERS.flatMap((q) => readJson(`${lc}.${kind}.q${q}.json`)), ...readJson(`${lc}.${kind}.curated.json`)];
  const words = [...new Map(daily.flatMap((d) => d.vocabulary.flatMap((day) => day.words)).map((w) => [w.word, w])).values()];
  return [
    { kind: "word example", items: words.map((w) => ({ text: String(w.example), own: String(w.word) })) },
    { kind: "daily quiz", items: daily.flatMap((d) => d.quizzes.flatMap((z) => z.questions)).map((q) => ({ text: asked(q) })) },
    { kind: "grammar question", items: daily.flatMap((d) => d.lessons.flatMap((l) => l.questions)).map((q) => ({ text: asked(q) })) },
    {
      kind: "reading",
      items: of("reading").map((r) => ({
        text: [r.text, ...(r.glossary ?? []).map((g) => g.example), ...(r.questions ?? []).map(asked)].join(". "),
        own: (r.glossary ?? []).map((g) => g.word).join(" "),
      })),
    },
    { kind: "listening", items: of("listening").map((l) => ({ text: [l.transcript, ...(l.questions ?? []).map(asked)].join(". ") })) },
    { kind: "speaking", items: of("speaking").flatMap((s) => s.prompts).map((p) => ({ text: String(p.text) })) },
  ];
}

/**
 * Sentences at `level` with words above it. `known` is every word taught at
 * or below the level; an item's own headword or glossary words also pass.
 */
function aboveLevel(level, cefr, irregulars, known) {
  return learnerTexts(level).flatMap(({ kind, items }) => {
    const distinct = new Map(items.map((item) => [`${item.text}\u0000${item.own ?? ""}`, item])).values();
    return [...distinct].flatMap(({ text, own = "" }) => {
      const words = aboveLevelWords(text, level, cefr, irregulars, new Set([...known, ...tokenize(own)]));
      return words.length ? [{ kind, text: opening(text), words }] : [];
    });
  });
}

/** Problems in the questions, words and same-day passages a learner gets at `level`. */
function qualityChecks(level, irregulars) {
  const lc = level.toLowerCase();
  const daily = QUARTERS.map((q) => readJson(`${lc}.q${q}.json`));
  const questions = daily.flatMap((d) => [...d.quizzes.flatMap((z) => z.questions), ...d.lessons.flatMap((l) => l.questions)]);
  const words = [...new Map(daily.flatMap((d) => d.vocabulary.flatMap((day) => day.words)).map((w) => [w.word, w])).values()];
  const perDay = (kind) => QUARTERS.flatMap((q) => readJson(`${lc}.${kind}.q${q}.json`));
  const readings = perDay("reading");
  const listenings = perDay("listening");
  const unique = (list) => [...new Set(list)];
  const shownText = (q) => [q.question, ...q.options, q.explanation].join(" ");
  return {
    clozeMisfits: unique(clozeMisfits(questions, irregulars)),
    overlappingDistractors: unique(overlappingDistractors(questions)),
    capitalGiveaways: unique(capitalGiveaways(questions)),
    articleGiveaways: unique(articleGiveaways(questions)),
    synonymDistractors: unique(synonymDistractors(questions, SYNONYMS)),
    shownAnswers: unique(shownAnswers(questions)),
    britishSpelling: unique(learnerTexts(level).flatMap(({ items }) => items.flatMap(({ text }) => britishSpellings(text)))),
    britishWords: unique(learnerTexts(level).flatMap(({ items }) => items.flatMap(({ text }) => britishEverydayWords(text)))),
    capitalization: unique([
      ...words.flatMap((w) => capitalizationIssues(`${w.word} ${w.example}`).map((t) => `"${w.word}" (${t})`)),
      ...questions.flatMap((q) => capitalizationIssues(shownText(q)).map((t) => `${q.question.slice(0, 50)} (${t})`)),
    ]),
    fragments: fragmentExamples(words),
    overlappingDays: overlappingDays(readings, listenings),
  };
}

function checkLevel(level, cefr, irregulars) {
  const daily = QUARTERS.map((q) => readJson(`${level.toLowerCase()}.q${q}.json`));
  const wordEntries = daily.flatMap((d) => d.vocabulary.flatMap((day) => day.words));
  const firstOfEach = [...new Map(wordEntries.map((w) => [String(w.word).toLowerCase(), w])).values()];
  return {
    level,
    quality: qualityChecks(level, irregulars),
    incomplete: incompleteWords(firstOfEach),
    aboveLevel: STRICT_LEVELS.includes(level) ? aboveLevel(level, cefr, irregulars, taughtUpTo(level)) : [],
    examplesMissingWord: firstOfEach
      .filter((w) => w.example && !exampleHasWord(String(w.word), String(w.example), irregulars))
      .map((w) => ({ word: String(w.word), example: String(w.example) })),
  };
}

/** Every word taught at or below `level`, as lowercase tokens (each part of a phrase counts). */
function taughtUpTo(level) {
  const known = new Set();
  for (const lower of LEVELS.slice(0, LEVELS.indexOf(level) + 1)) {
    for (const q of QUARTERS) {
      for (const day of readJson(`${lower.toLowerCase()}.q${q}.json`).vocabulary) {
        for (const w of day.words) for (const t of tokenize(String(w.word))) known.add(t);
      }
    }
  }
  return known;
}

const csv = (name) => readFileSync(join(CONTENT, "cefr", name), "utf8");
const cefr = withOverrides(
  mergeCefrIndexes(
    parseCefrCsv(csv("cefrj-vocabulary-profile-1.5.csv")),
    parseCefrCsv(csv("octanove-vocabulary-profile-c1c2-1.0.csv")),
  ),
  LEVEL_OVERRIDES,
);
const irregulars = buildIrregulars(VERBS, IRREGULAR_PLURALS, IRREGULAR_PAST);

const unread = LEVELS.flatMap((level) =>
  unreadItems(shippedItems(level), readApproved(level)).map(({ id, where, text }) => `${level} unread ${where} [${id}]: ${opening(text)}`),
);
const problems = [...violations(LEVELS.map((level) => checkLevel(level, cefr, irregulars))), ...unread];
for (const problem of problems) console.error(problem);
if (problems.length) process.exitCode = 1;
else console.log("All content rules pass.");
