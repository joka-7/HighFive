import { describe, expect, it } from "vitest";
import {
  BEGIN_MARKER,
  END_MARKER,
  aboveLevelWords,
  buildIrregulars,
  britishSpellings,
  capitalizationIssues,
  cefrLevelOf,
  clozeMisfits,
  contentOverlap,
  crossLevelDuplicates,
  exampleHasWord,
  fragmentExamples,
  incompleteWords,
  lemmaCandidates,
  levelFit,
  namesIn,
  overlappingDays,
  overlappingDistractors,
  mergeCefrIndexes,
  parseCefrCsv,
  passageStats,
  renderReport,
  repetition,
  replaceGenerated,
  tautologicalWords,
  tokenize,
  translationsShareMeaning,
  violations,
  withOverrides,
} from "./content-audit.mjs";

const irregulars = buildIrregulars(
  [
    { base: "go", third: "goes", past: "went", pp: "gone", ing: "going" },
    { base: "come", third: "comes", past: "came", pp: "come", ing: "coming" },
  ],
  [{ sg: "child", pl: "children" }],
);

const cefr = new Map([
  ["go", "A1"],
  ["child", "A1"],
  ["study", "A2"],
  ["run", "A1"],
  ["house", "A1"],
  ["reveal", "A2"],
  ["mitigate", "C1"],
]);

describe("content-audit", () => {
  describe("parseCefrCsv", () => {
    it.each([
      { name: "reads headword and level, skipping the header", csv: "headword,pos,CEFR\nhouse,noun,A1", expected: [["house", "A1"]] },
      { name: "accepts Windows line endings", csv: "headword,pos,CEFR\r\nhouse,noun,A1\r\n", expected: [["house", "A1"]] },
      { name: "keeps the lowest level of a repeated headword", csv: "h,p,CEFR\nrun,noun,A2\nrun,verb,B1", expected: [["run", "A2"]] },
      { name: "splits slash spellings and lowercases them", csv: "h,p,CEFR\nTV/television,noun,A1", expected: [["tv", "A1"], ["television", "A1"]] },
      { name: "ignores rows without a CEFR level", csv: "h,p,CEFR\nfoo,noun,\nbar,noun,X9", expected: [] },
    ])("$name", ({ csv, expected }) => {
      expect([...parseCefrCsv(csv)]).toEqual(expected);
    });
  });

  describe("mergeCefrIndexes", () => {
    it("keeps every word and the lower level of a word in both lists", () => {
      const merged = mergeCefrIndexes(new Map([["vague", "B1"]]), new Map([["vague", "C1"], ["aloof", "C2"]]));

      expect([...merged]).toEqual([["vague", "B1"], ["aloof", "C2"]]);
    });
  });

  describe("buildIrregulars", () => {
    it("maps bases to their forms and forms back to their bases", () => {
      expect([[...(irregulars.forms.get("go") ?? [])], irregulars.bases.get("children")]).toEqual([
        ["goes", "went", "gone", "going"],
        "child",
      ]);
    });

    it("maps a past from the generator's table back to its verb", () => {
      expect(buildIrregulars([], [], { stick: "stuck" }).bases.get("stuck")).toBe("stick");
    });
  });

  describe("tokenize", () => {
    it.each([
      { text: "I've been there.", tokens: ["i", "been", "there"] },
      { text: "Well-known, 3 times!", tokens: ["well", "known", "times"] },
      { text: "", tokens: [] },
      { text: "I haven't, he won't, we can't.", tokens: ["i", "have", "he", "will", "we", "can"] },
    ])("splits $text", ({ text, tokens }) => {
      expect(tokenize(text)).toEqual(tokens);
    });
  });

  describe("exampleHasWord", () => {
    it.each([
      { word: "house", example: "My house is big.", has: true },
      { word: "cry", example: "The baby cried.", has: true },
      { word: "boundary", example: "Set clear boundaries.", has: true },
      { word: "stop", example: "He stopped the car.", has: true },
      { word: "dance", example: "They were dancing.", has: true },
      { word: "go", example: "We went home.", has: true },
      { word: "undergo", example: "He underwent surgery.", has: true },
      { word: "become", example: "She became a teacher.", has: true },
      { word: "ring", example: "The phone rang.", has: true },
      { word: "wake up", example: "I wake up at seven.", has: true },
      { word: "wake up", example: "I woke early.", has: false },
      { word: "wait for", example: "They are still waiting for the bus.", has: true },
      { word: "go on a trip", example: "We went on a trip.", has: true },
      { word: "up-to-date", example: "Keep it up-to-date.", has: true },
      { word: "show around", example: "Show me around.", has: false },
      { word: "house", example: "The flat is small.", has: false },
      { word: "go", example: "So it goes nowhere? No.", has: true },
      { word: "cat", example: "The car is red.", has: false },
    ])("$word in “$example” is $has", ({ word, example, has }) => {
      expect(exampleHasWord(word, example, irregulars)).toBe(has);
    });
  });

  describe("lemmaCandidates", () => {
    it.each([
      { token: "children", includes: "child" },
      { token: "went", includes: "go" },
      { token: "studies", includes: "study" },
      { token: "running", includes: "run" },
      { token: "coming", includes: "come" },
      { token: "revealed", includes: "reveal" },
    ])("offers $includes for $token", ({ token, includes }) => {
      expect(lemmaCandidates(token, irregulars)).toContain(includes);
    });
  });

  describe("cefrLevelOf", () => {
    it.each([
      { token: "Children", level: "A1" },
      { token: "studied", level: "A2" },
      { token: "mitigating", level: "C1" },
      { token: "zyx", level: null },
    ])("rates $token as $level", ({ token, level }) => {
      expect(cefrLevelOf(token, cefr, irregulars)).toBe(level);
    });
  });

  describe("levelFit", () => {
    it("sorts words into same, one off, two or more harder or easier, and unlisted", () => {
      const fit = levelFit(["study", "go", "mitigate", "zyx", "reveal"], "B1", cefr, irregulars);

      expect(fit).toEqual({
        same: 0,
        near: 2,
        harder: [{ word: "mitigate", ref: "C1" }],
        easier: [{ word: "go", ref: "A1" }],
        unlisted: ["zyx"],
      });
    });
  });

  describe("withOverrides", () => {
    it("replaces a listed level and leaves the original index untouched", () => {
      const merged = withOverrides(cefr, { mitigate: "B2", brandnew: "A2" });

      expect([merged.get("mitigate"), merged.get("brandnew"), merged.get("go"), cefr.get("mitigate")]).toEqual(["B2", "A2", "A1", "C1"]);
    });
  });

  describe("namesIn", () => {
    it.each([
      { name: "finds a capitalised word mid-sentence", text: "My dog Max is big.", expected: ["max"] },
      { name: "ignores the first word of a sentence", text: "Study now. Go home.", expected: [] },
      { name: "finds a name after a comma", text: "Hi, Dan is here.", expected: ["dan"] },
      { name: "ignores options written as their own sentences", text: "Who is it?. Sam. Dan.", expected: [] },
    ])("$name", ({ text, expected }) => {
      expect([...namesIn(text)]).toEqual(expected);
    });
  });

  describe("aboveLevelWords", () => {
    it.each([
      { name: "flags a word rated above the level", text: "We study and go.", level: "A1", known: [], expected: ["study"] },
      { name: "passes a word taught at or below the level, in any inflection", text: "She studied.", level: "A1", known: ["study"], expected: [] },
      { name: "passes words at or below the level", text: "We study and go.", level: "A2", known: [], expected: [] },
      { name: "passes question terms even when a list rates them above the level", text: "What is the plural of house?", level: "A1", known: [], expected: [], rated: { plural: "B1" } },
      { name: "passes names written with a capital mid-sentence", text: "My teacher Reveal is here.", level: "A1", known: [], expected: [] },
      { name: "ignores words no list rates", text: "The zyx goes.", level: "A1", known: [], expected: [] },
      { name: "lists each word once", text: "Study, study and mitigate.", level: "A1", known: [], expected: ["study", "mitigate"] },
    ])("$name", ({ text, level, known, expected, rated = {} }) => {
      expect(aboveLevelWords(text, level, withOverrides(cefr, rated), irregulars, new Set(known))).toEqual(expected);
    });
  });

  describe("passageStats", () => {
    it.each([
      {
        name: "counts sentences, tokens above the level and tokens no list has",
        texts: ["Children go. We mitigate zyx."],
        expected: { passages: 1, avgSentenceWords: 2.5, abovePct: 20, unlistedPct: 40 },
      },
      { name: "reports zeros for no passages", texts: [], expected: { passages: 0, avgSentenceWords: 0, abovePct: 0, unlistedPct: 0 } },
    ])("$name", ({ texts, expected }) => {
      expect(passageStats(texts, "A2", cefr, irregulars)).toEqual(expected);
    });
  });

  describe("crossLevelDuplicates", () => {
    it("lists words taught at two or more levels, in word order, ignoring case and repeats within a level", () => {
      const duplicates = crossLevelDuplicates({ A1: ["book", "Cook", "book"], A2: ["cook", "book"], B1: ["goal"] });

      expect(duplicates).toEqual([
        { word: "book", levels: ["A1", "A2"] },
        { word: "cook", levels: ["A1", "A2"] },
      ]);
    });
  });

  describe("incompleteWords", () => {
    it("names the empty fields of each incomplete entry and skips complete ones", () => {
      const complete = { word: "a", partOfSpeech: "n", definition: "d", example: "e", translation: "t" };

      expect(incompleteWords([complete, { ...complete, word: "b", example: " ", translation: "" }])).toEqual([
        { word: "b", missing: ["example", "translation"] },
      ]);
    });
  });

  describe("repetition", () => {
    it.each([
      { items: ["a", "b", "a", "a"], expected: { total: 4, unique: 2, perItem: 2 } },
      { items: [], expected: { total: 0, unique: 0, perItem: 0 } },
    ])("summarises $items", ({ items, expected }) => {
      expect(repetition(items)).toEqual(expected);
    });
  });

  const level = (overrides = {}) => ({
    level: "A1",
    words: { total: 10, unique: 5, perItem: 2 },
    grammarTopics: 3,
    quizQuestions: { total: 10, unique: 8, perItem: 1.3 },
    dailyReadings: { total: 10, unique: 10, perItem: 1 },
    handWritten: {
      readings: { written: 2, shown: 1, hidden: ["Reading: Lost"] },
      listenings: { written: 1, shown: 1, hidden: [] },
      speaking: { written: 4, shown: 4 },
    },
    fit: { same: 3, near: 1, harder: [], easier: [], unlisted: ["zyx"] },
    passages: { passages: 3, avgSentenceWords: 6, abovePct: 1, unlistedPct: 2 },
    incomplete: [],
    examplesMissingWord: [],
    aboveLevel: { byKind: [], items: [] },
    ...overrides,
  });

  describe("violations", () => {
    it.each([
      { name: "is empty when every rule holds", levels: [level()], expected: [] },
      {
        name: "names each incomplete entry and each example without its word",
        levels: [
          level({
            incomplete: [{ word: "b", missing: ["example"] }],
            examplesMissingWord: [{ word: "cat", example: "The car is red." }],
          }),
        ],
        expected: ['A1 "b": missing example', 'A1 "cat": example does not use the word: The car is red.'],
      },
      {
        name: "names each sentence above the level at A1 and A2",
        levels: [level({ aboveLevel: { byKind: [], items: [{ kind: "reading", text: "We study…", words: ["study"] }] } })],
        expected: ['A1 reading: "We study…" uses words above A1: study'],
      },
      {
        name: "reports sentences above the level from B1 up without failing CI",
        levels: [level({ level: "B1", aboveLevel: { byKind: [], items: [{ kind: "reading", text: "We mitigate…", words: ["mitigate"] }] } })],
        expected: [],
      },
    ])("$name", ({ levels, expected }) => {
      expect(violations({ levels, duplicates: [] })).toEqual(expected);
    });
  });

  describe("renderReport", () => {
    it.each([
      { name: "says the CI rules pass", levels: [level()], expected: "All pass." },
      {
        name: "lists each CI rule that breaks",
        levels: [level({ incomplete: [{ word: "b", missing: ["example"] }] })],
        expected: '- A1 "b": missing example',
      },
    ])("$name", ({ levels, expected }) => {
      const report = renderReport({ levels, duplicates: [] });

      expect(report.slice(report.indexOf("## Rules CI enforces"))).toContain(expected);
    });
  });

  describe("replaceGenerated", () => {
    it("rewrites only the region between the markers", () => {
      const document = `# Title\nProse.\n${BEGIN_MARKER}\nold\n${END_MARKER}\nAfter.\n`;

      expect(replaceGenerated(document, "new")).toBe(`# Title\nProse.\n${BEGIN_MARKER}\nnew\n${END_MARKER}\nAfter.\n`);
    });

    it("fails loudly when the markers are missing", () => {
      expect(() => replaceGenerated("# No markers", "new")).toThrow("markers");
    });
  });
});

describe("clozeMisfits", () => {
  const cloze = (sentence, options, correctIndex = 0) => ({ question: `Choose the right word: "${sentence}"`, options, correctIndex });

  it.each([
    ["a lemma after a plural cue", cloze("Two ___.", ["kid", "tree", "hat", "dog"]), 1],
    ["a plural after a singular cue", cloze("I have a ___.", ["kids", "tree", "hat", "dog"]), 1],
    ["a regular plural after a plural cue", cloze("I have two ___.", ["kids", "tree", "hat", "dog"]), 0],
    ["an irregular plural after a plural cue", cloze("I have two ___.", ["children", "tree", "hat", "dog"]), 0],
    ["a blank an adjective can follow", cloze("She has two ___ sons.", ["teenage", "tree", "hat", "dog"]), 0],
    ["a time answer with an apostrophe", cloze("It is seven ___.", ["o'clock", "tree", "hat", "dog"]), 0],
    ["an abbreviation after a number", cloze("The shop closes at six ___", ["p.m.", "tree", "hat", "dog"]), 0],
    ["a question that is not a cloze", { question: "What is two?", options: ["a"], correctIndex: 0 }, 0],
  ])("finds %s", (_label, question, expected) => {
    expect(clozeMisfits([question], irregulars)).toHaveLength(expected);
  });
});

describe("translationsShareMeaning", () => {
  it.each([
    ["להתראות", "ביי, להתראות", true],
    ["שלום/היי", "היי", true],
    ["ילד", "ילד", true],
    ["אבא", "אמא", false],
    ["להזמין (אורח)", "להזמין", true],
    ["כיתה; ציון", "ציון", true],
  ])("compares %s with %s", (a, b, expected) => {
    expect(translationsShareMeaning(a, b)).toBe(expected);
  });
});

describe("overlappingDistractors", () => {
  it.each([
    ["a distractor sharing a meaning", { question: "Q", options: ["a", "b"], optionsHe: ["ילד", "ילד"], correctIndex: 0 }, 1],
    ["two distractors sharing a meaning", { question: "Q", options: ["a", "b", "c"], optionsHe: ["אבא", "קטן", "קטן, זעיר"], correctIndex: 0 }, 1],
    ["distinct meanings", { question: "Q", options: ["a", "b"], optionsHe: ["ילד", "ילדה"], correctIndex: 0 }, 0],
    ["English-only options", { question: "Q", options: ["I play, and she read.", "I play, and she reads."], correctIndex: 1 }, 0],
  ])("finds %s", (_label, question, expected) => {
    expect(overlappingDistractors([question])).toHaveLength(expected);
  });
});

describe("capitalizationIssues", () => {
  it.each([
    ["friday", ["Friday"]],
    ["On Friday we watch a dvd", ["DVD"]],
    ["The cd player is ok", ["OK", "CD"]],
    ["Ok, let's go on Monday", ["OK"]],
    ["OK, on Monday we use the CD player", []],
  ])("checks %s", (text, expected) => {
    expect(capitalizationIssues(text).sort()).toEqual([...expected].sort());
  });
});

describe("britishSpellings", () => {
  it.each([
    ["My favourite colour is grey.", ["favourite", "colour", "grey"]],
    ["She realised the neighbours were travelling.", ["realised", "neighbours", "travelling"]],
    ["We watched a film at the cinema in a flat.", ["film", "cinema", "flat"]],
    ["We watched a movie at the movie theater in an apartment.", []],
    ["My favorite color is gray.", []],
    ["My bike had a flat tire.", []],
    ["She realized the neighbors were traveling and practiced math.", []],
    ["That is realistic and an analysis.", []],
  ])("checks %s", (text, expected) => {
    expect(britishSpellings(text)).toEqual(expected);
  });
});

describe("fragmentExamples", () => {
  it.each([
    ["a two-word fragment", { word: "friday", example: "On Friday." }, 1],
    ["a short full sentence", { word: "friday", example: "We swim on Friday." }, 0],
    ["a missing example", { word: "friday" }, 1],
  ])("checks %s", (_label, entry, expected) => {
    expect(fragmentExamples([entry])).toHaveLength(expected);
  });
});

describe("tautologicalWords", () => {
  it("lists words whose definition repeats the translation", () => {
    const entries = [
      { word: "dad", definition: "אבא.", translation: "אבא" },
      { word: "kid", definition: "ילד בדיבור", translation: "ילד" },
    ];
    expect(tautologicalWords(entries)).toEqual(["dad"]);
  });
});

describe("contentOverlap and overlappingDays", () => {
  it("scores a reordered copy as identical and unrelated texts as zero", () => {
    expect(contentOverlap("Brush every tooth. Open the window.", "Open the window. Brush every tooth.")).toBe(1);
    expect(contentOverlap("Brush every tooth.", "The garden looks lovely today.")).toBe(0);
  });

  it("reports the 1-based days whose reading and listening match", () => {
    const readings = [{ text: "Brush every tooth." }, { text: "Open the window slowly." }];
    const listenings = [{ transcript: "Brush every tooth." }, { transcript: "A cat sleeps outside." }];
    expect(overlappingDays(readings, listenings)).toEqual([1]);
  });
});

describe("exampleHasWord and lemmaCandidates spelling rules", () => {
  it.each([
    ["knife", "Cut it with the knives.", true],
    ["wife", "Their wives came.", true],
    ["book", "I kick the boot.", false],
    ["food", "My foot hurts.", false],
    ["play", "We plan a trip.", false],
  ])("matches %s in %s", (word, example, expected) => {
    expect(exampleHasWord(word, example, irregulars)).toBe(expected);
  });

  it("offers the -f and -fe lemmas of a -ves plural", () => {
    expect(lemmaCandidates("knives", irregulars)).toContain("knife");
    expect(lemmaCandidates("shelves", irregulars)).toContain("shelf");
  });
});

describe("violations quality rules", () => {
  const quality = { britishSpelling: [], clozeMisfits: [], overlappingDistractors: [], capitalization: [], fragments: [], tautologies: [], overlappingDays: [] };
  const level = (name, q) => ({ level: name, incomplete: [], examplesMissingWord: [], aboveLevel: { items: [] }, quality: { ...quality, ...q } });

  it("fails A1 and A2 on quality problems but only reports them at B1", () => {
    const found = violations({
      levels: [level("A1", { capitalization: ['"friday" (Friday)'], overlappingDays: [4] }), level("B1", { capitalization: ["x"] })],
    });
    expect(found).toEqual(['A1 wrong capitalization: "friday" (Friday)', "A1 day 4: reading and listening are nearly the same text"]);
  });
});
