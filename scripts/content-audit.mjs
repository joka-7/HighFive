// Pure checks behind `npm run content:audit` (scripts/audit-content.mjs).
//
// Nothing here reads files: the CLI loads the generated content, the source
// passages and the CEFR reference lists, and hands them in. That keeps every
// rule testable with small fixtures (content-audit.test.mjs).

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
 * Compare a level's taught words with the reference lists. "Near" means one
 * level away, which is within the lists' own uncertainty; two or more levels
 * either way is reported word by word.
 * @param {string[]} words
 * @param {string} level
 */
export function levelFit(words, level, cefr, irregulars) {
  const fit = { same: 0, near: 0, harder: [], easier: [], unlisted: [] };
  for (const word of words) {
    const ref = cefrLevelOf(word, cefr, irregulars);
    if (!ref) {
      fit.unlisted.push(word);
      continue;
    }
    const gap = levelIndex(ref) - levelIndex(level);
    if (gap === 0) fit.same += 1;
    else if (Math.abs(gap) === 1) fit.near += 1;
    else (gap > 0 ? fit.harder : fit.easier).push({ word, ref });
  }
  return fit;
}

/**
 * Difficulty signals for a set of passages at one level: average sentence
 * length, and the share of word tokens whose reference level is above it or
 * that no list has (names, rare words, forms the lemmatiser misses).
 * @param {string[]} texts
 */
export function passageStats(texts, level, cefr, irregulars) {
  let tokens = 0;
  let sentences = 0;
  let above = 0;
  let unlisted = 0;
  for (const text of texts) {
    sentences += text.split(/[.!?]+/).filter((s) => tokenize(s).length > 0).length;
    for (const token of tokenize(text)) {
      tokens += 1;
      const ref = cefrLevelOf(token, cefr, irregulars);
      if (!ref) unlisted += 1;
      else if (levelIndex(ref) > levelIndex(level)) above += 1;
    }
  }
  const pct = (n) => (tokens ? Math.round((1000 * n) / tokens) / 10 : 0);
  return {
    passages: texts.length,
    avgSentenceWords: sentences ? Math.round((10 * tokens) / sentences) / 10 : 0,
    abovePct: pct(above),
    unlistedPct: pct(unlisted),
  };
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

/** Words taught at more than one level. @param {Record<string, string[]>} wordsByLevel */
export function crossLevelDuplicates(wordsByLevel) {
  const levelsOf = new Map();
  for (const level of LEVELS) {
    for (const word of new Set((wordsByLevel[level] ?? []).map((w) => w.toLowerCase()))) {
      levelsOf.set(word, [...(levelsOf.get(word) ?? []), level]);
    }
  }
  return [...levelsOf]
    .filter(([, levels]) => levels.length > 1)
    .map(([word, levels]) => ({ word, levels }))
    .sort((a, b) => a.word.localeCompare(b.word));
}

const WORD_FIELDS = ["word", "partOfSpeech", "definition", "example", "translation"];

/** Word entries with an empty required field. */
export function incompleteWords(entries) {
  return entries
    .map((entry) => ({ word: String(entry.word ?? ""), missing: WORD_FIELDS.filter((f) => !String(entry[f] ?? "").trim()) }))
    .filter((e) => e.missing.length > 0);
}

/** How often a list's items repeat: total slots, unique items, slots per item. */
export function repetition(items) {
  const unique = new Set(items).size;
  return { total: items.length, unique, perItem: unique ? Math.round((10 * items.length) / unique) / 10 : 0 };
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
  const parts = (t) => new Set(String(t).replace(/\(.*?\)/g, "").split(/[,;/]/).map((x) => x.trim()).filter(Boolean));
  const other = parts(b);
  return [...parts(a)].some((p) => other.has(p));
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

const normalizeEntryText = (t) => String(t).trim().toLowerCase().replace(/[.!?]+$/, "");

/** Words whose example is too short to be a sentence (they are blanked in cloze questions). */
export function fragmentExamples(entries) {
  return entries
    .filter((e) => tokenize(String(e.example ?? "")).length < 3)
    .map((e) => `"${e.word}": example is a fragment: ${e.example}`);
}

/** Words whose definition only repeats the translation, so the explanation has nothing to add. */
export function tautologicalWords(entries) {
  return entries.filter((e) => normalizeEntryText(e.definition ?? "") === normalizeEntryText(e.translation ?? "")).map((e) => e.word);
}

// British spellings and vocabulary the app doesn't use; every text is American English.
const BRITISH_SPELLINGS = /\b(favourites?|neighbours?|neighbourhoods?|behaviours?|colours?|honours?|humour|labour|centres?|grey|tyres?|mums?|programmes?|defence|(?:practis|realis|apologis|recognis|organis|emphasis|analys)(?:e|ed|es|ing|ation|ations)|travell(?:ed|er|ers|ing)|cancell(?:ed|ing)|skilful(?:ly)?|films?|cinemas?|biscuits?|trousers|lorr(?:y|ies)|queues?|rubbish|mobile phones?|petrol|sweets|chemists?|by tube|flats?(?! tires?\b))\b/gi;

/** British spellings in a text, lowercased and without repeats. */
export function britishSpellings(text) {
  return [...new Set((String(text).match(BRITISH_SPELLINGS) ?? []).map((w) => w.toLowerCase()))];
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

/** The rules for A1 and A2 questions, words and passages (see the checks above). */
function qualityViolations(level, q) {
  return [
    ...q.clozeMisfits.map((m) => `${level} cloze answer does not fit the blank: ${m}`),
    ...q.overlappingDistractors.map((m) => `${level} distractor shares a meaning with the answer: ${m}`),
    ...q.britishSpelling.map((m) => `${level} British spelling: ${m}`),
    ...q.capitalization.map((m) => `${level} wrong capitalization: ${m}`),
    ...q.fragments.map((m) => `${level} ${m}`),
    ...q.overlappingDays.map((d) => `${level} day ${d}: reading and listening are nearly the same text`),
  ];
}

/** The rules CI enforces. Anything else in the report is information, not a gate. */
export function violations(audit) {
  return audit.levels.flatMap(({ level, incomplete, examplesMissingWord, aboveLevel, quality }) => [
    ...incomplete.map((e) => `${level} "${e.word}": missing ${e.missing.join(", ")}`),
    ...examplesMissingWord.map((e) => `${level} "${e.word}": example does not use the word: ${e.example}`),
    ...(STRICT_LEVELS.includes(level) ? aboveLevel.items : []).map(
      (i) => `${level} ${i.kind}: "${i.text}" uses words above ${level}: ${i.words.join(", ")}`,
    ),
    ...(STRICT_LEVELS.includes(level) && quality ? qualityViolations(level, quality) : []),
  ]);
}

/** Levels where every sentence must use only words at or below the level, or already taught. */
export const STRICT_LEVELS = ["A1", "A2"];

const table = (header, rows) =>
  [`| ${header.join(" | ")} |`, `|${header.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

const wordList = (items) => (items.length ? items.join(", ") : "none");

function summarySection(levels) {
  const rows = levels.map((l) => [
    l.level,
    l.words.unique,
    `${l.words.perItem}×`,
    l.grammarTopics,
    l.quizQuestions.unique,
    `${l.dailyReadings.unique} / ${l.dailyReadings.total}`,
    `${l.handWritten.readings.shown} / ${l.handWritten.readings.written}`,
    `${l.handWritten.listenings.shown} / ${l.handWritten.listenings.written}`,
    `${l.handWritten.speaking.shown} / ${l.handWritten.speaking.written}`,
  ]);
  return [
    "## Summary",
    "",
    "A year is 365 days: 1,825 word slots (five a day) and 1,825 quiz questions per level.",
    "",
    table(
      ["Level", "Unique words", "Each word shown", "Grammar topics", "Unique quiz questions", "Unique daily readings", "Readings shown / written", "Listenings shown / written", "Speaking sentences shown / written"],
      rows,
    ),
    "",
    "Hand-written items are only shown once they have a Hebrew translation (`textHe` / `transcriptHe`, `questionHe` on every question; speaking sentences in full rounds of four).",
  ].join("\n");
}

function fitSection(levels) {
  const rows = levels.map((l) => [l.level, l.fit.same, l.fit.near, l.fit.harder.length, l.fit.easier.length, l.fit.unlisted.length]);
  const details = levels.flatMap((l) => [
    `### ${l.level}`,
    "",
    `- **Two or more levels harder:** ${wordList(l.fit.harder.map((w) => `${w.word} (${w.ref})`))}`,
    `- **Two or more levels easier:** ${wordList(l.fit.easier.map((w) => `${w.word} (${w.ref})`))}`,
    `- **In neither list:** ${wordList(l.fit.unlisted)}`,
    "",
  ]);
  return [
    "## Words against the CEFR lists",
    "",
    "Reference: CEFR-J 1.5 (A1–B2) and Octanove C1/C2 1.0 (`scripts/content/cefr/`), with the app's reviewed exceptions in `scripts/content/level-overrides.mjs`. One level off is within the lists' own uncertainty.",
    "",
    table(["Level", "Same level", "One level off", "2+ harder", "2+ easier", "In neither list"], rows),
    "",
    ...details,
  ].join("\n");
}

function passageSection(levels) {
  const rows = levels.map((l) => [l.level, l.passages.passages, l.passages.avgSentenceWords, `${l.passages.abovePct}%`, `${l.passages.unlistedPct}%`]);
  return [
    "## Hand-written passages",
    "",
    "All hand-written readings and listening transcripts, shown or not. \"Above level\" counts word tokens the lists put above the passage's level; \"in neither list\" is mostly names and forms the checker can't trace to a dictionary word.",
    "",
    table(["Level", "Passages", "Words per sentence", "Above level", "In neither list"], rows),
  ].join("\n");
}

function aboveLevelSection(levels) {
  const rows = levels.flatMap((l) =>
    l.aboveLevel.byKind.map((k) => [l.level, k.kind, k.items, k.flagged, wordList(k.top)]),
  );
  return [
    "## Words above the learner's level",
    "",
    "Every sentence a learner sees, checked word by word: a word counts when the lists put it above the level and it is not taught at or below the level (question terms such as \"plural\", names, and reading glossaries pass). Word levels follow the lists, with the app's own decisions in `scripts/content/level-overrides.mjs`. A1 and A2 must be clean (see the rules below); higher levels are information.",
    "",
    table(["Level", "Part of the app", "Items", "Items with a word above level", "Most common such words"], rows),
  ].join("\n");
}

function duplicateSection(duplicates) {
  return [
    "## Words taught at more than one level",
    "",
    duplicates.length ? duplicates.map((d) => `- ${d.word}: ${d.levels.join(", ")}`).join("\n") : "None.",
  ].join("\n");
}

function hiddenSection(levels) {
  const blocks = levels.flatMap((l) => {
    const items = [...l.handWritten.readings.hidden, ...l.handWritten.listenings.hidden];
    return items.length ? [`<details><summary>${l.level}: ${items.length}</summary>`, "", ...items.map((t) => `- ${t}`), "", "</details>", ""] : [];
  });
  return ["## Hand-written passages not shown (missing Hebrew)", "", ...(blocks.length ? blocks : ["None."])].join("\n");
}

function reviewSection(levels) {
  const rows = levels.filter((l) => l.quality).map((l) => [l.level, l.quality.tautologies.length]);
  return [
    "## For review",
    "",
    "Words whose definition only repeats the translation. Quiz explanations leave the definition out for these, so they are information, not a gate.",
    "",
    table(["Level", "Definition repeats translation"], rows),
  ].join("\n");
}

function rulesSection(found) {
  return [
    "## Rules CI enforces",
    "",
    "Every word entry has a word, part of speech, definition, example and translation, and its example uses the word. At A1 and A2, every word card example, quiz, grammar question, reading, listening and speaking sentence uses only words at or below the level, words already taught at or below it, or (in a reading) words in its glossary.",
    "",
    found.length ? found.map((v) => `- ${v}`).join("\n") : "All pass.",
  ].join("\n");
}

/** The generated part of docs/CONTENT-AUDIT.md. */
export function renderReport(audit) {
  return [
    summarySection(audit.levels),
    fitSection(audit.levels),
    passageSection(audit.levels),
    aboveLevelSection(audit.levels),
    duplicateSection(audit.duplicates),
    hiddenSection(audit.levels),
    reviewSection(audit.levels),
    rulesSection(violations(audit)),
  ].join("\n\n");
}

export const BEGIN_MARKER = "<!-- BEGIN GENERATED: npm run content:audit -->";
export const END_MARKER = "<!-- END GENERATED -->";

/** Replace the generated region of a document, keeping the prose around it. */
export function replaceGenerated(document, generated) {
  const start = document.indexOf(BEGIN_MARKER);
  const end = document.indexOf(END_MARKER);
  if (start === -1 || end === -1 || end < start) throw new Error("docs/CONTENT-AUDIT.md has no generated region markers");
  return `${document.slice(0, start + BEGIN_MARKER.length)}\n${generated}\n${document.slice(end)}`;
}
