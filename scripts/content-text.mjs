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
  spin: "spun", broadcast: "broadcast",
};

const LATIN_PLURALS = { phenomenon: "phenomena", criterion: "criteria" };

const PLURAL_ONLY = new Set(["clothes", "glasses", "goods", "headphones", "jeans", "news", "pants", "scissors", "shorts", "stairs", "sunglasses"]);

// Longer verbs that double their last letter; short consonant-vowel-consonant ones follow the rule below.
const DOUBLING = new Set(["admit", "begin", "commit", "control", "demur", "deter", "embed", "extol", "incur", "occur", "permit", "prefer", "refer", "regret", "transfer", "transmit", "underpin"]);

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
    if (Object.hasOwn(LATIN_PLURALS, word)) return LATIN_PLURALS[word];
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
