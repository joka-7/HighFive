// Pure checks behind `npm run content:check` (scripts/check-content.mjs).
//
// Nothing here reads files: the CLI loads the generated content, the source
// passages and the CEFR reference lists, and hands them in. That keeps every
// rule testable with small fixtures (content-rules.test.mjs).

import { applyInflection, fitsArticle } from "./content-text.mjs";

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

const levelIndex = (level) => LEVELS.indexOf(level);

/**
 * Parse a CEFR word list CSV (headword,pos,CEFR,...) into headword → level.
 * A headword listed under several parts of speech keeps its lowest level, the
 * sense a learner meets first. "a.m./A.M./am" style headwords count as each
 * spelling. Only the first three columns are read; none of them is ever quoted
 * in the CEFR-J or Octanove files.
 * @param {string} csv
 * @returns {Map<string, string>}
 */
export function parseCefrCsv(csv) {
  const index = new Map();
  for (const line of csv.split(/\r?\n/).slice(1)) {
    const [headword = "", , level = ""] = line.split(",");
    if (!LEVELS.includes(level)) continue;
    for (const spelling of headword.split("/")) {
      const key = spelling.trim().toLowerCase();
      if (!key) continue;
      const known = index.get(key);
      if (!known || levelIndex(level) < levelIndex(known)) index.set(key, level);
    }
  }
  return index;
}

/** Merge reference lists; an earlier (lower) level wins. */
export function mergeCefrIndexes(...indexes) {
  const merged = new Map();
  for (const index of indexes) {
    for (const [word, level] of index) {
      const known = merged.get(word);
      if (!known || levelIndex(level) < levelIndex(known)) merged.set(word, level);
    }
  }
  return merged;
}

// Prefixes that form compound verbs from an irregular base (under+go → underwent).
const COMPOUND_PREFIXES = ["be", "under", "fore", "over", "with", "out", "mis", "up", "re", "for"];

/**
 * Irregular forms from the generator's own tables, both ways: base → forms
 * and form → base.
 * @param {{base: string, third: string, past: string, pp: string, ing: string}[]} verbs
 * @param {{sg: string, pl: string}[]} plurals
 */
export function buildIrregulars(verbs, plurals, pasts = {}) {
  const forms = new Map();
  const bases = new Map();
  const add = (base, list) => {
    forms.set(base, new Set([...(forms.get(base) ?? []), ...list]));
    for (const form of list) if (!bases.has(form)) bases.set(form, base);
  };
  for (const v of verbs) add(v.base, [v.third, v.past, v.pp, v.ing]);
  for (const p of plurals) add(p.sg, [p.pl]);
  for (const [base, past] of Object.entries(pasts)) add(base, [past]);
  return { forms, bases };
}

/** Regular inflections of a word: plurals, -ed, -ing, and their spelling rules. */
function regularForms(word) {
  const forms = [word, `${word}s`, `${word}es`, `${word}ed`, `${word}d`, `${word}ing`];
  if (/[^aeiou]y$/.test(word)) forms.push(`${word.slice(0, -1)}ies`, `${word.slice(0, -1)}ied`);
  if (word.endsWith("e")) forms.push(`${word.slice(0, -1)}ing`);
  if (word.endsWith("fe")) forms.push(`${word.slice(0, -2)}ves`);
  else if (word.endsWith("f")) forms.push(`${word.slice(0, -1)}ves`);
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(word)) {
    const last = word.slice(-1);
    forms.push(`${word}${last}ed`, `${word}${last}ing`);
  }
  return forms;
}

/** Irregular forms of a word, including compounds built on an irregular base. */
function irregularForms(word, irregulars) {
  const direct = [...(irregulars.forms.get(word) ?? [])];
  const compound = COMPOUND_PREFIXES.filter((p) => word.startsWith(p) && word.length > p.length).flatMap(
    (p) => [...(irregulars.forms.get(word.slice(p.length)) ?? [])].map((form) => p + form),
  );
  return [...direct, ...compound];
}

// Negative contractions whose stem isn't the verb once "n't" is cut off.
const NEGATIVE_STEMS = { wo: "will", ca: "can", sha: "shall" };

/**
 * Lowercased word tokens of a text; a contraction keeps only its word ("I've" → "i").
 * A negative contraction keeps its verb ("haven't" → "have", "won't" → "will"):
 * cutting at the apostrophe made "haven't" the noun "haven".
 */
export function tokenize(text) {
  return (text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) ?? []).map((t) => {
    if (t.endsWith("n't")) {
      const stem = t.slice(0, -3);
      return NEGATIVE_STEMS[stem] ?? stem;
    }
    return t.split("'")[0] ?? t;
  });
}

/** Whether two words of equal length differ in exactly one letter, a vowel in both ("ring" / "rang"). */
function differsByOneVowel(a, b) {
  if (a.length !== b.length) return false;
  const at = [...a].flatMap((ch, i) => (ch === b[i] ? [] : [i]));
  const [i] = at;
  return at.length === 1 && i !== undefined && /[aeiou]/.test(a[i] ?? "") && /[aeiou]/.test(b[i] ?? "");
}

/**
 * Whether an example sentence uses its headword, in any inflection. Irregular
 * forms the tables don't list ("ring" → "rang") are accepted when a token of a
 * word of four letters or more differs by one vowel ("book" / "boot" do not
 * match). A phrase or hyphenated headword must appear as one run, with only its first word inflected
 * ("waiting for", "broke down").
 */
export function exampleHasWord(word, example, irregulars) {
  const target = word.toLowerCase();
  const tokens = tokenize(example);
  const [first = "", ...rest] = tokenize(target);
  const firstForms = new Set([...regularForms(first), ...irregularForms(first, irregulars)]);
  const usesFirst = (token) =>
    firstForms.has(token) || (first.length >= 4 && differsByOneVowel(token, first));
  return tokens.some((token, i) => usesFirst(token) && rest.every((part, j) => tokens[i + 1 + j] === part));
}

/** Possible dictionary forms of an inflected token, most likely first. */
export function lemmaCandidates(token, irregulars) {
  const candidates = [token];
  const base = irregulars.bases.get(token);
  if (base) candidates.push(base);
  const strip = (suffix, add = "") =>
    token.endsWith(suffix) && token.length > suffix.length + 1 ? [token.slice(0, -suffix.length) + add] : [];
  candidates.push(...strip("ves", "f"), ...strip("ves", "fe"), ...strip("ies", "y"), ...strip("ied", "y"), ...strip("es"), ...strip("s"));
  candidates.push(...strip("ed"), ...strip("d"), ...strip("ing"), ...strip("ing", "e"));
  if (/([bdgklmnprt])\1(ed|ing)$/.test(token)) candidates.push(token.replace(/([bdgklmnprt])\1(ed|ing)$/, "$1"));
  return candidates;
}

/** The CEFR level of a word or inflected token, or null when no list has it. */
export function cefrLevelOf(token, cefr, irregulars) {
  for (const candidate of lemmaCandidates(token.toLowerCase(), irregulars)) {
    const level = cefr.get(candidate);
    if (level) return level;
  }
  return null;
}

/**
 * Words the app's questions use to talk about the language and the task
 * ("What is the plural of…", "What does the speaker want?"). The lessons
 * explain them in Hebrew, so they never count as above level.
 */
export const QUESTION_TERMS = new Set([
  "noun", "verb", "adjective", "adverb", "phrase", "preposition", "pronoun", "plural", "singular",
  "simple", "continuous", "perfect", "past", "present", "future", "comparative", "superlative",
  "speaker", "listener",
]);

/** Lowercased words written with a capital letter mid-sentence: names ("my dog Max"), which no level list rates. */
export function namesIn(text) {
  return new Set((text.match(/(?<=[a-z,;:'"]\s+)[A-Z][a-z]+/g) ?? []).map((w) => w.toLowerCase()));
}

/** A copy of a CEFR index with app-specific level decisions applied on top. @param {Record<string, string>} overrides */
export function withOverrides(cefr, overrides) {
  const merged = new Map(cefr);
  for (const [word, level] of Object.entries(overrides)) merged.set(word, level);
  return merged;
}

/**
 * The distinct words of `text` that the lists put above `level` and the
 * learner has not been taught. `known` holds taught words as single lowercase
 * tokens (every part of a taught phrase counts); question terms and names always pass.
 * @param {Set<string>} known
 */
export function aboveLevelWords(text, level, cefr, irregulars, known) {
  const found = new Set();
  const names = namesIn(text);
  for (const token of tokenize(text)) {
    if (QUESTION_TERMS.has(token) || names.has(token)) continue;
    const ref = cefrLevelOf(token, cefr, irregulars);
    if (!ref || levelIndex(ref) <= levelIndex(level)) continue;
    if (!lemmaCandidates(token, irregulars).some((c) => known.has(c))) found.add(token);
  }
  return [...found];
}

const WORD_FIELDS = ["word", "partOfSpeech", "definition", "example", "translation"];

/** Word entries with an empty required field. */
export function incompleteWords(entries) {
  return entries
    .map((entry) => ({ word: String(entry.word ?? ""), missing: WORD_FIELDS.filter((f) => !String(entry[f] ?? "").trim()) }))
    .filter((e) => e.missing.length > 0);
}


const PLURAL_CUES = new Set(["two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "many", "these", "those", "several", "few"]);
const SINGULAR_CUES = new Set(["a", "an", "one", "this", "that", "another"]);

/** Whether a word reads as plural: a regular -s or a listed irregular plural. */
function looksPlural(word, irregulars) {
  const w = word.toLowerCase();
  return /s$/.test(w) && !/(ss|us|is)$/.test(w) ? true : [...irregulars.forms.values()].some((forms) => forms.has(w));
}

const CLOZE = /^Choose the right word: "([^"]*___[^"]*)"/;

/**
 * Cloze questions whose correct option doesn't fit the blank's number: a lemma
 * after "two" or "many", or a plural after "a" or "one" (checked only when the
 * blank ends the sentence, where no adjective can follow it).
 */
export function clozeMisfits(questions, irregulars) {
  return questions.flatMap((q) => {
    const match = CLOZE.exec(q.question);
    const answer = q.options?.[q.correctIndex];
    if (!match?.[1] || answer === undefined || /[\s'.]/.test(answer)) return [];
    const [head = "", tail = ""] = match[1].split("___");
    if (/^\s*[A-Za-z]/.test(tail)) return [];
    const before = tokenize(head).at(-1) ?? "";
    const plural = looksPlural(answer, irregulars);
    const misfit = (PLURAL_CUES.has(before) && !plural) || (SINGULAR_CUES.has(before) && plural);
    return misfit ? [`${match[1]} → ${answer}`] : [];
  });
}

/** Whether two Hebrew translations share a meaning; a note in brackets doesn't make it a different one. */
export function translationsShareMeaning(a, b) {
  const other = meaningsOf(b);
  return meaningsOf(a).some((m) => other.includes(m));
}

const meaningsCache = new Map();

/** The separate meanings in a translation, cached because quiz building compares every pair of words. */
function meaningsOf(translation) {
  const text = String(translation);
  if (!meaningsCache.has(text)) {
    meaningsCache.set(text, text.replace(/\(.*?\)/g, "").split(/[,;/]/).map((x) => x.trim()).filter(Boolean));
  }
  return meaningsCache.get(text);
}

/** Questions where two Hebrew-labelled options share a meaning, so the answer isn't the only fit. */
export function overlappingDistractors(questions) {
  return questions.flatMap((q) => {
    const labels = q.optionsHe ?? q.options;
    if (!labels?.some((label) => /[\u0590-\u05FF]/.test(label))) return [];
    const clash = labels.find((label, i) => labels.some((other, j) => j > i && translationsShareMeaning(label, other)));
    return clash === undefined ? [] : [`${q.question}: "${clash}" appears twice in ${labels.join(" | ")}`];
  });
}

const PROPER_TERMS = [
  ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  ["January", "February", "March", "April", "June", "July", "August", "September", "October", "November", "December"],
  ["OK", "CD", "DVD", "TV"],
].flat();

/** Days, months and acronyms written in the wrong case ("friday", "Ok", "cd player"). */
export function capitalizationIssues(text) {
  const tokens = String(text).match(/[A-Za-z]+/g) ?? [];
  return PROPER_TERMS.filter((term) => tokens.some((t) => t.toLowerCase() === term.toLowerCase() && t !== term));
}

const startsWithCapital = (text) => /^[A-Z]/.test(text);

/** Questions whose answer is the only option with a capital letter, which gives it away. */
export function capitalGiveaways(questions) {
  return questions
    .filter((q) => q.question.includes("___") && startsWithCapital(q.options[q.correctIndex]))
    .filter((q) => q.options.filter(startsWithCapital).length === 1)
    .map((q) => `${q.question} → ${q.options[q.correctIndex]}`);
}

/** Questions where only the answer fits the "a" or "an" before the blank, which gives it away. */
export function articleGiveaways(questions) {
  return questions
    .filter((q) => q.question.includes("___") && q.options.filter((option) => fitsArticle(q.question, option)).length === 1)
    .map((q) => `${q.question} → ${q.options[q.correctIndex]}`);
}

/**
 * Questions where a wrong option is a synonym of the answer. `synonyms` lists
 * groups of words; the options' words are read off whichever side is English.
 */
export function synonymDistractors(questions, synonyms) {
  return questions.flatMap((q) => {
    const words = (/[\u0590-\u05FF]/.test(q.options.join("")) ? (q.optionsHe ?? []) : q.options).map((word) => word.toLowerCase());
    const answer = words[q.correctIndex];
    const clash = words.find((word, i) => i !== q.correctIndex && areSynonyms(answer, word, synonyms));
    return clash === undefined ? [] : [`${q.question} → ${answer} / ${clash}`];
  });
}

/** Whether `a` and `b` (in any regular form) are in one group of `synonyms`. */
export function areSynonyms(a, b, synonyms) {
  const groups = synonymGroups(synonyms);
  const ofB = groups.get(b.toLowerCase()) ?? [];
  // "press" and "pressed" are one word, not two that mean the same.
  return (groups.get(a.toLowerCase()) ?? []).some((x) => ofB.some((y) => x.group === y.group && x.word !== y.word));
}

const synonymGroupsCache = new WeakMap();

/** Every form of every listed word → the word and the groups it is in, built once because quiz building compares every pair of words. */
function synonymGroups(synonyms) {
  if (!synonymGroupsCache.has(synonyms)) {
    const groups = new Map();
    for (const group of synonyms) {
      for (const word of group) {
        const forms = new Set(["", "s", "ed", "ing"].map((kind) => applyInflection(kind, word)));
        for (const form of forms) groups.set(form, [...(groups.get(form) ?? []), { group, word }]);
      }
    }
    synonymGroupsCache.set(synonyms, groups);
  }
  return synonymGroupsCache.get(synonyms);
}

/** Fill-in questions about a word (they quote its sentence) with no blank, or with the answer printed in the sentence. */
export function shownAnswers(questions) {
  return questions
    .filter((q) => q.question.startsWith("Choose the right word: "))
    .filter((q) => {
      const sentence = q.question.slice("Choose the right word: ".length);
      const words = (text) => ` ${tokenize(text).join(" ")} `;
      return !sentence.includes("___") || words(sentence).includes(words(q.options[q.correctIndex]));
    })
    .map((q) => `${q.question} → ${q.options[q.correctIndex]}`);
}

const normalizeEntryText = (t) => String(t).trim().toLowerCase().replace(/[.!?]+$/, "");

/** Words whose example is not a sentence: under three words, or without a capital and end punctuation. */
export function fragmentExamples(entries) {
  return entries
    .filter((e) => {
      const example = String(e.example ?? "").trim();
      return tokenize(example).length < 3 || !/^["'“]?[A-Z0-9].*[.!?]["'”]?$/s.test(example);
    })
    .map((e) => `"${e.word}": example is a fragment: ${e.example}`);
}

// British spellings and words the app doesn't use; every text is American English.
const BRITISH_SPELLINGS = /\b(favourites?|neighbours?|neighbourhoods?|behaviours?|colours?|flavours?|harbours?|honours?|rumours?|tumours?|endeavours?|candour|fervour|humour|labour|centres?|grey|tyres?|mums?|programmes?|defence|judgements?|(?:practis|realis|apologis|recognis|organis|emphasis|analys|characteris|optimis|memoris|summaris|generalis|rationalis|anonymis)(?:e|ed|es|ing|ation|ations)|paralys(?:e|ed|es|ing)|travell(?:ed|er|ers|ing)|cancell(?:ed|ing)|signall(?:ed|ing)|skilful(?:ly)?|biscuits?|trousers|lorr(?:y|ies)|rubbish|mobile phones?|petrol|sweets|chemists?|by tube)\b/gi;

// Words Americans do use, but not the everyday one a beginner should meet first (movie, line, apartment).
const BRITISH_EVERYDAY_WORDS = /\b(films?|cinemas?|queues?|flats?(?! tires?\b))\b/gi;

const matches = (text, pattern) => [...new Set((String(text).match(pattern) ?? []).map((w) => w.toLowerCase()))];

/** British spellings and words in a text, lowercased and without repeats. */
export function britishSpellings(text) {
  return matches(text, BRITISH_SPELLINGS);
}

/** Everyday words that are mostly British in the sense a beginner would meet, lowercased and without repeats. */
export function britishEverydayWords(text) {
  return matches(text, BRITISH_EVERYDAY_WORDS);
}

const STOP_WORDS = new Set(["the", "and", "that", "this", "with", "have", "from", "they", "there", "their", "what", "were", "when", "will", "your", "about", "would", "could"]);

/** Jaccard overlap of the content words of two texts, 0..1. */
export function contentOverlap(a, b) {
  const words = (t) => new Set(tokenize(t).filter((w) => w.length > 3 && !STOP_WORDS.has(w)));
  const [x, y] = [words(a), words(b)];
  const shared = [...x].filter((w) => y.has(w)).length;
  const union = new Set([...x, ...y]).size;
  return union ? shared / union : 0;
}

/** Days whose reading and listening are nearly the same text (their content words overlap by `threshold` or more). */
export function overlappingDays(readings, listenings, threshold = 0.6) {
  return readings.flatMap((r, day) => {
    const l = listenings[day];
    return r && l && contentOverlap(r.text, l.transcript) >= threshold ? [day + 1] : [];
  });
}

/** The rules for the questions and word examples of every level. */
function qualityViolations(level, q) {
  return [
    ...q.britishSpelling.map((m) => `${level} British spelling: ${m}`),
    ...q.fragments.map((m) => `${level} ${m}`),
    ...q.clozeMisfits.map((m) => `${level} cloze answer does not fit the blank: ${m}`),
    ...q.overlappingDistractors.map((m) => `${level} distractor shares a meaning with the answer: ${m}`),
    ...q.capitalGiveaways.map((m) => `${level} only the answer is capitalized: ${m}`),
    ...q.articleGiveaways.map((m) => `${level} only the answer fits the article: ${m}`),
    ...q.shownAnswers.map((m) => `${level} the sentence shows the answer: ${m}`),
    ...q.synonymDistractors.map((m) => `${level} a wrong option means the same as the answer: ${m}`),
    ...q.capitalization.map((m) => `${level} wrong capitalization: ${m}`),
  ];
}

/** The further rules for A1 and A2 words and passages (see the checks above). */
function strictViolations(level, q) {
  return [
    ...q.britishWords.map((m) => `${level} British word: ${m}`),
    ...q.overlappingDays.map((d) => `${level} day ${d}: reading and listening are nearly the same text`),
  ];
}

/** Every rule the shipped content breaks; CI fails on any. */
export function violations(levels) {
  return levels.flatMap(({ level, incomplete, examplesMissingWord, aboveLevel, quality }) => [
    ...incomplete.map((e) => `${level} "${e.word}": missing ${e.missing.join(", ")}`),
    ...examplesMissingWord.map((e) => `${level} "${e.word}": example does not use the word: ${e.example}`),
    ...qualityViolations(level, quality),
    ...(STRICT_LEVELS.includes(level) ? aboveLevel : []).map(
      (i) => `${level} ${i.kind}: "${i.text}" uses words above ${level}: ${i.words.join(", ")}`,
    ),
    ...(STRICT_LEVELS.includes(level) ? strictViolations(level, quality) : []),
  ]);
}

/** Levels where every sentence must use only words at or below the level, or already taught. */
export const STRICT_LEVELS = ["A1", "A2"];
