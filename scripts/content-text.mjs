// Finding and inflecting taught words, for the content
// generator (scripts/generate-content.mjs): quizzes blank it out, and a word
// whose example doesn't contain it falls back to a template sentence.

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A word and its inflections: -s, -es, -ed, -ing, the spelling rules, and the irregular pasts. */
function inflections(word) {
  const forms = [word, `${word}s`, `${word}es`, `${word}ed`, `${word}ing`, applyInflection("ed", word), applyInflection("ing", word)];
  if (word.endsWith("e")) forms.push(`${word}d`, `${word.slice(0, -1)}ing`);
  if (word.endsWith("y")) forms.push(`${word.slice(0, -1)}ies`, `${word.slice(0, -1)}ied`);
  return forms;
}

/**
 * The form of `word` that appears in `text`, exactly as written there, or
 * null. A phrase ("wait for", "up-to-date") must appear as one run, with only
 * its first word inflected ("waiting for", "depends on").
 */
export function wordFormInText(text, word) {
  if (!text || !word) return null;
  const lw = word.toLowerCase();
  // The token scan below only sees plain letters, so "a.m." and "café" match as phrases.
  if (/[^a-z0-9_']/.test(lw)) {
    const [first = "", ...rest] = lw.split(/\s+/);
    const firstForms = inflections(first).map(escapeRegExp).join("|");
    const tail = rest.map((part) => `\\s+${escapeRegExp(part)}`).join("");
    const match = text.match(new RegExp(`(?<![\\w'-])(?:${firstForms})${tail}(?![\\w'-])`, "i"));
    return match ? match[0] : null;
  }
  const candidates = inflections(lw);
  for (const token of text.match(/\b[\w']+\b/g) ?? []) {
    if (candidates.includes(token.toLowerCase())) return token;
  }
  return null;
}

/** `text` with the first occurrence of `word` (in any form) replaced by "___". */
export function blankWordInText(text, word) {
  const form = wordFormInText(text, word);
  if (!form) return text;
  return text.replace(new RegExp(`(?<![\\w'-])${escapeRegExp(form)}(?![\\w'-])`, "i"), "___");
}

/** Whether the "___" in `sentence` starts it, or starts a later sentence in it. */
export function opensSentence(sentence) {
  return /(?:^|[.!?]\s+)["'“]?___/.test(sentence);
}

/** Whether "an" goes before `word`, not "a": by its sound, so "an hour" but "a uniform". */
export function takesAn(word) {
  if (/^(hour|honest|honor|heir)/i.test(word)) return true;
  return /^[aeiou]/i.test(word) && !/^(uni[^mn]|us[aeu]|ut[ei]|eu|one\b|once\b)/i.test(word);
}

/** Whether `option` can follow the article right before the "___" in `sentence`; true when there is none. */
export function fitsArticle(sentence, option) {
  const article = /\b(an?) ["'“]?___/i.exec(sentence)?.[1].toLowerCase();
  return !article || takesAn(option) === (article === "an");
}

export const IRREGULAR_PAST = {
  go: "went", do: "did", eat: "ate", drink: "drank", see: "saw", make: "made", take: "took", come: "came",
  give: "gave", run: "ran", sleep: "slept", write: "wrote", read: "read", buy: "bought", bring: "brought",
  think: "thought", find: "found", speak: "spoke", feel: "felt", tell: "told", leave: "left", meet: "met",
  pay: "paid", build: "built", choose: "chose", win: "won", teach: "taught", send: "sent", spend: "spent",
  understand: "understood", rise: "rose", deal: "dealt", draw: "drew", seek: "sought", arise: "arose",
  bear: "bore", undertake: "undertook", forgo: "forwent", undergo: "underwent", beat: "beat", bend: "bent",
  bet: "bet", bite: "bit", bleed: "bled", blow: "blew", break: "broke", burst: "burst", catch: "caught",
  cost: "cost", cut: "cut", dig: "dug", drive: "drove", fall: "fell", feed: "fed", fight: "fought",
  fly: "flew", forbid: "forbade", foresee: "foresaw", forget: "forgot", forgive: "forgave", freeze: "froze",
  gainsay: "gainsaid", get: "got", grow: "grew", hang: "hung", hear: "heard", hide: "hid", hit: "hit",
  hold: "held", hurt: "hurt", keep: "kept", know: "knew", lead: "led", lend: "lent", let: "let",
  lose: "lost", mean: "meant", offset: "offset", overcome: "overcame", oversee: "oversaw", put: "put",
  quit: "quit", repay: "repaid", ride: "rode", ring: "rang", say: "said", sell: "sold", set: "set",
  sew: "sewed", shake: "shook", shine: "shone", shut: "shut", sing: "sang", sit: "sat", spill: "spilled",
  spread: "spread", stand: "stood", steal: "stole", stick: "stuck", strike: "struck", swim: "swam",
  swing: "swung", tear: "tore", throw: "threw", wake: "woke", wear: "wore", lay: "laid",
  misunderstand: "misunderstood", overhear: "overheard", withdraw: "withdrew", flee: "fled", kneel: "knelt",
  spin: "spun", broadcast: "broadcast", uphold: "upheld", partake: "partook", withhold: "withheld",
};

const UNUSUAL_PLURALS = {
  phenomenon: "phenomena", criterion: "criteria", crisis: "crises", hypothesis: "hypotheses", thesis: "theses",
  antithesis: "antitheses", nemesis: "nemeses", oasis: "oases", shelf: "shelves", bookshelf: "bookshelves", half: "halves", life: "lives",
  loaf: "loaves", thief: "thieves", wife: "wives", person: "people",
};

const PLURAL_ONLY = new Set(["clothes", "glasses", "goods", "headphones", "headquarters", "jeans", "news", "pants", "scissors", "shorts", "stairs", "sunglasses"]);

// Taught nouns that have no natural plural, so "advices" must never be offered as an option.
const UNCOUNTABLE = new Set(
  `acclaim accommodation acrimony acumen advertising advice agriculture alacrity alcohol altruism anarchy anger animosity
  antipathy apathy aplomb approbation ardor assistance athletics austerity autumn avarice bacon baggage baseball basketball badminton
  beef behavior benevolence bigotry biology blood boredom bravado bread brevity broccoli bureaucracy butter cacophony camaraderie
  camping candor care cash cattle censorship certainty chagrin charisma charm chaos chemistry chess chocolate clemency climbing
  clothing coal cogency coke comfort commerce compassion compensation complicity conformity confusion consent consternation
  consumption contempt continuity cooking cooperation corn cotton countryside courage creativity credibility credulity curiosity
  currency cycling cynicism damage dancing danger darkness daylight decadence decorum deference democracy depression destruction
  deterioration devotion dignity diligence diplomacy disdain dismay dissent dissonance diversity dogma dominance drama duplicity dust
  earth east education effrontery efficacy efficiency electricity eloquence eminence empathy emphasis endurance enjoyment enmity
  ennui entertainment enthusiasm environment equanimity equipment equity erosion espionage essence evidence evolution excitement
  exercise expertise exploitation faith fame farming fast fatigue fear feedback fervency fervor fidelity finesse fire fishing fish
  fitness flair flour flu fog food forbearance foresight fortitude freedom friction frost fruition fun furniture futility
  gambling garbage gardening garlic gas generosity geography gist gold golf government grammar grass gravitas grief ground growth
  guilt gymnastics hair handwriting happiness hardware harmony haste health hearing heat heating hegemony heritage hesitation hiking
  hindsight history hockey homework honesty honey horror hospitality hostility hubris humor hunger hunting hygiene
  hypocrisy ice ignorance imagination immigration immunity importance income independence inertia inflation information
  infrastructure ingenuity iniquity injustice ink insolence insurance integrity intelligence internet intuition jam jargon jazz
  jewelry jogging journalism joy juice justice kinship laughter lassitude largesse leather legislation legitimacy leisure
  lettuce leverage levity lightning literacy loneliness luck luggage lunchtime luxury lyrics magic mail make-up malaise malice
  marriage math mathematics means meat mediocrity melancholy mercy merchandise mettle midnight milk minutiae misery mobility momentum
  money monopoly morale motion mud music mustard mythology naivete nature navigation neglect news nonchalance noon north nostalgia
  nutrition oblivion obloquy obscurity offspring oil opprobrium opportunism oppression optimism originality orthodoxy pageantry panic
  parlance participation pasta patience patronage paucity peace penchant people pepper perfidy perfume permission perseverance
  personnel persuasion philanthropy photography pity planning pleasure plenty plethora pluralism polish politics pollution
  popcorn popularity populace pork practice prestige pride privacy probity production proficiency progress pronunciation
  protection provenance prowess proximity psychology punctuation racism rain rancor recognition reconciliation recreation
  recourse rectitude recycling rehabilitation relaxation relevance reliance relief religion remorse research resilience respite
  restraint retribution revenge rhetoric rice rigor rugby safety sagacity sailing salmon salt sanctity sand scarcity scenery
  schoolwork scrutiny seafood sense serendipity sheep shampoo shipping shopping shrimp sightseeing silence silver simplicity
  singing skateboarding skating skepticism skiing slang snow snowboarding soap soccer society software solace solidarity solitude
  south sovereignty spaghetti speculation spelling spinach spite sport squalor stability staff stagnation statistics steam
  storage strength stuff success sugar sunlight sunrise sunset sunshine supper supremacy surfing surveillance sustenance swimming
  sympathy synergy tea teamwork technology tennis terrorism thirst thunder time timing toast toothpaste torpor tourism traffic
  training transport trepidation trivia trouble truth tumult turmoil tyranny umbrage unrest upbringing veracity verisimilitude
  viability vigilance violence vitality vitriol vocabulary volleyball volume vulnerability walking wariness weather
  welfare west wheat wilderness wildlife wind wisdom wool worship wrath writing yoga yogurt youth zeal`.split(/\s+/),
);

/** Whether `word` can take the ending `kind` (see `applyInflection`) and still be English a learner should see. */
export function canInflect(kind, word, partOfSpeech) {
  if (!kind) return true;
  if (partOfSpeech === "verb") return !word.includes(" ");
  if (partOfSpeech === "noun") return !UNCOUNTABLE.has(word.split(" ").at(-1)) && !/^[A-Z]/.test(word);
  return true;
}

// Longer verbs that double their last letter; short consonant-vowel-consonant ones follow the rule below.
const DOUBLING = new Set(["abet", "admit", "begin", "commit", "compel", "concur", "confer", "control", "defer", "demur", "deter", "dispel", "eavesdrop", "embed", "extol", "incur", "infer", "occur", "permit", "prefer", "propel", "refer", "regret", "remit", "repel", "sidestep", "submit", "transfer", "transmit", "underpin"]);

const doubled = (word) =>
  DOUBLING.has(word) || /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(word) ? `${word}${word.at(-1)}` : word;

/**
 * `word` inflected the way `kind` says ("s", "es", "ies", "ed", "ied", "d",
 * "ing"), so a quiz distractor matches the answer's form. A null or empty kind
 * leaves it as it is.
 */
export function applyInflection(kind, word, irregularPlurals = []) {
  const consonantY = /[^aeiou]y$/.test(word);
  if (kind === null || kind === "") return word;
  if (kind === "s" || kind === "es" || kind === "ies") {
    const irregular = irregularPlurals.find((p) => p.sg === word);
    if (irregular) return irregular.pl;
    if (Object.hasOwn(UNUSUAL_PLURALS, word)) return UNUSUAL_PLURALS[word];
    if (PLURAL_ONLY.has(word)) return word;
    if (word.endsWith("man") && word !== "human") return `${word.slice(0, -3)}men`;
    if (consonantY) return `${word.slice(0, -1)}ies`;
    return /(s|x|z|ch|sh|go|hero)$/.test(word) ? `${word}es` : `${word}s`;
  }
  if (word.endsWith("ing") && word.length > 5) return word;
  if (kind === "ed" || kind === "ied" || kind === "d") {
    if (Object.hasOwn(IRREGULAR_PAST, word)) return IRREGULAR_PAST[word];
    if (consonantY) return `${word.slice(0, -1)}ied`;
    return word.endsWith("e") ? `${word}d` : `${doubled(word)}ed`;
  }
  if (word.endsWith("ie")) return `${word.slice(0, -2)}ying`;
  return word.endsWith("e") && !word.endsWith("ee") ? `${word.slice(0, -1)}ing` : `${doubled(word)}ing`;
}
