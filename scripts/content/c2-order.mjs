// The order in which the C2 word cards are taught: the verbs first, then the adjectives,
// the adverbs and connectors, and the nouns last. Within each group the words that C2 already
// had come first, then the new ones. Five words a day; the generator cuts this list into days
// in this order and fails if a word is missing, repeated or unknown (see applyCurriculumOrder
// in content-order.mjs).

export const C2_ORDER = [
  {
    theme: "Verbs 1",
    themeHe: "פעלים 1",
    words: ["expunge", "forestall", "garner", "gravitate", "harangue", "ingratiate", "languish", "lambast", "loathe", "malign", "mollify", "palliate", "pander", "perpetrate", "proscribe", "propitiate", "recant", "redress", "remonstrate", "resuscitate", "revile", "satiate", "transgress", "truncate", "whet", "wrest", "abet", "accost", "adulterate", "alienate", "allay", "apportion", "chastise", "deluge", "dissuade", "ensnare", "impugn", "inculcate", "mar", "pillage", "begrudge", "bewilder", "brandish", "castrate", "chafe", "cleave", "cull", "daunt", "deign", "disgorge", "embellish", "encumber", "entreat", "expound", "fathom", "heed", "implore", "lacerate", "loiter", "malinger", "muse", "peruse", "pervert", "rejuvenate", "reproach", "shun", "stem", "trivialize", "underscore", "usher", "winnow", "writhe"],
  },
  {
    theme: "Verbs 2",
    themeHe: "פעלים 2",
    words: ["expunge", "forestall", "garner", "gravitate", "harangue", "ingratiate", "languish", "lambast", "loathe", "malign", "mollify", "palliate", "pander", "perpetrate", "proscribe", "propitiate", "recant", "redress", "remonstrate", "resuscitate", "revile", "satiate", "transgress", "truncate", "whet", "wrest", "abet", "accost", "adulterate", "alienate", "allay", "apportion", "chastise", "deluge", "dissuade", "ensnare", "impugn", "inculcate", "mar", "pillage", "begrudge", "bewilder", "brandish", "castrate", "chafe", "cleave", "cull", "daunt", "deign", "disgorge", "embellish", "encumber", "entreat", "expound", "fathom", "heed", "implore", "lacerate", "loiter", "malinger", "muse", "peruse", "pervert", "rejuvenate", "reproach", "shun", "stem", "trivialize", "underscore", "usher", "winnow", "writhe"],
  },
  {
    theme: "Adjectives 1",
    themeHe: "תארים 1",
    words: ["ubiquitous", "ephemeral", "meticulous", "esoteric", "impervious", "quintessential", "tenuous", "salient", "cogent", "inexorable", "ostensible", "idiosyncratic", "pernicious", "sanguine", "antithetical", "perfunctory", "equivocal", "intransigent", "laconic", "vicarious", "untenable", "circumspect", "acerbic", "capricious", "clandestine", "disparate", "ebullient", "egregious", "erudite", "fastidious", "garrulous", "impetuous", "ineffable", "magnanimous", "pejorative", "pithy", "recalcitrant", "taciturn", "vociferous", "abstruse", "inchoate", "obstreperous", "recondite", "vitriolic", "apocryphal", "arcane", "bellicose", "bombastic", "churlish", "contrite", "fatuous", "insidious", "intractable", "mendacious", "obdurate", "nebulous", "opaque", "ostentatious", "pervasive", "precarious"],
  },
  {
    theme: "Adjectives 2",
    themeHe: "תארים 2",
    words: ["parsimonious", "lugubrious", "auspicious", "banal", "callous", "cursory", "dogmatic", "eclectic", "fervent", "furtive", "hackneyed", "idyllic", "impeccable", "amorphous", "assiduous", "bourgeois", "bucolic", "cantankerous", "cognizant", "effusive", "egalitarian", "facetious", "fortuitous", "grandiloquent", "adroit", "affluent", "aggrieved", "ascetic", "beleaguered", "blithe", "callow", "decorous", "expedient", "abstemious", "diaphanous", "fractious", "grandiose", "inimical", "insipid", "mercurial", "munificent", "perspicacious", "pusillanimous", "querulous", "sanctimonious", "truculent", "turgid", "vapid", "bereft", "convivial", "deleterious", "desultory", "draconian", "endemic", "evanescent", "germane", "anachronistic", "audacious", "beneficent", "censorious"],
  },
  {
    theme: "Adjectives 3",
    themeHe: "תארים 3",
    words: ["circuitous", "cloying", "corpulent", "craven", "dauntless", "deferential", "dilatory", "disingenuous", "efficacious", "equanimous", "fecund", "felicitous", "feral", "fickle", "florid", "guileless", "haughty", "hedonistic", "ignominious", "immutable", "impassive", "impecunious", "implacable", "importunate", "impudent", "inane", "incipient", "indolent", "intrepid", "inveterate", "irascible", "lackadaisical", "lethargic", "licentious", "limpid", "loquacious", "meretricious", "morose", "nefarious", "obsequious", "pallid", "pellucid", "penurious", "petulant", "phlegmatic", "plaintive", "pliant", "precocious", "prescient", "prodigal", "prolix", "propitious", "puerile", "pugnacious", "quixotic", "redolent", "sagacious", "salubrious", "sardonic", "scurrilous"],
  },
  {
    theme: "Adjectives 4",
    themeHe: "תארים 4",
    words: ["sedulous", "servile", "soporific", "spurious", "stoic", "strident", "sycophantic", "torpid", "tractable", "unctuous", "venal", "vexatious", "voracious", "wanton", "wily", "wistful", "mawkish", "moribund", "nascent", "noxious", "opulent", "paltry", "peremptory", "polemical", "pompous", "portentous", "pretentious", "prodigious", "profligate", "pungent", "rancid", "raucous", "reverent", "scant", "sheepish", "slovenly", "somber", "spartan", "staid", "sullen", "tangential", "temperate", "trite", "undulating", "veracious", "vindictive", "virulent", "waspish", "winsome", "wizened", "xenophobic", "zany"],
  },
  {
    theme: "Adverbs and connectors",
    themeHe: "תארי פועל ומילות קישור",
    words: ["inexplicably", "ineluctably", "irrevocably", "tacitly", "unequivocally", "vicariously", "perfunctorily", "stridently", "ruthlessly", "assiduously", "ardently", "stoically", "obliquely", "cursorily", "grudgingly", "unabashedly", "pointedly", "forthwith", "heretofore", "ostentatiously", "sporadically", "surreptitiously", "tangibly", "ubiquitously", "vehemently", "wholeheartedly", "apathetically"],
  },
  {
    theme: "Nouns 1",
    themeHe: "שמות עצם 1",
    words: ["paradigm", "nuance", "anomaly", "dichotomy", "acumen", "antipathy", "cacophony", "camaraderie", "connoisseur", "enigma", "hegemony", "iconoclast", "nadir", "panacea", "sycophant", "ennui", "aplomb", "effrontery", "proclivity", "quagmire", "iniquity", "candour", "dearth", "debacle", "decorum", "deference", "diatribe", "disdain", "enmity", "epitome", "equanimity", "acrimony", "alacrity", "anathema", "antithesis", "conflagration", "consternation", "denouement", "dilettante", "idiosyncrasy", "acclaim", "aspersion", "avarice", "bane", "cessation", "cynicism", "demise", "dogma", "duplicity", "eloquence", "epiphany", "euphemism", "approbation", "asperity", "calumny", "chicanery", "obloquy", "opprobrium", "pariah", "penchant"],
  },
  {
    theme: "Nouns 2",
    themeHe: "שמות עצם 2",
    words: ["perfidy", "platitude", "rectitude", "sagacity", "veracity", "verisimilitude", "zeal", "aphorism", "apotheosis", "austerity", "bulwark", "catharsis", "chagrin", "charlatan", "conundrum", "dissonance", "gravitas", "hubris", "altruism", "animosity", "ardor", "artifice", "aversion", "benevolence", "bigotry", "bravado", "candor", "caprice", "cogency", "complicity", "credulity", "fervor", "fortitude", "futility", "gambit", "gist", "guise", "idyll", "insolence", "lassitude", "largesse", "levity", "malaise", "melancholy", "mettle", "milieu", "minutiae", "misnomer", "nemesis", "nonchalance", "oblivion", "obscurity", "paragon", "paucity", "plethora", "polemic", "probity", "provenance", "rancor", "remorse"],
  },
  {
    theme: "Nouns 3",
    themeHe: "שמות עצם 3",
    words: ["reverie", "rigor", "sanctity", "serendipity", "sinecure", "solace", "squalor", "subterfuge", "tenet", "tirade", "torpor", "travesty", "vagary", "vestige", "vicissitude", "virtuoso", "vitriol", "adage", "bastion", "behemoth", "cabal", "cognoscenti", "doyen", "dross", "fiat", "foible", "harbinger", "hiatus", "juggernaut", "lacuna", "leitmotif", "maelstrom", "modicum", "oeuvre", "parlance", "pecuniary", "pinnacle", "raconteur", "sobriquet", "stalemate", "veneer", "zeitgeist", "umbrage", "abyss", "allegory", "allure", "archetype", "bedlam", "boon", "brink", "cadence", "chasm", "conclave", "cornucopia", "demeanor", "diligence", "ebb", "fanfare", "fervency", "gamut"],
  },
  {
    theme: "Nouns 4",
    themeHe: "שמות עצם 4",
    words: ["hallmark", "haven", "heyday", "inkling", "linchpin", "mainstay", "mantle", "mire", "naivete", "onslaught", "pageantry", "parable", "pathos", "pittance", "precept", "purview", "respite", "retinue", "rift", "scourge", "skepticism", "surfeit", "tapestry", "tribulation", "trepidation", "vendetta", "vigil", "wrath"],
  },
];
