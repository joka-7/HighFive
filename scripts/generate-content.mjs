// Offline content generator for HighFive.
//
//   node scripts/generate-content.mjs
//
// Expands the curated banks (scripts/content/*) into a full year of daily
// content per CEFR level and writes it to src/data/offline/. Output is
// deterministic (seeded RNG) so re-running yields identical files.
//
// Grammar questions are built by rule from verified conjugation/article/
// comparative tables, so every correctIndex is correct by construction.
// Vocabulary, reading and listening come from hand-written banks.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  VERBS,
  ADJECTIVES,
  ARTICLE_NOUNS,
  PREP_ITEMS,
  IRREGULAR_PLURALS,
  COUNT_NOUNS,
  MODAL_ITEMS,
  WORD_BANKS,
} from "./content/banks.mjs";
import { READINGS, LISTENINGS, SPEAKING_SENTENCES } from "./content/passages.mjs";
import { MORE_WORDS } from "./content/wordbank-extra.mjs";
import { MORE_WORDS2 } from "./content/wordbank-extra2.mjs";
import { MORE_WORDS3 } from "./content/wordbank-extra3.mjs";
import { MORE_WORDS4 } from "./content/wordbank-extra4.mjs";
import { MORE_WORDS5 } from "./content/wordbank-extra5.mjs";
import { MORE_WORDS6 } from "./content/wordbank-extra6.mjs";
import { MORE_WORDS7 } from "./content/wordbank-extra7.mjs";
import { MORE_WORDS8 } from "./content/wordbank-extra8.mjs";
import { MORE_WORDS9 } from "./content/wordbank-extra9.mjs";
import { MORE_WORDS10 } from "./content/wordbank-extra10.mjs";
import { MORE_WORDS11 } from "./content/wordbank-extra11.mjs";
import { MORE_WORDS12 } from "./content/wordbank-extra12.mjs";
import { MORE_WORDS13 } from "./content/wordbank-extra13.mjs";
import { MORE_WORDS14 } from "./content/wordbank-extra14.mjs";
import { MORE_WORDS15 } from "./content/wordbank-extra15.mjs";
import { MORE_WORDS16 } from "./content/wordbank-extra16.mjs";
import { MORE_WORDS17 } from "./content/wordbank-extra17.mjs";
import { MORE_WORDS18 } from "./content/wordbank-extra18.mjs";
import { MORE_WORDS19 } from "./content/wordbank-extra19.mjs";
import { MORE_WORDS20 } from "./content/wordbank-extra20.mjs";
import { MORE_WORDS21 } from "./content/wordbank-extra21.mjs";
import { MORE_WORDS22 } from "./content/wordbank-extra22.mjs";
import { MORE_WORDS23 } from "./content/wordbank-extra23.mjs";
import { MORE_WORDS24 } from "./content/wordbank-extra24.mjs";
import { MORE_WORDS25 } from "./content/wordbank-extra25.mjs";
import { MORE_WORDS26 } from "./content/wordbank-extra26.mjs";
import { MORE_WORDS27 } from "./content/wordbank-extra27.mjs";
import { MORE_WORDS28 } from "./content/wordbank-extra28.mjs";
import { MORE_WORDS29 } from "./content/wordbank-extra29.mjs";
import { MORE_WORDS30 } from "./content/wordbank-extra30.mjs";
import { MORE_WORDS31 } from "./content/wordbank-extra31.mjs";
import { MORE_WORDS32 } from "./content/wordbank-extra32.mjs";
import { MORE_WORDS33 } from "./content/wordbank-extra33.mjs";
import { LEVEL_MOVES } from "./content/wordbank-level-moves.mjs";
import { WORDS_2026, TAGS_2026 } from "./content/wordbank-2026.mjs";
import { READINGS_2026 } from "./content/passages-2026.mjs";
import { GRAMMAR_2026, GRAMMAR_2026_RULES, SKILL_QUIZ_2026 } from "./content/exercises-2026.mjs";
import { applyInflection, blankWordInText, canInflect, fitsArticle, opensSentence, wordFormInText } from "./content-text.mjs";
import { SYNONYMS } from "./content/synonyms.mjs";
import { areSynonyms, articleGiveaways, overlappingDistractors, shownAnswers, synonymDistractors, translationsShareMeaning } from "./content-rules.mjs";
import { openQuestionBank, serializeQuestionBank } from "./question-bank.mjs";
import { wordIndicesForDay } from "./content-schedule.mjs";
import { applyCurriculumOrder } from "./content-order.mjs";
import { A1_ORDER } from "./content/a1-order.mjs";
import { A2_ORDER } from "./content/a2-order.mjs";
import { B1_ORDER } from "./content/b1-order.mjs";
import { B2_ORDER } from "./content/b2-order.mjs";
import { C1_ORDER } from "./content/c1-order.mjs";
import { C2_ORDER } from "./content/c2-order.mjs";
import { A1_GRAMMAR } from "./content/a1-grammar.mjs";
import { A2_GRAMMAR } from "./content/a2-grammar.mjs";
import { B1_GRAMMAR } from "./content/b1-grammar.mjs";
import { B2_GRAMMAR } from "./content/b2-grammar.mjs";
import { C1_GRAMMAR } from "./content/c1-grammar.mjs";
import { C2_GRAMMAR } from "./content/c2-grammar.mjs";
import { A1_SPEAKING } from "./content/a1-speaking.mjs";
import { A2_SPEAKING } from "./content/a2-speaking.mjs";
import { B1_SPEAKING } from "./content/b1-speaking.mjs";
import { B2_SPEAKING } from "./content/b2-speaking.mjs";
import { C1_SPEAKING } from "./content/c1-speaking.mjs";
import { C2_SPEAKING } from "./content/c2-speaking.mjs";
import { alignToWeeks } from "./content-align.mjs";
import { shuffleOptions } from "./content-questions.mjs";
import { MORE_READINGS, MORE_LISTENINGS } from "./content/passages-extra.mjs";
import { MORE_READINGS2, MORE_LISTENINGS2, MORE_SPEAKING } from "./content/passages-extra2.mjs";
import { MORE_READINGS3, MORE_LISTENINGS3, MORE_SPEAKING3 } from "./content/passages-extra3.mjs";
import { MORE_READINGS4, MORE_LISTENINGS4, MORE_SPEAKING4 } from "./content/passages-extra4.mjs";
import { MORE_READINGS5, MORE_LISTENINGS5, MORE_SPEAKING5 } from "./content/passages-extra5.mjs";
import { MORE_READINGS6, MORE_LISTENINGS6, MORE_SPEAKING6 } from "./content/passages-extra6.mjs";
import { MORE_READINGS7, MORE_LISTENINGS7, MORE_SPEAKING7 } from "./content/passages-extra7.mjs";
import { MORE_READINGS8, MORE_LISTENINGS8, MORE_SPEAKING8 } from "./content/passages-extra8.mjs";
import { MORE_READINGS9, MORE_LISTENINGS9, MORE_SPEAKING9 } from "./content/passages-extra9.mjs";
import { MORE_READINGS10, MORE_LISTENINGS10 } from "./content/passages-extra10.mjs";
import { MORE_READINGS11, MORE_LISTENINGS11 } from "./content/passages-extra11.mjs";
import { MORE_READINGS12, MORE_LISTENINGS12 } from "./content/passages-extra12.mjs";
import { MORE_READINGS13, MORE_LISTENINGS13 } from "./content/passages-extra13.mjs";
import { MORE_READINGS14, MORE_LISTENINGS14 } from "./content/passages-extra14.mjs";
import { MORE_READINGS15, MORE_LISTENINGS15 } from "./content/passages-extra15.mjs";
import { MORE_READINGS16, MORE_LISTENINGS16 } from "./content/passages-extra16.mjs";
import { MORE_READINGS17, MORE_LISTENINGS17 } from "./content/passages-extra17.mjs";
import { MORE_READINGS18, MORE_LISTENINGS18 } from "./content/passages-extra18.mjs";
import { MORE_READINGS19, MORE_LISTENINGS19 } from "./content/passages-extra19.mjs";
import { MORE_READINGS20, MORE_LISTENINGS20 } from "./content/passages-extra20.mjs";
import { MORE_READINGS21, MORE_LISTENINGS21 } from "./content/passages-extra21.mjs";
import { MORE_READINGS22, MORE_LISTENINGS22 } from "./content/passages-extra22.mjs";
import { MORE_READINGS23, MORE_LISTENINGS23 } from "./content/passages-extra23.mjs";
import { MORE_READINGS24, MORE_LISTENINGS24 } from "./content/passages-extra24.mjs";
import { MORE_READINGS25, MORE_LISTENINGS25 } from "./content/passages-extra25.mjs";
import { MORE_READINGS26, MORE_LISTENINGS26 } from "./content/passages-extra26.mjs";
import { MORE_READINGS27, MORE_LISTENINGS27 } from "./content/passages-extra27.mjs";
import { MORE_READINGS28, MORE_LISTENINGS28 } from "./content/passages-extra28.mjs";
import { MORE_READINGS29, MORE_LISTENINGS29 } from "./content/passages-extra29.mjs";
import { MORE_READINGS30, MORE_LISTENINGS30 } from "./content/passages-extra30.mjs";
import { MORE_READINGS31, MORE_LISTENINGS31 } from "./content/passages-extra31.mjs";
import { MORE_READINGS32, MORE_LISTENINGS32 } from "./content/passages-extra32.mjs";
import { MORE_READINGS33, MORE_LISTENINGS33 } from "./content/passages-extra33.mjs";
import { MORE_READINGS34, MORE_LISTENINGS34 } from "./content/passages-extra34.mjs";
import { MORE_READINGS35, MORE_LISTENINGS35 } from "./content/passages-extra35.mjs";
import { MORE_READINGS36, MORE_LISTENINGS36 } from "./content/passages-extra36.mjs";
import { MORE_READINGS37, MORE_LISTENINGS37 } from "./content/passages-extra37.mjs";
import { MORE_READINGS38, MORE_LISTENINGS38 } from "./content/passages-extra38.mjs";
import { MORE_READINGS39, MORE_LISTENINGS39 } from "./content/passages-extra39.mjs";
import { MORE_READINGS40, MORE_LISTENINGS40 } from "./content/passages-extra40.mjs";
import { MORE_READINGS41, MORE_LISTENINGS41 } from "./content/passages-extra41.mjs";
import { MORE_READINGS42, MORE_LISTENINGS42 } from "./content/passages-extra42.mjs";
import { MORE_READINGS43, MORE_LISTENINGS43 } from "./content/passages-extra43.mjs";

// All extra vocabulary rounds, merged in order. Append new rounds here.
const WORD_ROUNDS = [MORE_WORDS, MORE_WORDS2, MORE_WORDS3, MORE_WORDS4, MORE_WORDS5, MORE_WORDS6, MORE_WORDS7, MORE_WORDS8, MORE_WORDS9, MORE_WORDS10, MORE_WORDS11, MORE_WORDS12, MORE_WORDS13, MORE_WORDS14, MORE_WORDS15, MORE_WORDS16, LEVEL_MOVES, WORDS_2026, MORE_WORDS17, MORE_WORDS18, MORE_WORDS19, MORE_WORDS20, MORE_WORDS21, MORE_WORDS22, MORE_WORDS23, MORE_WORDS24, MORE_WORDS25, MORE_WORDS26, MORE_WORDS27, MORE_WORDS28, MORE_WORDS29, MORE_WORDS30, MORE_WORDS31, MORE_WORDS32, MORE_WORDS33];
const READING_ROUNDS = [MORE_READINGS, MORE_READINGS2, MORE_READINGS3, MORE_READINGS4, MORE_READINGS5, MORE_READINGS6, MORE_READINGS7, MORE_READINGS8, MORE_READINGS9, MORE_READINGS10, MORE_READINGS11, MORE_READINGS12, MORE_READINGS13, MORE_READINGS14, MORE_READINGS15, MORE_READINGS16, MORE_READINGS17, MORE_READINGS18, MORE_READINGS19, MORE_READINGS20, MORE_READINGS21, MORE_READINGS22, MORE_READINGS23, MORE_READINGS24, MORE_READINGS25, MORE_READINGS26, MORE_READINGS27, MORE_READINGS28, MORE_READINGS29, MORE_READINGS30, MORE_READINGS31, MORE_READINGS32, MORE_READINGS33, MORE_READINGS34, MORE_READINGS35, MORE_READINGS36, MORE_READINGS37, MORE_READINGS38, MORE_READINGS39, MORE_READINGS40, MORE_READINGS41, MORE_READINGS42, MORE_READINGS43, READINGS_2026];
const LISTENING_ROUNDS = [MORE_LISTENINGS, MORE_LISTENINGS2, MORE_LISTENINGS3, MORE_LISTENINGS4, MORE_LISTENINGS5, MORE_LISTENINGS6, MORE_LISTENINGS7, MORE_LISTENINGS8, MORE_LISTENINGS9, MORE_LISTENINGS10, MORE_LISTENINGS11, MORE_LISTENINGS12, MORE_LISTENINGS13, MORE_LISTENINGS14, MORE_LISTENINGS15, MORE_LISTENINGS16, MORE_LISTENINGS17, MORE_LISTENINGS18, MORE_LISTENINGS19, MORE_LISTENINGS20, MORE_LISTENINGS21, MORE_LISTENINGS22, MORE_LISTENINGS23, MORE_LISTENINGS24, MORE_LISTENINGS25, MORE_LISTENINGS26, MORE_LISTENINGS27, MORE_LISTENINGS28, MORE_LISTENINGS29, MORE_LISTENINGS30, MORE_LISTENINGS31, MORE_LISTENINGS32, MORE_LISTENINGS33, MORE_LISTENINGS34, MORE_LISTENINGS35, MORE_LISTENINGS36, MORE_LISTENINGS37, MORE_LISTENINGS38, MORE_LISTENINGS39, MORE_LISTENINGS40, MORE_LISTENINGS41, MORE_LISTENINGS42, MORE_LISTENINGS43];
const SPEAKING_ROUNDS = [MORE_SPEAKING, MORE_SPEAKING3, MORE_SPEAKING4, MORE_SPEAKING5, MORE_SPEAKING6, MORE_SPEAKING7, MORE_SPEAKING8, MORE_SPEAKING9];
const merge = (rounds, level) => rounds.flatMap((r) => r[level] || []);

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "src", "data", "offline");

const QUESTIONS_DIR = join(__dirname, "content", "questions");
// npm run content:draft: write the bank questions new or edited cards are missing.
const DRAFT = process.argv.includes("--draft");

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const DAYS = 365; // one full year per level

// Output is split into 4 quarter files per level/category instead of one
// ~365-entry file, so a learner only downloads roughly a season's worth of
// content instead of a full year. MUST match QUARTER_SIZES in
// src/utils/daily.ts exactly (kept as a plain duplicate rather than a
// cross-language import, since this is a plain Node script, not part of the
// TS/Vite build).
const QUARTER_SIZES = [92, 91, 91, 91];
if (QUARTER_SIZES.reduce((a, b) => a + b, 0) !== DAYS) {
  throw new Error("QUARTER_SIZES must sum to DAYS");
}

/** Split a DAYS-length array into 4 quarter-sized chunks. */
function splitIntoQuarters(items) {
  if (items.length !== DAYS) {
    throw new Error(`splitIntoQuarters: expected ${DAYS} items, got ${items.length}`);
  }
  const quarters = [];
  let offset = 0;
  for (const size of QUARTER_SIZES) {
    quarters.push(items.slice(offset, offset + size));
    offset += size;
  }
  return quarters;
}

// --- Deterministic RNG (mulberry32) ------------------------------------------
function rngFrom(seedStr) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const normalizeText = (text) => String(text).trim().toLowerCase().replace(/[.!?]+$/, "");

/** "word" = translation, plus the definition unless it only repeats the translation. */
function formatExplanation(w) {
  const base = `"${w.word}" = ${w.translation}.`;
  return normalizeText(w.definition) === normalizeText(w.translation) ? base : `${base} ${w.definition}.`;
}

// Build a 4-option MCQ with optional Hebrew translations for question/options.
function mcq(rng, question, correct, distractors, explanation, fallback = [], he = {}) {
  const opts = [];
  for (const d of [...distractors, ...fallback]) {
    if (d !== correct && !opts.includes(d) && opts.length < 3) opts.push(d);
  }
  if (opts.length < 3) throw new Error(`mcq could not build 4 options for: ${question}`);
  const all = shuffle(rng, [correct, ...opts]);
  const out = {
    question,
    options: all,
    correctIndex: all.indexOf(correct),
    explanation,
  };
  if (he.questionHe) out.questionHe = he.questionHe;
  if (he.optionHe) out.optionsHe = all.map((opt) => he.optionHe(opt));
  return out;
}

// Build `count` questions that are distinct within the set. `make` produces one
// (already randomized) question; we retry when it repeats a question text
// already chosen, so no lesson/quiz shows the same question twice. Retries are
// bounded so a small generator pool can't loop forever — the guard in main()
// then fails the build if a set still couldn't be filled with unique questions.
function genDistinct(make, count, maxTriesPerItem = 60) {
  const out = [];
  const seen = new Set();
  let tries = 0;
  while (out.length < count && tries < count * maxTriesPerItem) {
    tries++;
    const q = make();
    if (seen.has(q.question)) continue;
    seen.add(q.question);
    out.push(q);
  }
  return out;
}

import { EXAMPLE_HE } from "./content/example-he.mjs";

// Last-resort English fallbacks when the example sentence lacks the target word.
const FALLBACK_EN = {
  verb: [
    (w) => `I ${w.word} every day.`,
    (w) => `Please ${w.word}.`,
    (w) => `She can ${w.word}.`,
  ],
  noun: [
    (w) => `I see the ${w.word}.`,
    (w) => `This is a ${w.word}.`,
    (w) => `I like the ${w.word}.`,
  ],
  adjective: [
    (w) => `It is ${w.word}.`,
    (w) => `She looks ${w.word}.`,
    (w) => `That is very ${w.word}.`,
  ],
  adverb: [
    (w) => `She walks ${w.word}.`,
    (w) => `He speaks ${w.word}.`,
  ],
  conjunction: [(w) => `I stayed home ${w.word} I was tired.`],
  preposition: [(w) => `The book is ${w.word} the table.`],
};
const FALLBACK_HE = {
  verb: [
    (w) => `אני ${w.translation} כל יום.`,
    (w) => `בבקשה ${w.translation}.`,
    (w) => `היא יכולה ${w.translation}.`,
  ],
  noun: [
    (w) => `אני רואה את ה${w.translation}.`,
    (w) => `זה ${w.translation}.`,
    (w) => `אני אוהב את ה${w.translation}.`,
  ],
  adjective: [
    (w) => `זה ${w.translation}.`,
    (w) => `היא נראית ${w.translation}.`,
    (w) => `זה מאוד ${w.translation}.`,
  ],
  adverb: [
    (w) => `היא הולכת ${w.translation}.`,
    (w) => `הוא מדבר ${w.translation}.`,
  ],
  conjunction: [(w) => `נשארתי בבית ${w.translation} הייתי עייף.`],
  preposition: [(w) => `הספר ${w.translation} השולחן.`],
};

// The optional curriculum fields a word may carry (see wordbank-2026.mjs).
const BANDS = ["I", "II", "III"];
const SKILL_TYPES = ["receptive", "productive"];

function validateCurriculumFields(w, where) {
  if (w.band !== undefined && !BANDS.includes(w.band)) throw new Error(`${where}: band must be one of ${BANDS.join(", ")}`);
  if (w.skillType !== undefined && !SKILL_TYPES.includes(w.skillType)) {
    throw new Error(`${where}: skillType must be one of ${SKILL_TYPES.join(", ")}`);
  }
  for (const field of ["wordFamily", "contextNote"]) {
    if (w[field] !== undefined && (typeof w[field] !== "string" || !w[field].trim())) {
      throw new Error(`${where}: ${field} must be a non-empty string`);
    }
  }
}

// A word's own fields win over the 2026 tags for words taught before them.
function enrichWord(w, level) {
  const key = `${level}:${w.word}`;
  const exampleHe = w.exampleHe ?? EXAMPLE_HE[key];
  const tagged = { ...(TAGS_2026[w.word.toLowerCase()] ?? {}), ...w };
  return exampleHe ? { ...tagged, exampleHe } : tagged;
}

function englishSentence(w, templateIndex = 0) {
  if (w.example && wordFormInText(w.example, w.word)) return w.example;
  const pos = w.partOfSpeech || "noun";
  const fallbacks = FALLBACK_EN[pos] || FALLBACK_EN.noun;
  return fallbacks[templateIndex % fallbacks.length](w);
}

function hebrewSentence(w, level, templateIndex = 0) {
  const enriched = enrichWord(w, level);
  if (enriched.exampleHe) return enriched.exampleHe;
  const pos = w.partOfSpeech || "noun";
  const fallbacks = FALLBACK_HE[pos] || FALLBACK_HE.noun;
  return fallbacks[templateIndex % fallbacks.length](w);
}

/**
 * Hebrew for the gap in `englishSentence(w, templateIndex)`: the example's
 * translation, or just the missing word's for a template sentence, whose
 * assembled Hebrew (FALLBACK_HE) doesn't conjugate.
 */
function sentenceHe(w, level, templateIndex) {
  if (englishSentence(w, templateIndex) !== w.example) return `המילה החסרה: ${w.translation}`;
  return enrichWord(w, level).exampleHe ?? null;
}

function sentenceForWord(w, level, templateIndex = 0) {
  return englishSentence(w, templateIndex);
}

/** How `form` inflects `lemma` ("s", "es", "ies", "ed", "ied", "d", "ing"), or null when it is irregular. */
function inflectionKind(lemma, form) {
  const base = lemma.toLowerCase();
  const f = form.toLowerCase();
  if (f === base) return "";
  if (IRREGULAR_PLURALS.some((p) => p.sg === base && p.pl === f)) return "s";
  // An irregular past ("withdrew"), so the distractors take the past too.
  if (applyInflection("ed", base) === f) return "ed";
  const trimmed = base.slice(0, -1);
  const kinds = [
    ["s", `${base}s`], ["es", `${base}es`], ["ies", `${trimmed}ies`], ["ed", `${base}ed`],
    ["ied", `${trimmed}ied`], ["d", `${base}d`], ["ing", `${base}ing`], ["ing", `${trimmed}ing`],
  ];
  return kinds.find(([, text]) => text === f)?.[0] ?? (new RegExp(`^${base}(.)\\1(ed|ing)$`).exec(f)?.[2] ?? null);
}

/** Ask which English word fits a real sentence — not a circular "which word is X". */
function buildExampleMcq(rng, w, today, bank, distractorPool, contextNote, level, templateIndex = 0) {
  const full = sentenceForWord(w, level, templateIndex);
  const sentence = blankWordInText(full, w.word);
  const form = wordFormInText(full, w.word) ?? w.word;
  const context =
    contextNote === "from the passage"
      ? "מתוך הקטע"
      : contextNote
        ? contextNote
        : null;
  const distinct = distractorPool.filter((d) => !meansTheSame({ word: d, translation: wordTranslation(d, today, bank) }, w));
  const kind = inflectionKind(w.word, form);
  const samePos = distinct.filter(
    (d) => findInBank(bank, d)?.partOfSpeech === w.partOfSpeech && canInflect(kind, d, w.partOfSpeech),
  );
  // "Thursday" or "TV" as the only capitalized option would give itself away.
  const capitalized = /^[A-Z]/.test(w.word)
    ? bank.filter((b) => /^[A-Z]/.test(b.word) && b.partOfSpeech === w.partOfSpeech && !meansTheSame(b, w)).map((b) => b.word)
    : [];
  const fitting = (words) => words.filter((d) => fitsArticle(sentence, applyInflection(kind, d, IRREGULAR_PLURALS)));
  const pool = [fitting(capitalized), fitting(samePos), samePos].find((words) => words.length >= 3) ?? distinct;
  const lemmaOf = new Map([[form, w.word]]);
  const picked = pickDistinctlyTranslated(shuffle(rng, pool), (d) => wordTranslation(d, today, bank), w.translation, 3);
  const distractors = picked.map((d) => {
    // A lone capital letter would point at the answer.
    const inflected = applyInflection(kind, d, IRREGULAR_PLURALS);
    const shown = opensSentence(sentence) ? inflected[0].toUpperCase() + inflected.slice(1) : inflected;
    lemmaOf.set(shown, d);
    return shown;
  });
  // Distractors are random words, several of which often fit the gap; the
  // sentence's Hebrew is what leaves one right answer.
  const hintHe = sentenceHe(w, level, templateIndex);
  const question = mcq(
    rng,
    `Choose the right word: "${sentence}"`,
    form,
    distractors,
    formatExplanation(w),
    ["table", "chair", "window"],
    {
      questionHe: `איזו מילה משלימה את המשפט: "${sentence}"?${context ? ` (${context})` : ""}`,
      optionHe: (opt) => wordTranslation(lemmaOf.get(opt) ?? opt, today, bank),
    },
  );
  return hintHe ? { ...question, hintHe } : question;
}

/**
 * Without a curated passage the reading takes today's first three words and the
 * listening the last three, so the two on one day share a single sentence and
 * ask about different words.
 */
function buildProgressiveReading(day, vocabulary, bank, level, rng, listening = false) {
  const today = vocabulary[day].words;
  const glossary = today.slice(0, 3);
  const order = today.map((w, i) => ({ w, i }));
  const part = listening ? order.slice(-3) : order.slice(0, 3);
  const text = part.map(({ w, i }) => englishSentence(w, i)).join(" ");
  const textHe = part.map(({ w, i }) => hebrewSentence(w, level, i)).join(" ");
  const title = `Today's Words (מילות היום)`;
  const distractorPool = bank.map((w) => w.word).filter((w) => !today.some((t) => t.word === w));

  const w0 = part[0]?.w ?? today[0];
  const w1 = part[1]?.w ?? w0;
  const shift = listening ? 2 : 0;
  const q1 = buildExampleMcq(rng, w0, today, bank, distractorPool, "from the passage", level, shift);
  const q2 = buildExampleMcq(rng, w1, today, bank, distractorPool, "from the passage", level, shift + 1);

  return { title, text, textHe, glossary, questions: [q1, q2] };
}

/** Whether two cards are too close in meaning to be options of one question. */
const meansTheSame = (a, b) => translationsShareMeaning(a.translation, b.translation) || areSynonyms(a.word, b.word, SYNONYMS);

/** Whether a stored question still agrees with today's cards and the rules for its options. */
function stillFits(question, taught) {
  const englishOptions = !/[\u0590-\u05FF]/.test(question.options.join(""));
  const shown = englishOptions ? (question.optionsHe ?? []) : question.options;
  // A grammar question: its options are not the words of cards.
  if (!shown.some((he) => /[\u0590-\u05FF]/.test(he))) return true;
  return (
    taught.explanations.has(question.explanation) &&
    shown.every((he) => taught.translations.has(he)) &&
    [articleGiveaways, shownAnswers, overlappingDistractors].every((rule) => rule([question]).length === 0) &&
    synonymDistractors([question], SYNONYMS).length === 0
  );
}

const bankIndexes = new WeakMap();

/** The entry for `word`; the index is built once per bank, since each question looks up every distractor. */
function findInBank(bank, word) {
  if (!bankIndexes.has(bank)) bankIndexes.set(bank, new Map(bank.map((b) => [b.word, b])));
  return bankIndexes.get(bank).get(word);
}

function wordTranslation(opt, today, bank) {
  const hit = today.find((b) => b.word === opt) ?? findInBank(bank, opt);
  return hit ? hit.translation : opt;
}

/** The words a skill question tests: the quoted ones in its text, and those it names itself. */
function skillRequirements(item) {
  const quoted = [...item.question.matchAll(/"([^"]+)"/g)].flatMap((m) => m[1].toLowerCase().split(/\s+/));
  return [...quoted, ...(item.requires ?? [])];
}

/**
 * The sixth question of a daily quiz. Even days use a skill question whose words
 * have already been taught (the bank cycles, so each is reused only every other
 * eligible day); odd days review a word taught on or before today, so nothing
 * advanced appears early and nothing repeats every eight days.
 */
function dailyExtraQuestion(day, vocabulary, bank, level, rng, used, bankQuestions) {
  const firstDay = new Map();
  vocabulary.slice(0, day + 1).forEach(({ words }, d) => {
    for (const w of words) if (!firstDay.has(w.word.toLowerCase())) firstDay.set(w.word.toLowerCase(), d);
  });
  const bankWords = new Set(bank.map((w) => w.word.toLowerCase()));
  const taught = (word) => !bankWords.has(word) || firstDay.has(word);
  const eligible = SKILL_QUIZ_2026[level].filter((item) => skillRequirements(item).every(taught));
  if (day % 2 === 0 && eligible.length) {
    const { requires, ...item } = eligible[(day / 2) % eligible.length];
    return item;
  }
  const asked = new Set(used.map((q) => q.question));
  const seen = vocabulary.slice(0, day + 1).flatMap(({ words }) => words);
  for (let tries = 0; tries < 50; tries++) {
    const q = wordQuestion(bankQuestions, pick(rng, seen), "meaning", bank, level);
    if (!asked.has(q.question)) return q;
  }
  throw new Error(`day ${day + 1}: no review question distinct from the quiz`);
}

/** The first `count` words whose Hebrew translations share no meaning with the answer or each other. */
function pickDistinctlyTranslated(words, translationOf, answerTranslation, count) {
  const kept = [];
  const used = [answerTranslation];
  for (const word of words) {
    const t = translationOf(word);
    if (used.some((u) => translationsShareMeaning(t, u))) continue;
    kept.push(word);
    used.push(t);
    if (kept.length === count) break;
  }
  return kept;
}

/** "What does X mean?" — the options are Hebrew translations of other bank words, of the same part of speech when possible. */
function buildMeaningMcq(rng, w, bank) {
  const candidates = bank.filter((b) => b.word !== w.word && b.translation && !meansTheSame(b, w));
  const samePos = candidates.filter((b) => b.partOfSpeech === w.partOfSpeech);
  const others = shuffle(rng, samePos.length >= 3 ? samePos : candidates);
  const distractors = [...new Set(others.map((b) => b.translation))].slice(0, 3);
  const englishOf = new Map([[w.translation, w.word], ...others.map((b) => [b.translation, b.word])]);
  return mcq(rng, `What does "${w.word}" mean?`, w.translation, distractors, formatExplanation(w), [], {
    questionHe: `מה הפירוש של "${w.word}"?`,
    optionHe: (opt) => englishOf.get(opt) ?? opt,
  });
}

/** "Which word means <Hebrew>?" — the options are English words of the same part of speech when possible. */
function buildReverseMcq(rng, w, today, bank, distractorPool) {
  const distinct = distractorPool.filter((d) => !areSynonyms(d, w.word, SYNONYMS));
  const samePos = distinct.filter((d) => findInBank(bank, d)?.partOfSpeech === w.partOfSpeech);
  const pick = (pool) => pickDistinctlyTranslated(shuffle(rng, pool), (d) => wordTranslation(d, today, bank), w.translation, 6);
  const samePosPicked = samePos.length >= 3 ? pick(samePos) : [];
  const distractors = samePosPicked.length >= 3 ? samePosPicked : pick(distinct);
  return mcq(rng, `Which word means "${w.translation}"?`, w.word, distractors, formatExplanation(w), [], {
    questionHe: `איזו מילה פירושה "${w.translation}"?`,
    optionHe: (opt) => wordTranslation(opt, today, bank),
  });
}

// Each word gets one of three kinds of question, rotating with each time the
// word comes back, so a word met two or three times a year is asked about in a
// different way each time: a gap in a real sentence, its Hebrew meaning, or the
// English word for a Hebrew meaning.
const QUIZ_KINDS = ["gap", "meaning", "reverse"];

/** The fixed question of `kind` about `w`, built only when the bank is being drafted. */
function wordQuestion(questions, w, kind, bank, level) {
  return questions.wordQuestion(w, kind, () => {
    const rng = rngFrom(`${level}:${kind}:${w.word}`);
    if (kind === "meaning") return buildMeaningMcq(rng, w, bank);
    const others = bank.map((b) => b.word).filter((word) => word !== w.word);
    return kind === "reverse"
      ? buildReverseMcq(rng, w, [w], bank, others)
      : buildExampleMcq(rng, w, [w], bank, others, null, level);
  });
}

function buildProgressiveQuiz(day, vocabulary, bank, level, bankQuestions) {
  const usedQuestions = new Set();
  const questions = vocabulary[day].words.map((w, i) => {
    const seenBefore = vocabulary.slice(0, day).filter((v) => v.words.some((x) => x.word === w.word)).length;
    const position = bank.findIndex((b) => b.word === w.word);
    const kind = QUIZ_KINDS[(Math.max(position, i) + seenBefore) % QUIZ_KINDS.length];
    // Two of today's words can share a translation; the second then gets a gap question.
    const taken = kind === "reverse" && usedQuestions.has(`Which word means "${w.translation}"?`);
    const q = wordQuestion(bankQuestions, w, taken ? "gap" : kind, bank, level);
    usedQuestions.add(q.question);
    return q;
  });
  return { questions };
}

function buildProgressiveListening(day, vocabulary, bank, level, rng) {
  const reading = buildProgressiveReading(day, vocabulary, bank, level, rng, true);
  const transcript = reading.text;
  const transcriptHe = reading.textHe;
  return { transcript, transcriptHe, questions: reading.questions };
}

function buildProgressiveSpeaking(day, vocabulary, level) {
  const today = vocabulary[day].words;
  const prompts = [];
  for (let i = 0; i < 4; i++) {
    const w = today[i % today.length];
    prompts.push({
      text: englishSentence(w, i),
      translation: hebrewSentence(w, level, i),
    });
  }
  return { prompts };
}

// --- Curated pools ------------------------------------------------------------
// The day-aligned reading/listening arrays above are *progressive*: they are
// built from the learner's five words of the day, so they are always
// vocabulary-safe but they read like word drills. The curated banks in
// scripts/content/passages*.mjs are real hand-written passages — the app
// prefers one of those whenever the learner's vocabulary already covers it
// (see services/content.ts) and falls back to the progressive text otherwise.
//
// An item only qualifies if it is fully bilingual, because the Reading and
// Listening screens require a Hebrew translation and the quiz runner shows
// Hebrew questions. Add `textHe`/`transcriptHe` + `questionHe` to an older
// round (see passages-extra9.mjs for the shape) and it joins the pool.

function questionsAreBilingual(questions) {
  return (
    Array.isArray(questions) &&
    questions.length > 0 &&
    questions.every((q) => typeof q.questionHe === "string" && q.questionHe.length > 0)
  );
}

// Seeded by the item's own text, so the order is stable however rounds move.
function withShuffledOptions(item, level, key) {
  const questions = item.questions.map((q, n) => shuffleOptions(q, rngFrom(`${level}:curated:${key}:${n}`)));
  return { ...item, questions };
}

function curatedReadings(level) {
  return [...READINGS[level], ...merge(READING_ROUNDS, level)]
    .filter((r) => r.textHe && questionsAreBilingual(r.questions))
    .map((r) => withShuffledOptions(r, level, r.text));
}

function curatedListenings(level) {
  return [...LISTENINGS[level], ...merge(LISTENING_ROUNDS, level)]
    .filter((l) => l.transcriptHe && questionsAreBilingual(l.questions))
    .map((l) => withShuffledOptions(l, level, l.transcript));
}

/** Curated speaking sentences grouped into full rounds of 4. */
function curatedSpeaking(level) {
  const sentences = [...SPEAKING_SENTENCES[level], ...merge(SPEAKING_ROUNDS, level)].filter(
    (s) => s && s.text && s.translation,
  );
  const sets = [];
  for (let i = 0; i + 4 <= sentences.length; i += 4) {
    sets.push({ prompts: sentences.slice(i, i + 4) });
  }
  return sets;
}

// --- Per-topic question generators (correct by construction) ------------------
const GEN = {
  presentSimple3rd(rng, ctx) {
    const v = pick(rng, ctx.verbs);
    const subj = pick(rng, ["She", "He", "The teacher", "My friend"]);
    return mcq(
      rng,
      `'${subj} ___ ${v.rest} every day.' — choose the present simple of "${v.base}".`,
      v.third,
      [v.base, v.ing, v.past, v.pp],
      `עם גוף שלישי יחיד (${subj}) הפועל מקבל סיומת: ${v.third}.`,
      ["to " + v.base, "does " + v.base],
      {
        questionHe: `'${subj} ___ ${v.rest} every day.' — בחרו את צורת ההווה הפשוט של "${v.base}" (${v.he}).`,
        optionHe: (opt) => opt,
      },
    );
  },
  pastSimple(rng, ctx) {
    const v = pick(rng, ctx.verbs);
    return mcq(
      rng,
      `What is the past simple of "${v.base}"?`,
      v.past,
      [v.base + "ed", v.pp, v.ing, v.base],
      `הצורה בעבר פשוט של ${v.base} (${v.he}) היא ${v.past}.`,
      ["did " + v.base, "has " + v.base],
      {
        questionHe: `מה הצורה בעבר פשוט של "${v.base}" (${v.he})?`,
        optionHe: (opt) => opt,
      },
    );
  },
  pastParticiple(rng, ctx) {
    const v = pick(rng, ctx.verbs);
    const sentence = v.perfect ?? `I have already ___ ${v.rest}.`;
    return mcq(
      rng,
      `'${sentence}' — past participle of "${v.base}"?`,
      v.pp,
      [v.past, v.base, v.ing],
      `ב-Present Perfect משתמשים ב-past participle: ${v.pp}.`,
      ["to " + v.base, "having " + v.base],
      {
        questionHe: `'${sentence}' — מה ה-past participle של "${v.base}" (${v.he})?`,
        optionHe: (opt) => opt,
      },
    );
  },
  articles(rng, ctx) {
    const n = pick(rng, ctx.nouns);
    return mcq(
      rng,
      `Choose the correct article: '___ ${n.noun}'.`,
      n.art,
      // "the" is not offered: with no context it would be right too.
      ["a", "an", "—", "two"],
      n.art === "an"
        ? `'${n.noun}' מתחילה בצליל תנועה, לכן 'an'.`
        : `'${n.noun}' מתחילה בצליל עיצור, לכן 'a'.`,
      [],
      {
        questionHe: `בחרו את ה-article הנכון: '___ ${n.noun}'.`,
        optionHe: (opt) => opt,
      },
    );
  },
  comparatives(rng, ctx) {
    const a = pick(rng, ctx.adjs);
    const wrongEnding = (ending) => a.adj.replace(/e$/, "") + ending;
    const long = a.comp.startsWith("more ");
    const asked =
      ctx.superlatives && rng() < 0.5
        ? { form: "superlative", he: "ההפלגה", answer: a.sup, near: a.comp }
        : { form: "comparative", he: "ההשוואה", answer: a.comp, near: a.sup };
    return mcq(
      rng,
      `What is the ${asked.form} form of "${a.adj}" (${a.he})?`,
      asked.answer,
      [asked.near, ...(long ? [wrongEnding("er"), wrongEnding("est")] : [`more ${a.adj}`, `most ${a.adj}`])],
      `צורת ${asked.he} של ${a.adj} היא ${asked.answer}.`,
      [],
      {
        questionHe: `מה צורת ${asked.he} (${asked.form}) של "${a.adj}" (${a.he})?`,
        optionHe: (opt) => opt,
      },
    );
  },
  prepositions(rng, ctx) {
    const p = pick(rng, ctx.preps);
    return mcq(rng, `${p.before}___${p.after}`, p.correct, p.wrong, p.he, [], {
      questionHe: p.questionHe ?? `${p.before}___${p.after}`,
      optionHe: (opt) => opt,
    });
  },
  plurals(rng, ctx) {
    const n = pick(rng, ctx.plurals);
    const rule = n.pl.endsWith("ies")
      ? "עיצור ואחריו y: ה-y מתחלפת ב-ies"
      : n.pl.endsWith("ves")
        ? `הסיומת ${n.sg.endsWith("fe") ? "fe" : "f"} מתחלפת ב-ves`
        : "צורה חריגה, לא תוספת s";
    return mcq(
      rng,
      `What is the plural of "${n.sg}" (${n.he})?`,
      n.pl,
      [n.sg + "s", n.sg + "es"],
      `הרבים של ${n.sg} הוא ${n.pl} (${rule}).`,
      [n.pl + "s", n.sg + "ren"],
      {
        questionHe: `מה הרבים של "${n.sg}" (${n.he})?`,
        optionHe: (opt) => opt,
      },
    );
  },
  quantifier(rng, ctx) {
    const n = pick(rng, ctx.countNouns);
    const correct = n.type === "uncount" ? "much" : "many";
    return mcq(
      rng,
      `'How ___ ${n.noun} do you need?'`,
      correct,
      ["much", "many", "some", "any"].filter((x) => x !== correct),
      n.type === "uncount"
        ? `'${n.noun}' (${n.he}) אינו נספר, ולכן 'much'.`
        : `'${n.noun}' (${n.he}) נספר ברבים, ולכן 'many'.`,
      ["few", "little"],
      {
        questionHe: `'How ___ ${n.noun} do you need?' — בחרו את המילה הנכונה.`,
        optionHe: (opt) => opt,
      },
    );
  },
  presentContinuous(rng, ctx) {
    // "see" is not used in the continuous in its basic meaning.
    const v = pick(rng, ctx.verbs.filter((x) => x.base !== "see"));
    return mcq(
      rng,
      `'She is ___ ${v.rest} now.' — the -ing form of "${v.base}"?`,
      v.ing,
      [v.base + "ing", v.base, v.third],
      `צורת ה-ing של ${v.base} היא ${v.ing}.`,
      ["to " + v.base, v.base + "ed"],
      {
        questionHe: `'She is ___ ${v.rest} now.' — מה צורת ה-ing של "${v.base}" (${v.he})?`,
        optionHe: (opt) => opt,
      },
    );
  },
  modals(rng, ctx) {
    const m = pick(rng, ctx.modals);
    return mcq(rng, `${m.before}___${m.after}`, m.correct, m.wrong, m.he, [], {
      questionHe: m.questionHe ?? `${m.before}___${m.after}`,
      optionHe: (opt) => opt,
    });
  },
  // 2026 B2–C1 structures (exercises-2026.mjs), one generator per topic.
  ...Object.fromEntries(
    Object.entries(GRAMMAR_2026).map(([key, items]) => [
      key,
      (rng) => {
        const it = pick(rng, items);
        return mcq(rng, `${it.before}___${it.after}`, it.correct, it.wrong, GRAMMAR_2026_RULES[key], [], {
          questionHe: `השלימו את המשפט: ${it.before}___${it.after}`,
          optionHe: (opt) => opt,
        });
      },
    ]),
  ),
  vocabMeaning(rng, ctx, topic) {
    const words = topic.partsOfSpeech ? ctx.words.filter((w) => topic.partsOfSpeech.includes(w.partOfSpeech)) : ctx.words;
    const w = pick(rng, words);
    const q = buildMeaningMcq(rng, w, ctx.words);
    return {
      ...q,
      question: `"${w.example}" — what does "${w.word}" mean?`,
      questionHe: `"${w.example}" — מה הפירוש של "${w.word}"?`,
    };
  },
};

// --- Per-level curriculum: rotating grammar/vocab topics ----------------------
// Each topic has a Hebrew explanation (shown in the lesson) and a generator key.
function curriculum(levelIdx) {
  const base = [
    { key: "vocabMeaning", title: "Vocabulary in Context (אוצר מילים בהקשר)", explanation: "בשיעור זה נתרגל מילים שימושיות ברמה שלך. כל מילה מופיעה בתוך משפט. קראו קודם את המשפט כולו, ונסו לזכור לא רק את התרגום אלא גם איך משתמשים במילה." },
  ];
  const basicPrepositions = [
    { key: "prepositions", title: "Prepositions (מילות יחס)", explanation: "מילות יחס (in, on, at, to, for) מחברות בין מילים ומציינות מקום, זמן או כיוון. שימו לב: 'in' לערים ולתקופות, 'on' למשטחים ולימים, 'at' לשעה מדויקת ולמקום נקודתי." },
  ];
  const byLevel = [
    // A1
    [
      { key: "presentSimple3rd", title: "Present Simple (הווה פשוט)", explanation: "בהווה פשוט, עם גוף שלישי יחיד (he/she/it) מוסיפים לפועל סיומת -s או -es: she works, he goes, it watches. עם I/you/we/they הפועל נשאר בצורת הבסיס." },
      { key: "articles", title: "Articles a / an (תווית a / an)", explanation: "לפני שם עצם ביחיד משתמשים ב-'a' לפני צליל עיצור (a book) וב-'an' לפני צליל תנועה (an apple, an hour). הקובע הוא הצליל, לא האות." },
      { key: "pastSimple", title: "Past Simple (עבר פשוט)", explanation: "עבר פשוט מתאר פעולה שהסתיימה. פעלים רגילים מקבלים -ed (worked), אך פעלים רבים ונפוצים הם חריגים: go→went, eat→ate." },
      { key: "plurals", title: "Plural Nouns (שמות עצם ברבים)", explanation: "רוב שמות העצם מקבלים -s ברבים (book→books), אך יש חריגים שצריך לזכור בעל-פה: child→children, man→men, foot→feet." },
      { key: "presentContinuous", title: "Present Continuous (הווה ממושך)", explanation: "הווה ממושך (am/is/are + V-ing) מתאר פעולה שקורית עכשיו: She is running. שימו לב לכתיב: run→running (הכפלת אות), make→making (השמטת e)." },
    ],
    // A2
    [
      { key: "pastSimple", title: "Past Simple (עבר פשוט)", explanation: "עבר פשוט מתאר פעולה שהסתיימה בעבר. שימו לב לפעלים החריגים הנפוצים: buy→bought, think→thought, find→found." },
      { key: "comparatives", title: "Comparatives (דרגת ההשוואה)", explanation: "להשוואה בין שניים: שם תואר קצר מקבל -er (bigger), שם תואר ארוך מקבל 'more' לפניו (more expensive). יש חריגים: good→better, bad→worse." },
      { key: "quantifier", title: "Much / Many (כמתים)", explanation: "עם שמות עצם שאינם נספרים משתמשים ב-'much' (much water), ועם שמות עצם נספרים ברבים ב-'many' (many books)." },
      { key: "presentSimple3rd", title: "Present Simple Review (חזרה על הווה פשוט)", explanation: "תזכורת: עם he/she/it הפועל מקבל -s/-es. שאלות ושלילה נבנות עם do/does." },
      { key: "prepositions", title: "Prepositions of Time & Place (מילות יחס)", explanation: "'in' לערים, חודשים ושנים; 'on' לימים ולמשטחים; 'at' לשעה מדויקת ולמקום נקודתי." },
    ],
    // B1
    [
      { key: "pastParticiple", title: "Present Perfect (הווה מושלם)", explanation: "הווה מושלם (have/has + V3) מתאר פעולה מהעבר עם קשר להווה. אצל חלק מהפעלים החריגים ה-past participle שונה מהעבר הפשוט (see→saw→seen), ואצל אחרים הם זהים (make→made→made)." },
      { key: "comparatives", title: "Comparatives & Superlatives (השוואה והפלגה)", explanation: "השוואה בין שניים: -er / more. הפלגה (הטוב ביותר מכולם): -est / most, עם 'the': the biggest, the most important." },
      { key: "modals", title: "Modal Verbs (פעלים מודאליים)", explanation: "פעלי עזר מודאליים משנים את משמעות הפועל: can (יכולת), should (המלצה), must (הכרח), might (אפשרות), mustn't (איסור)." },
      { key: "prepositions", title: "Dependent Prepositions (מילות יחס קבועות)", explanation: "פעלים ושמות תואר רבים מתחברים למילת יחס קבועה: good at, wait for, depend on, interested in. כדאי ללמוד את הצירוף כולו כיחידה אחת." },
    ],
    // B2
    [
      { key: "pastParticiple", title: "Perfect Tenses (זמני Perfect)", explanation: "זמני ה-Perfect מחברים בין נקודות זמן. שליטה ב-past participle של פעלים חריגים היא הבסיס לבנייתם הנכונה." },
      { key: "prepositions", title: "Dependent Prepositions (מילות יחס קבועות)", explanation: "פעלים ושמות תואר רבים מתחברים למילת יחס קבועה: good at, wait for, depend on. כדאי ללמוד את הצירוף כולו כיחידה אחת." },
      { key: "modals", title: "Modals of Deduction & Advice (מודאליים)", explanation: "מודאליים מביעים גם הסקה והמלצה: must (בטוח), might (ייתכן), should (כדאי), mustn't (אסור). שימו לב להבדל ביניהם." },
      { key: "vocabMeaning", title: "Academic Vocabulary (אוצר מילים אקדמי)", explanation: "ברמה זו נכנסות מילים מופשטות ונפוצות בכתיבה רשמית: significant, establish, demonstrate, framework. למדו אותן בהקשר." },
      { key: "modalsDeduction", title: "Modals of Deduction in the Past (מודאלים של הסקה בעבר)", explanation: "כדי להסיק או לבקר אירוע בעבר: must have + V3 (בטוח שקרה), can't have + V3 (בטוח שלא קרה), might/may have + V3 (ייתכן), should have + V3 (היה צריך)." },
    ],
    // C1
    [
      { key: "vocabMeaning", title: "Advanced Lexis (אוצר מילים מתקדם)", explanation: "ברמה זו הדגש הוא על דיוק ועל גוון (nuance). מילים כמו 'mitigate' או 'inherent' מאפשרות להביע רעיונות מורכבים בקצרה ובדייקנות." },
      { key: "prepositions", title: "Prepositions in Fixed Phrases (מילות יחס בצירופים קבועים)", explanation: "ברמה הזו מילת היחס היא חלק מהצירוף, ולרוב אי אפשר לנחש אותה מהעברית: consistent with, exempt from, prone to, contingent on. לומדים כל צירוף כיחידה אחת." },
      { key: "vocabMeaning", partsOfSpeech: ["adverb", "conjunction", "preposition"], title: "Connectors & Register (מילות קישור ומשלב)", explanation: "מילים כמו nevertheless, albeit, notwithstanding מעלות את המשלב של הטקסט. שליטה בהן מבדילה כתיבה שוטפת מכתיבה מתקדמת." },
      { key: "inversion", title: "Inversion (היפוך תחבירי)", explanation: "בכתיבה רשמית פותחים משפט בביטוי שלילי או מגביל כדי להדגיש: Not only..., Rarely..., Under no circumstances.... אחריו בא פועל עזר לפני הנושא: Not only did she win." },
      { key: "participleClauses", title: "Participle Clauses (פסוקיות בינוני)", explanation: "פסוקית בינונית מקצרת משפט סיבה או זמן: Having finished... (פעולה שקדמה), Faced with... (סביל), Walking home... (בו-זמנית). הנושא שלה זהה לנושא המשפט הראשי." },
      { key: "reportingVerbs", title: "Advanced Reporting Verbs (פעלי דיווח מתקדמים)", explanation: "בכתיבה ובדיון מחליפים את say ו-think בפעלים מדויקים: acknowledge, allege, attribute X to Y, emphasize, urge sb to. לכל פועל מבנה קבוע משלו." },
      { key: "subjunctive", title: "The Subjunctive (מבנה ה-Subjunctive)", explanation: "להמלצה דחופה: It is essential/vital/imperative that + נושא + פועל בסיס, גם בגוף שלישי: It is essential that the government provide..." },
      { key: "causative", title: "The Causative (have / get something done)", explanation: "have/get + מושא + V3 מתאר פעולה שמישהו אחר עושה עבורנו (We had the roof repaired) או דבר רע שקרה לנו (He had his phone stolen)." },
      { key: "modalsDeduction", title: "Modals of Deduction in the Past (מודאלים של הסקה בעבר)", explanation: "must have + V3 (בטוח שקרה), can't have + V3 (בטוח שלא קרה), might/may have + V3 (ייתכן), should have + V3 (ביקורת: היה צריך)." },
      { key: "collocations", title: "Collocations & Idioms (צירופים וניבים)", explanation: "צירופים קבועים משדרגים את אוצר המילים בחיבור ובדיון: pose a threat to, bridge the gap, play a pivotal role, a double-edged sword, take for granted." },
    ],
    // C2
    [
      { key: "vocabMeaning", title: "Precision & Nuance (דיוק וגוון)", explanation: "ברמת C2 ההבדל הוא בין מילה נכונה למילה מדויקת. שליטה במילים כמו 'ubiquitous' או 'tenuous' מעידה על שליטה כמעט-ילידית." },
      { key: "prepositions", title: "Prepositions in Fixed Phrases (מילות יחס בצירופים קבועים)", explanation: "צירופים קבועים במשלב גבוה, שבהם מילת היחס נקבעת לפי הצירוף: tantamount to, devoid of, steeped in, at odds with. לומדים כל צירוף כיחידה אחת." },
      { key: "vocabMeaning", title: "Idiomatic & Formal Lexis (אוצר מילים גבוה)", explanation: "ברמה הגבוהה ביותר משלבים מילים נדירות ומדויקות כמו 'quintessential' או 'cogent' באופן טבעי וללא מאמץ ניכר." },
    ],
  ];
  // From B1 up each level has its own topic of fixed preposition combinations.
  return [...byLevel[levelIdx], ...base, ...(levelIdx < 2 ? basicPrepositions : [])];
}

const CURRICULUM_ORDERS = { A1: A1_ORDER, A2: A2_ORDER, B1: B1_ORDER, B2: B2_ORDER, C1: C1_ORDER, C2: C2_ORDER };

// --- Build everything for one level ------------------------------------------
function buildLevel(level, levelIdx, bankQuestions) {
  const bankWords = [...WORD_BANKS[level], ...merge(WORD_ROUNDS, level)];
  const order = CURRICULUM_ORDERS[level];
  const allWords = order ? applyCurriculumOrder(bankWords, order, level) : bankWords;
  const ctx = {
    verbs: VERBS.filter((v) => v.lvl <= levelIdx),
    adjs: ADJECTIVES.filter((a) => a.lvl <= levelIdx),
    nouns: ARTICLE_NOUNS.filter((n) => (n.lvl ?? 0) <= levelIdx),
    preps: PREP_ITEMS.filter((p) => (p.lvl ?? 0) <= levelIdx && (levelIdx < 2 || (p.lvl ?? 0) >= 2)),
    plurals: IRREGULAR_PLURALS,
    countNouns: COUNT_NOUNS,
    modals: MODAL_ITEMS,
    words: allWords,
    superlatives: levelIdx >= 2,
  };
  const topics = curriculum(levelIdx);

  // Vocabulary: 365 sets of 5, walking the word bank five at a time. The
  // stride matches the set size on purpose — with a smaller stride consecutive
  // days overlapped, so a "five new words a day" promise really delivered
  // three, and a five-day cycle covered fewer than the 20 words the
  // Memorization day reviews (see src/utils/cycle.ts).
  const bank = allWords.map((w) => enrichWord(w, level));
  const vocabulary = [];
  for (let d = 0; d < DAYS; d++) {
    vocabulary.push({ words: wordIndicesForDay(d, bank.length, 5).map((i) => bank[i]) });
  }

  // Lessons: the written syllabi take the first course days; later days have
  // the bank's practice lessons, drafted by rotating the curriculum's topics.
  const lessons = [...writtenSyllabus(level)];
  for (let d = lessons.length; d < DAYS; d++) {
    lessons.push(bankQuestions.practiceLesson(d, () => {
      const topic = topics[d % topics.length];
      const rng = rngFrom(`${level}:lesson:${d}`);
      const questions = genDistinct(() => GEN[topic.key](rng, ctx, topic), 3);
      return { title: topic.title, explanation: topic.explanation, questions };
    }));
  }

  // Quizzes: 365 progressive sets using today's vocabulary words, plus one
  // rotating 2026 skill question (second meaning, word family, confusing pair)
  // at the levels that have them.
  const quizzes = [];
  for (let d = 0; d < DAYS; d++) {
    const rng = rngFrom(`${level}:quiz:${d}`);
    const quiz = buildProgressiveQuiz(d, vocabulary, bank, level, bankQuestions);
    quizzes.push(SKILL_QUIZ_2026[level].length ? { questions: [...quiz.questions, dailyExtraQuestion(d, vocabulary, bank, level, rng, quiz.questions, bankQuestions)] } : quiz);
  }

  // Reading & Listening: 365 progressive sets using only cumulative vocabulary.
  const readings = [];
  const listenings = [];
  for (let d = 0; d < DAYS; d++) {
    const rng = rngFrom(`${level}:read:${d}`);
    readings.push(buildProgressiveReading(d, vocabulary, bank, level, rng));
    listenings.push(buildProgressiveListening(d, vocabulary, bank, level, rng));
  }

  // Speaking: 365 progressive sets tied to today's vocabulary.
  const speakings = [];
  for (let d = 0; d < DAYS; d++) {
    speakings.push(buildProgressiveSpeaking(d, vocabulary, level));
  }

  return { vocabulary, lessons, quizzes, readings, listenings, speakings };
}

// --- End-of-level test ----------------------------------------------------------
// For the levels with a written syllabus: 12 grammar questions taken evenly from
// the whole course (one per stretch of lessons) and 8 word questions (meaning and
// reverse, alternating) on words from across the level. Passing it moves the
// learner up a level (src/data/levelTest.ts has the pass mark).
const LEVEL_TEST_GRAMMAR = 12;
const LEVEL_TEST_WORDS = 8;
const WRITTEN_SYLLABUS = { A1: A1_GRAMMAR, A2: A2_GRAMMAR, B1: B1_GRAMMAR, B2: B2_GRAMMAR, C1: C1_GRAMMAR, C2: C2_GRAMMAR };

// Most syllabi are written with the answer first, so the options are reordered here.
function writtenSyllabus(level) {
  return WRITTEN_SYLLABUS[level].map((l, d) => ({
    ...l,
    questions: l.questions.map((q, n) => shuffleOptions(q, rngFrom(`${level}:grammar:${d}:${n}`))),
  }));
}

function buildLevelTest(level, vocabulary, bankQuestions) {
  // C2 is the top level, so there is nothing for a test to move the learner up to.
  if (level === "C2") return null;
  const written = writtenSyllabus(level);
  const rng = rngFrom(`${level}:level-test`);
  const used = new Set();
  const step = written.length / LEVEL_TEST_GRAMMAR;
  const grammar = Array.from({ length: LEVEL_TEST_GRAMMAR }, (_, k) => {
    for (let n = Math.floor(k * step); n < Math.floor((k + 1) * step); n++) {
      const q = written[n].questions.find((x) => !used.has(x.question));
      if (q) {
        used.add(q.question);
        return q;
      }
    }
    throw new Error(`${level} level test: no free grammar question in stretch ${k}`);
  });
  const bank = [...new Map(vocabulary.flatMap((v) => v.words).map((w) => [w.word, w])).values()];
  const words = [];
  for (const w of shuffle(rng, bank)) {
    if (words.length === LEVEL_TEST_WORDS) break;
    const q = wordQuestion(bankQuestions, w, words.length % 2 === 0 ? "meaning" : "reverse", bank, level);
    if (used.has(q.question)) continue;
    used.add(q.question);
    words.push(q);
  }
  return { questions: [...grammar, ...words] };
}

// --- Validation: schema + answer sanity --------------------------------------
function validateQuestion(q, where) {
  if (typeof q.question !== "string" || !q.question) throw new Error(`${where}: empty question`);
  if (!Array.isArray(q.options) || q.options.length !== 4) throw new Error(`${where}: need 4 options`);
  if (new Set(q.options).size !== 4) throw new Error(`${where}: duplicate options: ${q.options.join(" | ")}`);
  if (q.correctIndex < 0 || q.correctIndex > 3) throw new Error(`${where}: correctIndex out of range`);
  if (typeof q.explanation !== "string" || !q.explanation) throw new Error(`${where}: empty explanation`);
  if (typeof q.questionHe !== "string" || !q.questionHe) throw new Error(`${where}: missing questionHe`);
}

// A lesson/quiz must have the expected number of questions, all distinct — no
// learner should see the same question twice in one set.
function validateQuestionSet(questions, expected, where) {
  if (questions.length !== expected) {
    throw new Error(`${where}: expected ${expected} questions, got ${questions.length}`);
  }
  const texts = questions.map((q) => q.question);
  if (new Set(texts).size !== texts.length) {
    throw new Error(`${where}: duplicate question within the set`);
  }
}

function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const summary = [];
  // Flat per-level word list (tokens only). The app unions every level at or
  // below the learner's into their allowed vocabulary, so content is judged
  // against everything the curriculum teaches up to that point rather than
  // against the current level's bank alone.
  const vocabIndex = {};
  const courseLength = {};
  const levelTests = {};
  // What the cards up to the current level say; an option may come from a lower one.
  const taught = { translations: new Set(), explanations: new Set() };
  for (let i = 0; i < LEVELS.length; i++) {
    const level = LEVELS[i];

    // Sanity-check the merged source word bank: no duplicate words, no missing
    // fields (base + extra together).
    const mergedBank = [...WORD_BANKS[level], ...merge(WORD_ROUNDS, level)];
    const bankWords = mergedBank.map((w) => w.word);
    const dup = bankWords.find((w, n) => bankWords.findIndex((x) => x.toLowerCase() === w.toLowerCase()) !== n);
    if (dup) throw new Error(`${level} word bank has duplicate word: "${dup}"`);
    for (const w of mergedBank) {
      if (!w.word || !w.translation || !w.definition || !w.example) {
        throw new Error(`${level} word bank: incomplete entry ${JSON.stringify(w)}`);
      }
      if (!enrichWord(w, level).exampleHe) {
        throw new Error(`${level} word bank: missing exampleHe for "${w.word}"`);
      }
      validateCurriculumFields(enrichWord(w, level), `${level} word "${w.word}"`);
    }

    vocabIndex[level] = [
      ...new Set(
        mergedBank.flatMap((w) => w.word.toLowerCase().split(/\s+/).filter(Boolean)),
      ),
    ].sort();

    courseLength[level] = Math.ceil(mergedBank.length / 5);

    const questionsPath = join(QUESTIONS_DIR, `${level.toLowerCase()}.json`);
    for (const w of mergedBank) {
      taught.translations.add(w.translation);
      taught.explanations.add(formatExplanation(enrichWord(w, level)));
    }
    const bankQuestions = openQuestionBank(JSON.parse(readFileSync(questionsPath, "utf8")), {
      draft: DRAFT,
      stillFits: (question) => stillFits(question, taught),
    });
    const { vocabulary, lessons, quizzes, readings, listenings, speakings } = buildLevel(level, i, bankQuestions);
    const levelTest = buildLevelTest(level, vocabulary, bankQuestions);
    if (DRAFT) writeFileSync(questionsPath, serializeQuestionBank(bankQuestions.contents()));
    if (levelTest) {
      validateQuestionSet(levelTest.questions, LEVEL_TEST_GRAMMAR + LEVEL_TEST_WORDS, `${level} level test`);
      levelTest.questions.forEach((q, n) => validateQuestion(q, `${level} level test q${n}`));
      levelTests[level] = levelTest;
    }

    // Validate every generated question, and that each set has the right number
    // of distinct questions.
    lessons.forEach((l, d) => {
      validateQuestionSet(l.questions, 3, `${level} lesson ${d}`);
      l.questions.forEach((q, n) => validateQuestion(q, `${level} lesson ${d} q${n}`));
    });
    quizzes.forEach((z, d) => {
      validateQuestionSet(z.questions, SKILL_QUIZ_2026[level].length ? 6 : 5, `${level} quiz ${d}`);
      z.questions.forEach((q, n) => validateQuestion(q, `${level} quiz ${d} q${n}`));
    });
    readings.forEach((r, d) => {
      if (!r.textHe) throw new Error(`${level} reading ${d}: missing textHe`);
      r.questions.forEach((q, n) => validateQuestion(q, `${level} reading ${d} q${n}`));
    });
    listenings.forEach((r, d) => {
      if (!r.transcriptHe) throw new Error(`${level} listening ${d}: missing transcriptHe`);
      r.questions.forEach((q, n) => validateQuestion(q, `${level} listening ${d} q${n}`));
    });
    vocabulary.forEach((v, d) => {
      if (v.words.length !== 5) throw new Error(`${level} vocab ${d}: need 5 words`);
      if (new Set(v.words.map((w) => w.word)).size !== 5) {
        throw new Error(`${level} vocab ${d}: repeated word in the day's five`);
      }
    });
    // A five-day cycle must expose 20 distinct words — that is what the
    // Memorization day reviews.
    for (let d = 0; d + 4 <= vocabulary.length; d += 5) {
      const cycle = vocabulary.slice(d, d + 4).flatMap((v) => v.words.map((w) => w.word));
      if (new Set(cycle).size !== 20) {
        throw new Error(`${level} cycle at day ${d}: expected 20 distinct words`);
      }
    }
    speakings.forEach((s, d) => { if (s.prompts.length !== 4) throw new Error(`${level} speaking ${d}: need 4 prompts`); });

    // Curated (hand-written) pools, validated to the same standard.
    let readingPool = curatedReadings(level);
    let listeningPool = curatedListenings(level);
    if (CURRICULUM_ORDERS[level]) {
      // Day d reads pool[d]; order the passages so each course week follows its word theme.
      const ordered = applyCurriculumOrder(mergedBank, CURRICULUM_ORDERS[level], level).map((w) => w.word);
      const weekWords = Array.from({ length: Math.floor(ordered.length / 25) }, (_, w) => ordered.slice(w * 25, w * 25 + 25));
      readingPool = alignToWeeks(readingPool, (r) => `${r.title} ${r.text}`, weekWords, 5);
      listeningPool = alignToWeeks(listeningPool, (l) => l.transcript, weekWords, 5);
    }
    // A1, A2 and B1 have one written round per course day (index = course day), so it
    // replaces the sentence-chunked pool.
    const speakingPool = { A1: A1_SPEAKING, A2: A2_SPEAKING, B1: B1_SPEAKING, B2: B2_SPEAKING, C1: C1_SPEAKING, C2: C2_SPEAKING }[level] ?? curatedSpeaking(level);
    readingPool.forEach((r, d) => {
      if (!r.text || !r.textHe) throw new Error(`${level} curated reading ${d}: missing text`);
      if (!Array.isArray(r.glossary) || r.glossary.length === 0) {
        throw new Error(`${level} curated reading ${d}: empty glossary`);
      }
      r.questions.forEach((q, n) => validateQuestion(q, `${level} curated reading ${d} q${n}`));
    });
    listeningPool.forEach((l, d) => {
      if (!l.transcript || !l.transcriptHe) {
        throw new Error(`${level} curated listening ${d}: missing transcript`);
      }
      l.questions.forEach((q, n) => validateQuestion(q, `${level} curated listening ${d} q${n}`));
    });
    speakingPool.forEach((s, d) => {
      if (s.prompts.length !== 4) throw new Error(`${level} curated speaking ${d}: need 4 prompts`);
    });

    const lc = level.toLowerCase();
    // Progressive (day-generated) content scales with DAYS, so it's still
    // split into quarters (see Section C / #29) — a learner downloads one
    // quarter, not a full year. Curated pools are small hand-written banks
    // (tens of items, not hundreds) and stay as one file each; quartering
    // them would just mean more round trips for no payload benefit.
    const vocabQuarters = splitIntoQuarters(vocabulary);
    const lessonQuarters = splitIntoQuarters(lessons);
    const quizQuarters = splitIntoQuarters(quizzes);
    const readingQuarters = splitIntoQuarters(readings);
    const listeningQuarters = splitIntoQuarters(listenings);
    const speakingQuarters = splitIntoQuarters(speakings);

    for (let q = 0; q < QUARTER_SIZES.length; q++) {
      const n = q + 1;
      writeFileSync(
        join(OUT_DIR, `${lc}.q${n}.json`),
        JSON.stringify(
          { vocabulary: vocabQuarters[q], lessons: lessonQuarters[q], quizzes: quizQuarters[q] },
          null,
          0,
        ),
      );
      writeFileSync(join(OUT_DIR, `${lc}.reading.q${n}.json`), JSON.stringify(readingQuarters[q], null, 0));
      writeFileSync(join(OUT_DIR, `${lc}.listening.q${n}.json`), JSON.stringify(listeningQuarters[q], null, 0));
      writeFileSync(join(OUT_DIR, `${lc}.speaking.q${n}.json`), JSON.stringify(speakingQuarters[q], null, 0));
    }
    writeFileSync(join(OUT_DIR, `${lc}.reading.curated.json`), JSON.stringify(readingPool, null, 0));
    writeFileSync(join(OUT_DIR, `${lc}.listening.curated.json`), JSON.stringify(listeningPool, null, 0));
    writeFileSync(join(OUT_DIR, `${lc}.speaking.curated.json`), JSON.stringify(speakingPool, null, 0));

    const distinctLessons = new Set(lessons.map((l) => JSON.stringify(l))).size;
    summary.push({
      level,
      distinctWords: mergedBank.length,
      lessons: lessons.length,
      distinctLessons,
      vocabSets: vocabulary.length,
      quizzes: quizzes.length,
      readingPool: readings.length,
      listeningPool: listenings.length,
      speakingPool: speakings.length,
      speakingSentences: SPEAKING_SENTENCES[level].length + merge(SPEAKING_ROUNDS, level).length,
      curatedReadings: readingPool.length,
      curatedListenings: listeningPool.length,
      curatedSpeakingSets: speakingPool.length,
    });
  }
  writeFileSync(join(OUT_DIR, "vocab-index.json"), JSON.stringify(vocabIndex, null, 0));
  // Lessons in a level's course (five words each); the app offers a restart after the last.
  writeFileSync(join(OUT_DIR, "course-length.json"), JSON.stringify(courseLength, null, 0));
  // End-of-level tests, for the levels whose course has a written syllabus.
  writeFileSync(join(OUT_DIR, "level-test.json"), JSON.stringify(levelTests, null, 0));

  console.table(summary);
  const total = summary.reduce(
    (s, r) => s + r.lessons + r.vocabSets + r.quizzes + DAYS * 3,
    0,
  );
  console.log(`\nGenerated ${DAYS} days/level across ${LEVELS.length} levels. ~${total} content instances written to ${OUT_DIR}`);
}

main();
